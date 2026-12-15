"""Owner-scoped, content-addressed photo storage for the MercyMed preview."""
import hashlib
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
import zlib

MAX_BYTES = 4 * 1024 * 1024
_BAD_IMAGE = "Choose a valid JPEG, PNG or still WebP image."


def valid_name(name: str) -> bool:
    return isinstance(name, str) and bool(re.fullmatch(r"[0-9a-f]{64}\.(?:jpg|png|webp)", name))


def _check(condition):
    if not condition:
        raise ValueError(_BAD_IMAGE)


def _size(width, height):
    _check(width > 0 and height > 0)
    if max(width, height) > 8192 or width * height > 24_000_000:
        raise ValueError("Use a photo up to 8192 px on each side and 24 megapixels in total.")


def _png(data):
    # Verify chunk boundaries, checksums and bounded inflation of the raster.
    reader = zlib.decompressobj()
    at, decoded, limit = 8, 0, 0
    while at + 12 <= len(data):
        size = int.from_bytes(data[at:at+4], "big")
        kind = data[at+4:at+8]
        end = at + 8 + size
        _check(end + 4 <= len(data))
        _check(zlib.crc32(data[at+4:end]) == int.from_bytes(data[end:end+4], "big"))
        chunk = data[at+8:end]
        _check((at == 8) == (kind == b"IHDR") and kind != b"acTL")
        if kind == b"IHDR":
            _check(size == 13)
            width, height = int.from_bytes(chunk[:4], "big"), int.from_bytes(chunk[4:8], "big")
            _size(width, height)
            depth, color, compression, filtering, interlace = chunk[8:]
            channels = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}.get(color)
            _check(channels and compression == filtering == 0 and interlace in (0, 1))
            _check(depth in (1, 2, 4, 8, 16) and (color in (0, 3) or depth >= 8))
            _check(color != 3 or depth <= 8)
            # Adam7 encodes seven smaller grids, each row prefixed with a filter byte.
            passes = [(0,0,8,8), (4,0,8,8), (0,4,4,8), (2,0,4,4),
                      (0,2,2,4), (1,0,2,2), (0,1,1,2)] if interlace else [(0,0,1,1)]
            for x, y, dx, dy in passes:
                cols, rows = len(range(x, width, dx)), len(range(y, height, dy))
                if cols:
                    limit += rows * (1 + (cols * channels * depth + 7) // 8)
        elif kind == b"IDAT":
            while chunk:
                decoded += len(reader.decompress(chunk, 65536))
                _check(decoded <= limit and not reader.unused_data)
                chunk = reader.unconsumed_tail
        elif kind == b"IEND":
            _check(not size and end + 4 == len(data) and reader.eof and decoded == limit)
            return
        at = end + 4
    raise ValueError(_BAD_IMAGE)


def _jpeg(data):
    at = 2
    frame = scan = quant = False
    while at < len(data):
        _check(data[at] == 255)
        while at < len(data) and data[at] == 255:
            at += 1
        _check(at < len(data))
        marker = data[at]
        at += 1
        if marker == 0xD9:
            _check(scan and at == len(data))
            return
        size = int.from_bytes(data[at:at+2], "big")
        _check(size >= 2 and at + size <= len(data))
        part = data[at+2:at+size]
        at += size
        if marker in (0xC0, 0xC1, 0xC2):
            _check(not frame and len(part) >= 9 and part[0] == 8 and len(part) == 6 + 3 * part[5])
            _size(int.from_bytes(part[3:5], "big"), int.from_bytes(part[1:3], "big"))
            frame = True
        elif marker == 0xDB:
            _check(len(part) >= 65)
            quant = True
        elif marker == 0xDA:
            _check(frame and quant and len(part) >= 6 and len(part) == 4 + 2 * part[0])
            # Skip escaped bytes and restart markers inside the scan.
            next_marker = re.compile(rb"\xff[^\x00\xff\xd0-\xd7]").search(data, at)
            _check(next_marker and next_marker.start() > at)
            at = next_marker.start()
            scan = True
    raise ValueError(_BAD_IMAGE)


def _webp(data):
    _check(data[8:12] == b"WEBP" and int.from_bytes(data[4:8], "little") + 8 == len(data))
    at, canvas, image = 12, None, None
    while at + 8 <= len(data):
        kind, size = data[at:at+4], int.from_bytes(data[at+4:at+8], "little")
        part = data[at+8:at+8+size]
        _check(len(part) == size and kind not in (b"ANIM", b"ANMF"))
        if kind == b"VP8X":
            _check(at == 12 and size == 10 and not part[0] & 2)
            canvas = (int.from_bytes(part[4:7], "little")+1, int.from_bytes(part[7:], "little")+1)
            _size(*canvas)
        if kind in (b"VP8 ", b"VP8L"):
            _check(image is None)
            if kind == b"VP8 ":
                _check(size > 10 and part[3:6] == b"\x9d\x01\x2a" and not part[0] & 1)
                image = tuple(int.from_bytes(part[i:i+2], "little") & 16383 for i in (6, 8))
            else:
                _check(size > 5 and part[0] == 47 and part[4] < 32)
                bits = int.from_bytes(part[1:5], "little")
                image = (1 + (bits & 16383), 1 + ((bits >> 14) & 16383))
            _size(*image)
        at += 8 + size + (size % 2)
    _check(at == len(data) and image and (not canvas or image == canvas))


class Gallery:
    def __init__(self, root: Path):
        self.root = Path(root).resolve() / "gallery"

    def _folder(self, owner):
        _check(isinstance(owner, str) and owner)
        folder = self.root / hashlib.sha256(owner.encode()).hexdigest()
        _check(folder.resolve() == folder)
        return folder

    def save(self, owner: str, data: bytes) -> str:
        _check(isinstance(data, bytes) and data)
        if len(data) > MAX_BYTES:
            raise ValueError("Choose a photo no larger than 4 MiB.")
        try:
            if data.startswith(b"\x89PNG\r\n\x1a\n"):
                _png(data)
                suffix = ".png"
            elif data.startswith(b"\xff\xd8"):
                _jpeg(data)
                suffix = ".jpg"
            elif data.startswith(b"RIFF"):
                _webp(data)
                suffix = ".webp"
            else:
                raise ValueError(_BAD_IMAGE)
        except zlib.error as exc:
            raise ValueError(_BAD_IMAGE) from exc
        folder = self._folder(owner)
        folder.mkdir(parents=True, exist_ok=True)
        name = hashlib.sha256(data).hexdigest() + suffix
        tmp = NamedTemporaryFile(dir=folder, delete=False)
        try:
            with tmp:
                tmp.write(data)
            Path(tmp.name).replace(folder / name)
        finally:
            Path(tmp.name).unlink(missing_ok=True)
        return name

    def images(self, owner: str) -> list[str]:
        folder = self._folder(owner)
        if not folder.is_dir():
            return []
        pictures = [f for f in folder.iterdir()
                    if valid_name(f.name) and not f.is_symlink() and f.is_file()]
        return [f.name for f in sorted(pictures, key=lambda f: f.stat().st_mtime, reverse=True)]

    def path(self, owner: str, name: str) -> Path:
        if valid_name(name):
            file = self._folder(owner) / name
            if not file.is_symlink() and file.is_file():
                return file
        raise ValueError("This photo is unavailable.")

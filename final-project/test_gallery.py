import base64
import hashlib
from pathlib import Path
import struct
from tempfile import TemporaryDirectory
import unittest
import zlib

from gallery import Gallery, MAX_BYTES, valid_name


def png(width=1, height=1):
    def chunk(kind, payload):
        return (struct.pack(">I", len(payload)) + kind + payload
                + struct.pack(">I", zlib.crc32(kind + payload)))
    header = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header)
            + chunk(b"IDAT", zlib.compress(bytes(5))) + chunk(b"IEND", b""))


WEBP = base64.b64decode("UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA")


class GalleryTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.gallery = Gallery(self.root)

    def test_names_and_isolation(self):
        for content, suffix in [(png(), ".png"), (WEBP, ".webp")]:
            name = self.gallery.save("a", content)
            self.assertEqual(name, hashlib.sha256(content).hexdigest() + suffix)
            self.assertTrue(valid_name(name))
            self.assertEqual(name, self.gallery.save("a", content))
            self.assertEqual(self.gallery.path("a", name).read_bytes(), content)
            with self.assertRaises(ValueError):
                self.gallery.path("b", name)
            self.assertEqual(self.gallery.save("b", content), name)
            self.assertNotEqual(self.gallery.path("a", name), self.gallery.path("b", name))
        self.assertEqual(len([p for p in self.root.rglob("*") if p.is_file()]), 4)

    def test_jpeg(self):
        picture = Path(__file__).parent / "site/assets/img/irina-pak.jpg"
        if not picture.exists():
            self.skipTest("Run app.py --setup to test the clinic JPEG.")
        raw = picture.read_bytes()
        self.assertTrue(self.gallery.save("a", raw).endswith(".jpg"))
        with self.assertRaises(ValueError):
            self.gallery.save("a", raw[:-2])

    def test_no_arbitrary_paths(self):
        name = self.gallery.save("a", png())
        for bad in (None, "photo.jpg", name.upper(), "../" + name, name + ".html",
                    "https://example.org/" + name, "c:\\" + name, name + "\n"):
            with self.subTest(name=bad), self.assertRaises(ValueError):
                self.assertFalse(valid_name(bad))
                self.gallery.path("a", bad)

    def test_rejects_invalid_files_before_writing(self):
        for raw in (None, b"", "<svg/>", b"<svg/>", b"<html>", b"http://localhost/f.png",
                    b"\xff\xd8\xff\xd9", png() + b"<html>", png()[:-1], png(2, 1),
                    png()[:-4] + bytes(4), WEBP[:-1], b"RIFF" + bytes(16)):
            with self.subTest(data=str(raw)[:25]), self.assertRaises(ValueError):
                self.gallery.save("a", raw)
        with self.assertRaisesRegex(ValueError, "4 MiB"):
            self.gallery.save("a", bytes(MAX_BYTES + 1))
        for raw in (png(8193, 1), png(5000, 5000)):
            with self.assertRaisesRegex(ValueError, "8192 px"):
                self.gallery.save("a", raw)
        self.assertFalse(list(self.root.iterdir()))


if __name__ == "__main__":
    unittest.main()

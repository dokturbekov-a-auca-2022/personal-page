"""Website-wide preview smoke tests. All saves use a temporary folder."""
import copy
from pathlib import Path
import tempfile
import unittest
import app
import content
from gallery import Gallery


class WebsiteCase(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.addCleanup(setattr, app, "DATA", app.DATA)
        app.DATA = Path(tmp.name)
        self.original = app.api("tester", "/api/state", {})

    def test_catalog_and_page_copy(self):
        self.assertEqual(14,len(app.SEED["services"]))
        items = copy.deepcopy(app.SEED["services"])
        items.append({"name":"Example service","description":"Testing only","group":"g1","id":"extra123456abcdef"})
        new = {"services":items, "copy":{"en:ab.mission.d":"New mission","ru:nav.home":"Домой",
               "ky:mp.title":"Мобилдик клиникалар","en:u.f.name":"Patient name",
               "en:footer.desc":"New footer","en:cta.online":"Schedule a visit"},
               "links":dict(content.LINKS,instagram="https://www.instagram.com/example/")}
        for i,(k,v) in enumerate(new.items()):
            preview = app.api("tester","/api/preview",dict(revision=i,section=k,content=v))
            self.assertEqual(app.state("tester")[0],i)
            result = app.api("tester","/api/approve",dict(preview,approve=True))
            self.assertEqual(v,result["data"][k])
        self.assertEqual(app.state("tester")[1],{**app.SEED,**new})
        self.assertEqual(app.state("other")[1],app.SEED)
        script=content.site_script(app.state("tester")[1],app.SEED)
        self.assertIn("New mission",script)
        self.assertIn("clinic.finish(lang)",script)
        self.assertIn("data-service-id",script)

    def test_bad_copy_links_and_images(self):
        for section, val in [
            ("copy",{"en:nav.home":"<script>1</script>"}),
            ("copy",{"en:missingField":"Hello"}),
            ("copy",{"ky:cb.sugg":"Missing token"}),
            ("copy",{"fr:nav.home":"Bonjour"}),
            ("services",[]),
            ("links",dict(content.LINKS,map="javascript:alert(1)")),
            ("links",dict(content.LINKS,instagram="https://instagram.com.evil.test/user/")),
            ("photos",{"stethoscope.jpg":"../app.py"}),
            ("photos",{"stethoscope.jpg":"a"*64+".jpg"})]:
            with self.subTest(section=section), self.assertRaises(ValueError):
                app.api("tester","/api/preview",dict(revision=0,section=section,content=val))
        self.assertEqual(app.state("tester"),(0,app.SEED))

    def test_uploaded_picture(self):
        raw = (app.SITE / "assets/img/mercymed-logo.png").read_bytes()
        name = Gallery(app.DATA).save("tester",raw)
        draft = dict(revision=0,section="photos",content={"stethoscope.jpg":name})
        result = app.api("tester","/api/preview",draft)
        with self.assertRaises(ValueError):
            app.api("other","/api/preview",draft)
        self.assertEqual(app.state("tester")[1]["photos"],{})
        app.api("tester","/api/approve",dict(result,approve=True))
        self.assertEqual(app.state("tester")[1]["photos"],draft["content"])
        self.assertEqual(Gallery(app.DATA).path("tester",name).read_bytes(),raw)

    def test_original_saves_survive(self):
        app.saved_path("tester").write_text('{"revision":2,"data":{"welcome":{"headline":"Our old headline","intro":"The original saved text."}}}')
        rev,data = app.state("tester")
        self.assertEqual(2,rev)
        self.assertEqual("Our old headline",data["welcome"]["headline"])
        self.assertEqual(data["photos"],{})
        self.assertEqual(len(data["services"]),14)

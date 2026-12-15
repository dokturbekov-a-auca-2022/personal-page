"""Regression checks for identity, shared links and live team edits."""
from copy import deepcopy
import json
import shutil
import subprocess
import unittest

import app


class RenderTests(unittest.TestCase):
    def test_stable_team_id(self):
        person = dict(uid="person012345abcdef", name="Dr. Mira", role="Dentist", photo="")
        self.assertEqual(app.validate("team", app.SEED["team"] + [person])[-1], person)
        self.assertEqual(app.validate("team", [person]), [person])
        self.assertEqual(app.validate("team", app.SEED["team"]), app.SEED["team"])
        for uid in ("person0", "jw", "clinic40", "person012345abcdeg", 4, None):
            with self.subTest(uid=uid), self.assertRaises(ValueError):
                app.validate("team", [dict(person, uid=uid)])
        with self.assertRaises(ValueError):
            app.validate("team", [person, dict(person, name="Dr. Rose")])
        copy = {"ru:doc.person012345abcdef.r": "Стоматолог"}
        self.assertEqual(app.validate("copy", copy), copy)

    @unittest.skipUnless(shutil.which("node"), "Optional runtime check requires Node.js")
    def test_live_callback_and_shared_links(self):
        # Use the real generated renderer with minimal in-memory DOM fixtures.
        # Stop before the website mounts unrelated widgets, maps and animations.
        saved = deepcopy(app.SEED)
        saved["links"]["instagram"] = "https://www.instagram.com/one/"
        saved = json.loads(app.emit(saved))
        src = app.website.site_script(saved, app.SEED)
        self.assertIn('href="${clinic.originalLinks.ig}"', src)
        script = r"""
const assert = require('node:assert/strict');
const window = {I18N:{en:{'ct.hours.d':'original'},ru:{},ky:{}}};
const location = {search:'?lang=en'};
class MutationObserver { observe() {} }
class CustomEvent {}
const view = {dataset:{},querySelector:()=>null};
const inputEvents = {};
const host = {addEventListener:(type,fn)=>inputEvents[type]=fn,querySelector:()=>view};
const shared = url => ({dataset:{},getAttribute:()=>url});
const instagram=shared('https://www.instagram.com/mercymed.kg/');
const reviews=shared('https://2gis.kg/bishkek/firm/70000001080819179/tab/reviews');
const document = {
  body:{dataset:{page:'home'}}, documentElement:{}, dispatchEvent(){},
  querySelector:key=>key==='[data-callback]'?host:null,
  querySelectorAll:key=>key==='a[href]'?[instagram,reviews]:[]
};
"""
        script += "const state=" + app.emit(saved) + ";\n"
        script += src[:src.index("  /* ---------- Boot ---------- */")]
        script += r"""
mountCallback();
setLang('en',false);
assert.equal(window.I18N.en['ct.hours.d'],'original');
assert.equal(instagram.href,state.links.instagram);
state.links.instagram='https://www.instagram.com/two/';
state.links.map='https://2gis.kg/bishkek/firm/123456?q=hello';
const uid='person012345abcdef';
state.team.push({uid,name:'Augustine',role:'Dentist',photo:''});
clinic.refresh(state,'en');
assert.equal(instagram.href,state.links.instagram);
assert.equal(reviews.href,'https://2gis.kg/bishkek/firm/123456/tab/reviews?q=hello');
inputEvents.input({target:{id:'cb-q',value:'Augustine'}});
state.team.shift();
clinic.refresh(state,'en');
assert.ok(view.innerHTML.includes('data-cb-pick="doc-'+uid+'"'));
state.team.at(-1).name='Bob';
clinic.refresh(state,'en');
assert.ok(!view.innerHTML.includes('data-cb-pick="doc-'+uid+'"'));
inputEvents.input({target:{id:'cb-q',value:'Bob'}});
clinic.refresh(state,'ky');
assert.ok(view.innerHTML.includes('data-cb-pick="doc-'+uid+'"'));
state.team.pop();
clinic.refresh(state,'en');
assert.ok(!view.innerHTML.includes('data-cb-pick="doc-'+uid+'"'));
})();
"""
        result = subprocess.run(["node"], input=script, encoding="utf8", capture_output=True, timeout=10)
        self.assertEqual(result.returncode, 0, result.stderr)

"""Motion: fifth Foundation in the new structure (2026-12-17), after Colors, Layout, Shadows & Elevation and Typography.
Four tabs: Overview (general guidelines, usage), Easing (easing sets, compare, overshoot), Duration (distances, fades, the duration scale) and Code.
Custom page set of build.py (pages=[...]). Markup, page style and script are sliced from old-source/motion.html (the one-page version, with the Overshoot example), not retyped:
old_sec() takes the inner HTML of a section; the script runs on every page with byId() / qs() returning a detached stand-in for an element the page does not have.
Not in tokens.json yet: the easing and duration values live in the script (EASE, DUR), source Figma "Motion" and .claude/skills/eco-motion.
Skill: eco-motion. Page files are the real files; this generator skips pages that exist (--force overwrites)."""
import os
import re
from build import *

HERE_ = os.path.dirname(os.path.abspath(__file__))
OUT_F = os.path.normpath(os.path.join(HERE_, '..', 'foundations'))
SLUG = 'motion'
SRC = open(OLD + 'motion.html').read()


def old_sec(id_):
    m = re.search(r'<section class="ds-section[^"]*" id="%s">\s*<div class="ds-page ds-inner">\n(.*?)\n  </div>\n</section>' % id_, SRC, re.S)
    return m.group(1)


def sec(href, text):
    return link_large(href, text)


STYLE = re.search(r'<style>\s*(.*?)\s*</style>', SRC, re.S).group(1)

LEAD2 = re.search(r'<p class="ds-lead">(Utilize.*?)</p>', SRC, re.S).group(1)

ov_secs = [('guidelines', old_sec('guidelines') + '<p class="ds-desc">The four easings are on the ' + sec('motion-easing.html', 'Easing') + ' tab, the distances, fades and duration scale on ' + sec('motion-duration.html', 'Duration') + ' and the custom properties on ' + sec('motion-code.html', 'Code') + '.</p>'), ('usage', old_sec('usage'))]
ea_secs = [('easing', old_sec('easing')), ('compare', old_sec('compare')), ('overshoot', old_sec('overshoot'))]
du_secs = [('distances', old_sec('distances')), ('fades', old_sec('fades')), ('duration', old_sec('duration'))]
co_secs = [('code', old_sec('code'))]

JS = SRC[SRC.index("(function () {\n  /* Source: Figma"):SRC.index("})();\n</script>\n<script src=\"../subnav.js")]
JS = JS.split('\n', 1)[1]   # drop the "(function () {" line: build.page() wraps the script itself
JS = JS.replace('document.getElementById(', 'byId(').replace('document.querySelector(', 'qs(')
JS = "  /* one script for the four pages: an element that the page does not have is a detached stand-in, so every render function can run on every page */\n  function byId(id) { return document.getElementById(id) || document.createElement('div'); }\n  function qs(sel) { return document.querySelector(sel) || document.createElement('div'); }\n" + JS
# doc-kit.js copies every [data-copy] button already
JS = JS.replace("  document.querySelectorAll('[data-copy]').forEach(function (b) { wireCopy(b, function () { return byId(b.getAttribute('data-copy')).textContent; }, 'Copy'); });\n", '')
assert '[data-copy]' not in JS and 'getElementById(' not in JS.split('function qs')[1].split('\n', 1)[1] and 'function wireCopy' in JS

C = dict(
    slug=SLUG, title='Motion', eyebrow='Foundations', out=OUT_F, first_plain=True, no_live=True,
    crumb_group=('../foundations-overview.html', 'Foundations'),
    lead='Interaction is a combination of functionality, intention and connection and are conveyed through the use of motion. This section covers <strong>easing</strong> and <strong>duration</strong>.',
    select_menu=False, style=STYLE, css=[], tooltip=True,
    body_js=[],
    pages=[
        dict(kind='ov', suffix='', label='Overview', secs=ov_secs, js=JS, lead=LEAD2),
        dict(kind='ease', suffix='-easing', label='Easing', secs=ea_secs, js=JS,
             lead='Four predefined easings, each running live. Learn when each one fits, compare them side by side and see the provisional overshoot for small markers.'),
        dict(kind='dur', suffix='-duration', label='Duration', secs=du_secs, js=JS,
             lead='Duration follows distance: three distance levels, three kinds of fade and the full scale of twelve duration tokens, each with a live example.'),
        dict(kind='code', suffix='-code', label='Code', secs=co_secs, js=JS,
             lead='The easing and duration custom properties, and how to combine one easing with one duration in CSS.'),
    ])

if __name__ == '__main__':
    emit(C)

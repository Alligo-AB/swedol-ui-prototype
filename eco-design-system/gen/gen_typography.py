"""Typography: fourth Foundation in the new structure (2026-12-17), after Colors, Layout and Shadows & Elevation.
Four tabs: Overview (weights, anatomy, roles, every style, modifiers, usage), Typesetting (hierarchy, line length, paragraph spacing, spacing after a style),
Examples (playground, article, product card, form field, campaign banner) and Tokens (token table, code).
Custom page set of build.py (pages=[...]). The markup and the script are sliced from old-source/typography.html (the one-page version), not retyped:
old_sec() takes the inner HTML of a section, JS is the old script with every getElementById going through byId() so one script serves all four pages.
Skill: eco-typography. Page files are the real files; this generator skips pages that exist (--force overwrites)."""
import os
import re
from build import *

HERE_ = os.path.dirname(os.path.abspath(__file__))
OUT_F = os.path.normpath(os.path.join(HERE_, '..', 'foundations'))
SLUG = 'typography'
SRC = open(OLD + 'typography.html').read()


def old_sec(id_):
    m = re.search(r'<section class="ds-section[^"]*" id="%s">\s*<div class="ds-page ds-inner">\n(.*?)\n  </div>\n</section>' % id_, SRC, re.S)
    return m.group(1)


def parts(html):
    """Split a section on its h3 headings: [(title, rest-html)]. Text before the first h3 is returned with title None."""
    bits = re.split(r'<h3 class="ds-h3">(.*?)</h3>', html)
    out = [(None, bits[0])] if bits[0].strip() else []
    for i in range(1, len(bits), 2):
        out.append((bits[i], bits[i + 1]))
    return out


def h2(title, rest):
    return '<h2 class="ds-h2">%s</h2>%s' % (title, rest)


def sec(href, text):
    return link_large(href, text)


# =============================================================== Overview
ov = old_sec('overview') + '<p class="ds-desc">How styles combine on a page is on the ' + sec('typography-typesetting.html', 'Typesetting') + ' tab, the live playground and examples on ' + sec('typography-examples.html', 'Examples') + ' and every token on ' + sec('typography-tokens.html', 'Tokens') + '.</p>'
ov_secs = [('overview', ov), ('styles', old_sec('styles')), ('modifiers', old_sec('modifiers')), ('usage', old_sec('usage'))]

# =============================================================== Typesetting (the old h3 blocks become sections)
ts = dict(parts(old_sec('typesetting')))
ts_secs = [(sid, h2(title, ts[title])) for sid, title in [('hierarchy', 'Hierarchy'), ('line-length', 'Line length'), ('paragraph-spacing', 'Paragraph spacing'), ('spacing-after', 'Spacing after a style')]]

# =============================================================== Examples
PG = old_sec('playground')
SEL = re.search(r'<div class="ds-field form-field"><label class="form-label form-label--sm" for="pg-role".*?</select>.*?</span></div></div>', PG, re.S).group(0)
# Role: 6 options = radio buttons (selection-guide, 2026-12-17); the script reads the checked radio
PG = PG.replace(SEL, radio_group('pg-l-role', 'Role', 'role', [('display', 'Display'), ('headline', 'Headline'), ('title', 'Title'), ('label', 'Label'), ('alt-label', 'Alt-Label'), ('body', 'Body')], 'headline'))
ex_secs = [('playground', PG), ('examples', old_sec('examples'))]

# =============================================================== Tokens
tk_secs = [('tokens', old_sec('tokens')), ('code', old_sec('code'))]

# =============================================================== Script
JS = old_js('typography', "var TOKENS_URL", "})();\n</script>\n<script src=\"../subnav.js")
JS = JS.replace('document.getElementById(', 'byId(')
JS = "  /* one script for the four pages: an element that the page does not have is a detached stand-in, so every render function can run on every page */\n  function byId(id) { return document.getElementById(id) || document.createElement('div'); }\n" + JS
# doc-kit.js copies every [data-copy] button already
JS = JS.replace("""  document.querySelectorAll('[data-copy]').forEach(function (b) {
    wireCopy(b, function () { return byId(b.getAttribute('data-copy')).textContent; }, 'Copy');
  });
""", '')
JS_OLD = """    var roleHost = byId('pg-role'); roleHost.textContent = '';
    ROLES.forEach(function (r) {
      var o = el('option', null, r.name); o.value = r.id; o.selected = r.id === pgRole; roleHost.appendChild(o);
    });
    roleHost.onchange = function () { pgRole = roleHost.value; renderPlayground(); };
"""
assert JS_OLD in JS
JS = JS.replace(JS_OLD, "    document.querySelectorAll('input[name=\"pg-l-role\"]').forEach(function (r) { r.checked = r.value === pgRole; });\n")
JS += "\n  document.querySelectorAll('input[name=\"pg-l-role\"]').forEach(function (r) { r.addEventListener('change', function () { pgRole = r.value; if (T) renderPlayground(); }); });\n"
# the live type styles: the old page had the <style id="ty-live"> in its head
JS = JS.replace("byId('ty-live').textContent = liveCss(T);", "var live = document.getElementById('ty-live'); if (!live) { live = document.createElement('style'); live.id = 'ty-live'; document.head.appendChild(live); } live.textContent = liveCss(T);")
JS = JS.replace("byId('overview').querySelector('.ds-inner').appendChild(m);", "document.querySelector('.ds-doc .ds-inner').appendChild(m);")
assert "byId('overview')" not in JS and 'getElementById(' not in JS.split('function byId')[1].split('\n', 1)[1].replace("var live = document.getElementById('ty-live')", '')
assert '[data-copy]' not in JS and "document.head.appendChild(live)" in JS

C = dict(
    slug=SLUG, title='Typography', eyebrow='Foundations', out=OUT_F, first_plain=True, no_live=True,
    crumb_group=('../foundations-overview.html', 'Foundations'),
    lead='ECO type is <strong>modular</strong>: <span id="n-styles">20</span> base styles, each built from a <em>role</em>, a <em>size</em> and, when needed, a <em>modifier</em>. One typeface, Breuer Condensed, carries every Alligo brand.',
    select_menu=False, style='', css=['menu', 'radio'],
    body_js=['../tokens-loader.js'],
    pages=[
        dict(kind='ov', suffix='', label='Overview', secs=ov_secs, js=JS,
             lead='Mobile and desktop have their own base styling and switch at 769px. Every specimen on these pages is rendered from <code>tokens.json</code>, so it follows the package when it changes.'),
        dict(kind='ts', suffix='-typesetting', label='Typesetting', secs=ts_secs, js=JS,
             lead='How styles combine on a page: which style an HTML element gets, how long a line of text should be and how much space follows a paragraph or a heading.'),
        dict(kind='ex', suffix='-examples', label='Examples', secs=ex_secs, js=JS,
             lead='Try a style in the playground, then see styles in context: an article, a product card, a form field and a campaign banner. Resize the window to watch mobile and desktop base styling switch at 769px.'),
        dict(kind='tok', suffix='-tokens', label='Tokens', secs=tk_secs, js=JS,
             lead='Every typography token with its mobile and desktop values, and the CSS generated from <code>tokens.json</code> with the same function that styles the examples.'),
    ])

if __name__ == '__main__':
    emit(C)

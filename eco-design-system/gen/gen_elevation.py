"""Shadows & Elevation: third Foundation in the new structure (2026-12-17), after Colors and Layout.
Two tabs: Overview (what elevation is, the layer stacks, terms, choosing, usage) and Tokens (the 16 shadow tokens in four groups, code).
Custom page set of build.py (pages=[...]) like gen_colors.py / gen_layout.py. The script is sliced from old-source/elevation.html (the one-page version) by old_js().
Skill: eco-elevation. Page files are the real files; this generator skips pages that exist (--force overwrites)."""
import os
from build import *

HERE_ = os.path.dirname(os.path.abspath(__file__))
OUT_F = os.path.normpath(os.path.join(HERE_, '..', 'foundations'))
SLUG = 'elevation'


def sec(href, text):
    return link_large(href, text)


def tbl(id_):
    return '<div class="ds-table-wrap"><table class="ds-table el-table"><thead><tr><th>Example</th><th>Description</th><th class="ds-tokcell">Token</th></tr></thead><tbody id="%s"></tbody></table></div>' % id_


# =============================================================== Overview
o_overview = '<h2 class="ds-h2">Overview</h2>' + \
    desc('Shadows express the degree of elevation between surfaces. So elevation is the distance between any two elements along the z-axis.') + \
    '<div class="el-diagrams"><div><h3 class="el-diagram__title">Shadow Bottom</h3><p class="el-diagram__sub">Light from above. The shadow falls on the layer below.</p><div class="el-stack el-stack--b" role="img" aria-label="Shadow Bottom layers, highest elevation on top" id="stack-bottom"></div></div>' + \
    '<div><h3 class="el-diagram__title">Shadow Top</h3><p class="el-diagram__sub">Light from below. The shadow falls on the layer above.</p><div class="el-stack el-stack--t" role="img" aria-label="Shadow Top layers, highest elevation at the bottom" id="stack-top"></div></div></div>' + \
    note('Higher levels are narrower so each shadow stays visible. Every Bottom and Top level adds a 1px contour shadow (<code>0 0 1px</code>, 5% black) to the main shadow.') + \
    desc('The tokens, with an example and the layers of each shadow, are on the ' + sec('elevation-tokens.html', 'Tokens') + ' tab.')

o_terms = '<h2 class="ds-h2">Terms</h2><div class="el-terms">' + ''.join(
    '<div class="el-term"%s><h3>%s</h3><p>%s</p></div>' % ((' id="%s"' % i) if i else '', h, p) for i, h, p in [
        ('term-component', 'Component specific shadows', 'This is shadows and elevation used exclusively for specific components in the ECO Design System. These are specified in detail within each component.'),
        ('term-designated', 'Designated level', 'This is intended for essential global components, such as main and left navigation menus, which must operate on a separate layer and should infrequently, if ever, be hindered by other elements.'),
        ('term-bottom', 'Bottom shadow elevation', 'The Bottom shadow elevation variant simulates a light source from the top direction to cast a shadow on surfaces beneath the component or surface it is connected with. This is the most commonly used set of elevations throughout the UI.'),
        ('', 'Surface', 'The lowest level visible container on which components, text etc. are placed upon.'),
        ('', 'Background', 'The background color of our applications.'),
        ('term-top', 'Top shadow elevation', 'The Top shadow elevation variant simulates a light source from the bottom direction to cast a shadow on surfaces beneath the component or surface it is connected with. This is used sparingly.')]) + '</div>'

o_choosing = '<h2 class="ds-h2">Choosing elevation</h2>' + \
    desc('When selecting an appropriate elevation level, it is essential to adhere to certain best practices.') + \
    desc('Boost user focus by increasing elevation. Users pay more attention to items that appear closer, so raise the elevation of actions you want the users to prioritize.') + \
    desc('Select an elevation that mimics authentic lighting conditions (as much as possible). Both a shadow’s size and amount of softness or diffusion express the degree of distance between two surfaces.') + \
    bullets(['A surface with a shadow that is small and sharp indicates a surface’s close proximity to the surface behind it.', 'Larger, softer shadows express more distance and appear to be elevating on a higher level.']) + \
    desc('Don’t overuse elevation. Excessive use of elevation can detract from the user experience by causing distractions. It is advisable to apply elevation sparingly.') + \
    desc('The ECO Design System offers two base variants of shadow &amp; elevation: ' + sec('#term-bottom', 'Bottom') + ' and ' + sec('#term-top', 'Top') + '. We also use ' + sec('#term-designated', 'Designated Level') + ' elevations and ' + sec('#term-component', 'Component specific') + ' sets of shadow and elevation.')

o_usage = '<h2 class="ds-h2">Usage</h2>' + rules(
    ['Pick the lowest level that separates the surface. <code>elevation-b-20</code> is the default for cards.', 'Raise elevation for what you want the user to prioritize, for example modals at <code>elevation-b-100</code>.', 'Use <code>elevation-drawer-*</code> for drawers and navigation.', 'Write the token as <code>var(--shadow-…)</code>.'],
    ['Overuse elevation. Too many raised surfaces distract.', 'Mix Bottom and Top on one component (exception: the toggle switch).', 'Use <code>elevation-b-*</code> on a drawer.', 'Use a Component Specific shadow outside its own component.'])

ov_secs = [('overview', o_overview), ('terms', o_terms), ('choosing', o_choosing), ('usage', o_usage)]

# =============================================================== Tokens
t_about = '<h2 class="ds-h2">About the shadow tokens</h2>' + \
    desc('Every shadow is one token that holds the whole <code>box-shadow</code> value. They are in four groups: Shadow Bottom, Shadow Top, Designated Level and Component Specific. What the groups mean, and how to choose, is on the ' + sec('elevation.html', 'Overview') + ' tab.') + \
    '<div id="tk-live-msg"></div>'
t_bottom = '<h2 class="ds-h2">Shadow Bottom</h2>' + desc('The Bottom shadow elevation variant simulates a light source from the top to cast a shadow on top of the surface or surfaces beneath the component it is placed on. This is the most commonly used set of elevations throughout the UI.') + tbl('t-bottom')
t_top = '<h2 class="ds-h2">Shadow Top</h2>' + desc('The Top shadow elevation variant simulates a light source from the bottom to cast a shadow on top of the surface or surfaces beneath the component it is placed on. This is used sparingly.') + tbl('t-top')
t_des = '<h2 class="ds-h2">Designated Level</h2>' + desc('This is intended for essential global components, such as main and left navigation menus, which must operate on a separate layer and should rarely, if ever, be hindered by other elements.') + tbl('t-designated')
t_comp = '<h2 class="ds-h2">Component Specific</h2>' + desc('Shadows used together with a specific component.') + tbl('t-component') + '<p class="ds-desc ds-note" id="coverage"></p>'
t_code = '<h2 class="ds-h2">Code</h2>' + desc('Use the token as the whole <code>box-shadow</code> value. The list is generated from <code>tokens.json</code>.') + \
    '<div class="ds-code"><div class="ds-code__bar"><span>Use in CSS</span><button type="button" class="mo-copy" data-copy="code-use" aria-label="Copy"><span class="mo-ic" aria-hidden="true">content_copy</span></button></div><pre id="code-use">.card   { box-shadow: var(--shadow-elevation-b-20); }\n.modal  { box-shadow: var(--shadow-elevation-b-100); }\n.drawer { box-shadow: var(--shadow-elevation-drawer-right); }</pre></div>' + \
    code_box('code-all', 'All shadow tokens', 'code-all')

tok_secs = [('about', t_about), ('bottom', t_bottom), ('top', t_top), ('designated', t_des), ('component', t_comp), ('code', t_code)]

# =============================================================== Script (sliced from the one-page version; both pages run it, each part skips what the page does not have)
JS = old_js('elevation', "var TOKENS_URL", "})();\n</script>\n<script src=\"../subnav.js")
JS = JS.replace("""  document.querySelectorAll('[data-copy]').forEach(function (b) {
    wireCopy(b, function () { return document.getElementById(b.getAttribute('data-copy')).textContent; });
  });
""", '')   # doc-kit.js copies every [data-copy] button already
JS = JS.replace("var host = document.getElementById(GROUPS[g].host); host.textContent = '';", "var host = document.getElementById(GROUPS[g].host); if (!host) return; host.textContent = '';")
JS = JS.replace("var host = document.getElementById('t-component');\n      other", "var host = document.getElementById('t-component');\n      if (host) other")
JS = JS.replace("""    var n = Object.keys(S).length;
    document.getElementById('n-tokens').textContent = n;
    document.getElementById('coverage').textContent =""", """    var n = Object.keys(S).length, nt = document.getElementById('n-tokens'), cv = document.getElementById('coverage');
    if (nt) nt.textContent = n;
    if (cv) cv.textContent =""")
JS = JS.replace("var host = document.getElementById(id); host.textContent = '';", "var host = document.getElementById(id); if (!host) return; host.textContent = '';")
JS = JS.replace("    document.getElementById('code-all').textContent = s + '}';", "    var ca = document.getElementById('code-all'); if (ca) ca.textContent = s + '}';")
JS = JS.replace("document.getElementById('overview').querySelector('.ds-inner').appendChild(m);", "document.querySelector('.ds-doc .ds-inner').appendChild(m);")
assert 'if (!host) return; host.textContent' in JS and 'if (cv) cv.textContent' in JS and 'if (ca)' in JS

C = dict(
    slug=SLUG, title='Shadows &amp; Elevation', eyebrow='Foundations', out=OUT_F, first_plain=True, no_live=True,
    crumb_group=('../foundations-overview.html', 'Foundations'),
    lead='Shadows express the degree of elevation between surfaces, indicating higher priority or position. There are <span id="n-tokens">16</span> shadow tokens in four groups: Shadow Bottom, Shadow Top, Designated Level and Component Specific.',
    select_menu=False, style='', css=[],
    body_js=['../tokens-loader.js'],
    pages=[
        dict(kind='ov', suffix='', label='Overview', secs=ov_secs, js=JS,
             lead='Every example is drawn with the <code>var(--shadow-…)</code> from the package, so it follows the package when it changes. See <code>.claude/skills/eco-elevation</code> for the rules.'),
        dict(kind='tok', suffix='-tokens', label='Tokens', secs=tok_secs, js=JS,
             lead='Each token with an example, its layers, what it is for and where it is used. The list is read from <code>tokens.json</code> and updates when that file changes.'),
    ])

if __name__ == '__main__':
    emit(C)

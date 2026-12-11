# Builds x.html (X cut, 1920x1080) from index.html: same film and timeline, landscape layout
# (frame left, words right) through !important overrides. Run after any edit to index.html.
t = open('index.html').read()
x = t
def rep(a, b):
    global x
    assert a in x, a[:80]
    x = x.replace(a, b)
rep('<meta name="viewport" content="width=1080, height=1920" />', '<meta name="viewport" content="width=1920, height=1080" />')
rep('html, body { margin: 0; width: 1080px; height: 1920px;', 'html, body { margin: 0; width: 1920px; height: 1080px;')
rep('data-width="1080" data-height="1920"', 'data-width="1920" data-height="1080"')
rep('<!-- 26 s perfect loop', '<!-- X cut, 1920x1080, built by build-x.py from index.html. 26 s perfect loop')
rep('tl.to("#strap1", { x: -1200,', 'tl.to("#strap1", { x: 1200,')
rep('tl.fromTo("#strap9", { x: -1200 }', 'tl.fromTo("#strap9", { x: 1200 }')
rep('{ x: 0 }, { x: -2600, duration: 25.9667', '{ x: 0 }, { x: -1940, duration: 25.9667')
rep('data-composition-src="compositions/brand-frame.html"', 'data-composition-src="compositions/brand-frame-wide.html"')
def shot(sid, relx, ox, oy):
    return f'''
      {sid} .frame {{ left:100px !important; top:270px !important; width:760px !important; height:680px !important; }}
      {sid} .pop {{ left:100px !important; top:0 !important; width:760px !important; height:950px !important; }}
      {sid} .frame img {{ left:{relx}px !important; top:-120px !important; width:1427px !important; height:800px !important; transform-origin:{ox}px {oy}px !important; }}
      {sid} .pop img {{ left:{relx}px !important; top:150px !important; width:1427px !important; height:800px !important; transform-origin:{ox}px {oy}px !important; }}'''
def tri(sid, left):
    return f'''
      {sid} .frame {{ left:{left}px !important; top:420px !important; width:340px !important; height:400px !important; }}
      {sid} .pop {{ left:{left}px !important; top:0 !important; width:340px !important; height:820px !important; }}
      {sid} .frame img {{ left:-391px !important; top:-90px !important; width:874px !important; height:490px !important; }}
      {sid} .pop img {{ left:-391px !important; top:330px !important; width:874px !important; height:490px !important; }}'''
css = '''
    <style>
      /* ---- landscape overrides (X cut) ---- */''' + shot('#shot1', -551, 916, 139) + shot('#shot9', -551, 916, 139) + shot('#shot3', -453, 915, 132) + shot('#shot4', -600, 917, 118) + tri('#tri1', 420) + tri('#tri2', 790) + tri('#tri3', 1160) + '''
      #shot1, #shot3, #shot4, #shot9 { top: 20px !important; }
      .label { left:76px !important; top:850px !important; }
      .strap { left:940px !important; right:100px !important; top:330px !important; }
      .card { left:940px !important; width:880px !important; top:300px !important; }
      .stat { right:auto !important; left:1040px !important; top:360px !important; text-align:left !important; padding: 26px 40px 22px !important; }
      .stat b { font-size: 230px !important; }
      .stat small { font-size: 40px !important; }
      .sheet-hd { left:100px !important; right:100px !important; top:170px !important; }
      .sheet-tt { left:100px !important; right:100px !important; top:225px !important; font-size:76px !important; }
      .ten { left:90px !important; top:360px !important; font-size:520px !important; }
      .roster { left:780px !important; right:240px !important; top:370px !important; columns:2; column-gap:50px; }
      #st21 { left:780px !important; top:690px !important; }
      #stwk { left:860px !important; top:820px !important; }
      .seventeen { left:100px !important; top:180px !important; font-size:640px !important; }
      .ouaz { left:900px !important; right:100px !important; top:360px !important; }
      #star { left:170px !important; top:300px !important; font-size:340px !important; }
      #ic-big { left:640px !important; right:100px !important; top:360px !important; font-size:130px !important; }
      #ic-sub { left:640px !important; right:100px !important; top:660px !important; }
      #g-big { left:100px !important; right:100px !important; top:180px !important; font-size:104px !important; }
      #prize { left:420px !important; right:100px !important; top:850px !important; font-size:60px !important; }
      #cta-k { left:150px !important; top:180px !important; }
      #cta-a { left:140px !important; top:230px !important; font-size:160px !important; }
      #cta-t { left:150px !important; right:200px !important; top:430px !important; font-size:64px !important; }
      #cta-d { left:150px !important; top:530px !important; }
      #cta-b { left:150px !important; top:610px !important; font-size:120px !important; }
      #led { top:1000px !important; height:80px !important; border-top-width:3px !important; border-bottom-width:3px !important; }
      #led-row span { width:1940px !important; line-height:74px !important; font-size:40px !important; }
    </style>
  </head>'''
x = x.replace('  </head>', css, 1)
open('x.html', 'w').write(x)
print('x.html written')

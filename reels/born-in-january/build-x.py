# Builds x.html (X cut, 1920x1080) from index.html: same film, same timeline, recomposed for landscape.
# The vertical stage (x 120-960, y 290-1260) is scaled 0.856 into the left column; a fixed panel with the
# article's title, data line and address fills the right; the running line spans the full width; the wide brand frame.
import re
t = open("index.html").read()
t = t.replace('content="width=1080, height=1920"', 'content="width=1920, height=1080"')
t = t.replace("html, body { width: 1080px; height: 1920px;", "html, body { width: 1920px; height: 1080px;")
t = t.replace("#root { position: absolute; inset: 0; width: 1080px; height: 1920px;", "#root { position: absolute; inset: 0; width: 1920px; height: 1080px;")
t = t.replace('data-width="1080" data-height="1920"', 'data-width="1920" data-height="1080"')
t = t.replace("compositions/brand-frame.html", "compositions/brand-frame-wide.html")
css = """
#s1, #s2, #s3, #s4, #s5 { transform: translate(110px, -74px) scale(0.856); transform-origin: 0 0; }
#tickhost { transform: translateY(-286px); }
#tick { width: 1920px; }
.bar { bottom: -40px; }
#xpanel { position: absolute; left: 1010px; top: 300px; width: 790px; }
#xpanel .k { font-size: 24px; letter-spacing: 5px; color: #FFD479; }
#xpanel .t { font-size: 64px; font-weight: 700; letter-spacing: -2px; line-height: 1.04; margin-top: 18px; }
#xpanel .t b { color: #2fe6c4; }
#xpanel .d { font-size: 22px; letter-spacing: 3px; color: #8fa3b8; margin-top: 26px; line-height: 1.5; }
#xpanel .url { display: inline-block; margin-top: 44px; padding: 16px 34px; border-radius: 18px; background: #0b1a2e; border: 3px solid #2fe6c4; font-size: 52px; font-weight: 700; color: #f0f3f6; }
#xdiv { position: absolute; left: 950px; top: 230px; width: 2px; height: 740px; background: linear-gradient(180deg, rgba(47,230,196,0), rgba(47,230,196,.35), rgba(47,230,196,0)); }
</style>"""
t = t.replace("</style>", css, 1)
panel = """  <div id="xpanelhost" class="clip layer" data-start="0" data-duration="30" data-track-index="2" data-track-kind="graphics">
    <div id="xdiv"></div>
    <div id="xpanel">
      <div class="k mono">TACTICS LAB · BIRTH MONTH</div>
      <div class="t">Born in <b>January</b>, or September in England</div>
      <div class="d mono">NINE TOP DIVISIONS · 5,057 PLAYERS<br>SQUAD LISTS AS OF 26 NOVEMBER 2026</div>
      <div class="url">scoutgamer.com</div>
    </div>
  </div>

  <!-- running line, whole film -->"""
t = t.replace("  <!-- running line, whole film -->", panel, 1)
# X: the link is in our first reply, not in a bio
t = t.replace(">LINK IN BIO<", ">LINK BELOW<").replace("LINK IN BIO ·", "LINK BELOW ·")
open("x.html", "w").write(t)
print("x.html written")

"""Render custom Open Graph share image (og.png, 1200x630) and favicons (favicon-32.png,
apple-touch-icon.png, favicon.ico) from the built atlas and favicon.svg using local Google Chrome.

Usage:
    python3 scripts/og/render.py
"""
import os
import struct
import subprocess
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
CHROME = os.environ.get(
    "CHROME_PATH",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
)

OG_OVERRIDE_CSS = """
<style id="og-override">
  .top,.panel,.layers,.zoom,.legend,.sheet,.tip{display:none!important}
  html,body{width:1200px!important;height:630px!important;overflow:hidden!important;background:#0b1215!important}
  .app{width:1200px!important;height:476px!important;display:block!important}
  .main{display:block!important;width:1200px!important;height:476px!important}
  .mapwrap{width:1200px!important;height:476px!important;background:#0d161a!important}
  .cname{font-size:14px!important;opacity:.6!important}
  .cname.uz{font-size:18px!important;opacity:.48!important}
  .mk text{font-size:12px!important}
  #og-fade{
    position:fixed;left:0;right:0;top:406px;height:70px;pointer-events:none;
    background:linear-gradient(to bottom,rgba(11,18,21,0),rgba(11,18,21,.96));
    z-index:20;
  }
  #og-topfade{
    position:fixed;left:0;right:0;top:0;height:54px;pointer-events:none;
    background:linear-gradient(to bottom,rgba(11,18,21,.68),rgba(11,18,21,0));
    z-index:20;
  }
  #og-pill-left{
    position:fixed;left:44px;top:24px;z-index:25;display:flex;align-items:center;gap:14px;
    padding:7px 14px;border:1px solid rgba(51,73,80,.92);border-radius:3px;
    background:rgba(17,27,31,.9);font:500 12.5px/1 "IBM Plex Sans",system-ui,sans-serif;color:#d6e3e1;
    box-shadow:0 6px 20px rgba(0,0,0,.35);
  }
  #og-pill-left span{display:inline-flex;align-items:center;gap:6px}
  #og-pill-left i{display:inline-block;width:9px;height:9px;border-radius:50%}
  #og-pill-left i.dia{border-radius:1px;transform:rotate(45deg);width:8px;height:8px}
  #og-pill-left i.sq{border-radius:1.5px}
  #og-badge{
    position:fixed;right:44px;top:24px;z-index:25;
    font:500 13px/1 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;
    color:#f0b340;border:1px solid rgba(240,179,64,.85);border-radius:3px;
    background:rgba(11,18,21,.86);padding:8px 13px;
    box-shadow:0 6px 20px rgba(0,0,0,.35);
  }
  #og-band{
    position:fixed;left:0;right:0;bottom:0;height:154px;z-index:30;
    background:#0b1215;border-top:1px solid #2e454c;
    padding:0 44px;box-sizing:border-box;
    display:flex;align-items:center;justify-content:space-between;gap:28px;
  }
  #og-band::before{
    content:"";position:absolute;left:44px;top:-2px;width:92px;height:3px;background:#eab346;
  }
  #og-title-col{min-width:0;flex:1}
  #og-band h1{
    margin:0;font:700 54px/1 "Barlow Condensed","Arial Narrow",sans-serif;
    letter-spacing:.02em;text-transform:uppercase;color:#e6efed;white-space:nowrap;
  }
  #og-band p{
    margin:10px 0 0;font:400 18.5px/1.3 "IBM Plex Sans",system-ui,sans-serif;color:#9cb3b4;
    letter-spacing:.005em;white-space:nowrap;
  }
  #og-kpis{
    display:flex;gap:24px;align-items:flex-start;padding-left:28px;
    border-left:1px solid #25373d;flex:none;
  }
  .og-k{min-width:86px}
  .og-k b{
    display:block;font:700 36px/1 "Barlow Condensed","Arial Narrow",sans-serif;
    font-variant-numeric:tabular-nums;letter-spacing:.01em;color:#e6efed;
  }
  .og-k.gold b{color:#f0b340}
  .og-k.em b{color:#3ecfa3}
  .og-k span{
    display:block;margin-top:6px;font:400 12px/1.28 "IBM Plex Mono",ui-monospace,monospace;
    color:#8fa5a6;text-transform:uppercase;letter-spacing:.04em;
  }
</style>
<div id="og-topfade"></div>
<div id="og-fade"></div>
<div id="og-pill-left">
  <span><i style="background:#f0b340"></i>PF-177 Stakes</span>
  <span><i class="dia" style="background:#5aa8ff"></i>PQ-145 &amp; TPPs</span>
  <span><i style="background:#b99cf0"></i>UzNIF &amp; IPOs</span>
  <span><i class="sq" style="background:#3ecfa3"></i>Land &amp; Real Estate</span>
</div>
<div id="og-badge">PF-177 · 2026 ATLAS</div>
<div id="og-band">
  <div id="og-title-col">
    <h1>Uzbekistan Privatization Atlas</h1>
    <p>84 companies · 1,242 properties · 10 TPPs · UzNIF LSE IPO · 14-region land ledger</p>
  </div>
  <div id="og-kpis">
    <div class="og-k gold"><b>€7.6B</b><span>100T UZS<br>on sale</span></div>
    <div class="og-k"><b>84</b><span>PF-177<br>companies</span></div>
    <div class="og-k em"><b>8,000 ha</b><span>Non-ag land<br>+365k pilot</span></div>
  </div>
</div>
"""


def run_chrome(url, out_path, width, height, scale=1):
    cmd = [
        CHROME,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        f"--window-size={width},{height}",
        f"--force-device-scale-factor={scale}",
        "--virtual-time-budget=3000",
        f"--screenshot={out_path}",
        url,
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def make_ico(png_path, ico_path):
    with open(png_path, "rb") as f:
        png = f.read()
    # Standard 32x32 PNG-inside-ICO header (6 bytes ICONDIR + 16 bytes ICONDIRENTRY)
    header = struct.pack("<HHH", 0, 1, 1)
    entry = struct.pack("<BBBBHHII", 32, 32, 0, 0, 1, 32, len(png), 22)
    with open(ico_path, "wb") as f:
        f.write(header + entry + png)


def main():
    index_html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    og_html = index_html.replace("</body>", OG_OVERRIDE_CSS + "\n</body>")

    with tempfile.NamedTemporaryFile("w", suffix=".html", encoding="utf-8", delete=False) as tf:
        tf.write(og_html)
        tmp_og = tf.name

    try:
        og2x = os.path.join(HERE, "og@2x.png")
        og1x = os.path.join(ROOT, "og.png")
        run_chrome("file://" + tmp_og, og2x, 1200, 630, scale=2)
        subprocess.run(["cp", og2x, og1x], check=True)
        subprocess.run(["sips", "-z", "630", "1200", og1x], check=True, stdout=subprocess.DEVNULL)
    finally:
        os.unlink(tmp_og)

    svg = open(os.path.join(ROOT, "favicon.svg"), encoding="utf-8").read()
    for size, filename in [(32, "favicon-32.png"), (180, "apple-touch-icon.png")]:
        icon_doc = (
            "<!doctype html><html><body style='margin:0;padding:0;background:transparent;overflow:hidden'>"
            + svg.replace("<svg ", f"<svg width='{size}' height='{size}' style='display:block' ")
            + "</body></html>"
        )
        with tempfile.NamedTemporaryFile("w", suffix=".html", encoding="utf-8", delete=False) as tf:
            tf.write(icon_doc)
            tmp_ic = tf.name
        try:
            run_chrome("file://" + tmp_ic, os.path.join(ROOT, filename), size, size, scale=1)
        finally:
            os.unlink(tmp_ic)

    make_ico(os.path.join(ROOT, "favicon-32.png"), os.path.join(ROOT, "favicon.ico"))
    print("Generated og.png (1200x630), scripts/og/og@2x.png (2400x1260), favicon-32.png, apple-touch-icon.png, favicon.ico")


if __name__ == "__main__":
    main()

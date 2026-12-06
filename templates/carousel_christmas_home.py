import subprocess
from PIL import Image
W,H=1080,1350
CREAM="#FAF8F4"; INK="#3F3931"; MUTED="#6F6860"; SKY="#D6E8F2"; PEACH="#F9DCCB"
WORD="M437.5 674.2V582H451.6V674.2Z M491.1 675.4Q483.3 675.4 477.2 672Q471.1 668.5 467.7 662.5Q464.4 656.4 464.4 648.4V612.7H478.4V647.8Q478.4 652.3 479.9 655.4Q481.4 658.5 484.3 660.2Q487.1 661.9 491.1 661.9Q497.2 661.9 500.5 658.2Q503.8 654.6 503.8 647.8V612.7H517.9V648.4Q517.9 656.5 514.5 662.6Q511.1 668.7 505 672Q499 675.4 491.1 675.4Z M556.5 675.4Q548.2 675.4 541.5 671.2Q534.8 667 530.8 659.8Q526.9 652.5 526.9 643.6Q526.9 634.5 530.8 627.2Q534.8 620 541.5 615.7Q548.2 611.4 556.5 611.4Q563.6 611.4 569 614.4Q574.4 617.5 577.6 622.7Q580.8 628 580.8 634.6V652.3Q580.8 658.9 577.7 664.2Q574.6 669.4 569.1 672.4Q563.6 675.4 556.5 675.4ZM558.8 662.1Q566.6 662.1 571.4 656.9Q576.2 651.6 576.2 643.4Q576.2 637.9 574 633.7Q571.9 629.5 568 627.1Q564.1 624.8 558.8 624.8Q553.7 624.8 549.8 627.1Q545.9 629.5 543.6 633.7Q541.4 637.9 541.4 643.4Q541.4 648.9 543.6 653.2Q545.9 657.4 549.8 659.8Q553.7 662.1 558.8 662.1ZM575.3 674.2V657.6L577.8 642.7L575.3 627.8V612.7H589.4V674.2Z M603.7 674.2V612.7H617.8V674.2ZM617.8 640 613 637.6Q613 625.9 618.1 618.7Q623.3 611.4 633.8 611.4Q638.4 611.4 642.1 613.1Q645.9 614.8 649.1 618.5L639.8 628Q638.2 626.2 636.1 625.4Q634.1 624.6 631.4 624.6Q625.5 624.6 621.7 628.3Q617.8 632 617.8 640Z"
def tile(cx, top, size, uid):
    s=size/288.0; tx=cx-size/2-396*s; ty=top-226.8*s
    return f'''<g transform="translate({tx:.2f} {ty:.2f}) scale({s:.4f})"><clipPath id="t{uid}"><rect x="396" y="226.8" width="288" height="288" rx="64.4" ry="64.4"/></clipPath><g clip-path="url(#t{uid})"><rect x="396" y="226.8" width="288" height="144" fill="{SKY}"/><rect x="396" y="370.8" width="288" height="144" fill="{PEACH}"/><path transform="translate(408 220.8) scale(3)" d="M41.55 22.11 A28 28 0 1 0 70.99 57.45 A23 23 0 1 1 41.55 22.11 Z" fill="{INK}"/><rect x="396" y="367.1" width="288" height="3.8" fill="{SKY}"/><rect x="396" y="370.8" width="288" height="3.8" fill="{PEACH}"/><rect x="396" y="367.1" width="288" height="7.5" fill="rgba(63,57,49,0.18)"/></g></g>'''
def head(lines, y, size=96, anchor="middle", x=540, fill=INK, weight=600, fam="Poppins", ls=-0.03, lh=1.14):
    out=""
    for i,l in enumerate(lines):
        out+=f'<text x="{x}" y="{y+i*size*lh:.1f}" text-anchor="{anchor}" font-family="{fam}" font-weight="{weight}" font-size="{size}" letter-spacing="{ls*size:.2f}" fill="{fill}">{l}</text>'
    return out
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{CREAM}"/>{body}</svg>'
def brand(uid): return tile(540, 96, 84, uid)
def dots(n):
    o=""
    for i in range(4):
        o+=f'<circle cx="{540-36+i*24}" cy="1262" r="5" fill="{INK}" opacity="{1 if i==n else 0.22}"/>'
    return o
s1=svg(brand(1)+head(["The only week","we’re all in","the same city?"], 500, 112)+head(["Christmas."], 900, 72, fill=MUTED, weight=600)+dots(0))
cities=[("London",SKY),("Milan",PEACH),("Copenhagen",SKY),("Vienna",PEACH)]
pills=""
pw,ph=560,116; y0=640
for i,(c,col) in enumerate(cities):
    y=y0+i*(ph+22)
    pills+=f'<rect x="{540-pw/2}" y="{y}" width="{pw}" height="{ph}" rx="{ph/2}" fill="{col}"/><text x="540" y="{y+ph/2+17}" text-anchor="middle" font-family="Poppins" font-weight="500" font-size="48" letter-spacing="-0.6" fill="{INK}">{c}</text>'
s2=svg(brand(2)+head(["The other","51 weeks:"], 380, 104)+pills+dots(1))
s3=svg(brand(3)+head(["This Christmas,","plan the next one","before you all","fly back."], 420, 88)+head(["Luar finds the dates you’re all free"], 860, 40, fill=MUTED, weight=400, fam="DM Sans", ls=0)+head(["and the places you can all reach."], 912, 40, fill=MUTED, weight=400, fam="DM Sans", ls=0)+dots(2))
# end card: stacked lockup, exact tile and wordmark outlines
dy=110
end=tile(540, 226.8+dy, 288, 4)+f'<path transform="translate(0 {dy})" fill="{INK}" d="{WORD}"/>'
end+=head(["Your friends live everywhere."], 783+dy, 44, weight=400, fam="DM Sans", ls=0)
end+=head(["Meet somewhere."], 840+dy, 44, fill=MUTED, weight=400, fam="DM Sans", ls=0)
end+=f'<text x="540" y="{1010+dy}" text-anchor="middle" font-family="DM Sans" font-size="38" fill="{MUTED}">Join the waitlist · <tspan fill="{INK}" text-decoration="underline">luarapp.com</tspan></text>'
s4=svg(end+dots(3))
for i,s in enumerate([s1,s2,s3,s4],1):
    open(f"s{i}.svg","w").write(s)
    subprocess.run(["rsvg-convert","-w","1080","-h","1350",f"s{i}.svg","-o",f"s{i}.png"],check=True)
    Image.open(f"s{i}.png").convert("RGB").save(f"{i}.jpg",quality=93)
ims=[Image.open(f"s{i}.png").convert("RGB") for i in range(1,5)]
sheet=Image.new("RGB",(W*2+60,H*2+60),"#DDDAD3")
for i,im in enumerate(ims): sheet.paste(im,(20+(i%2)*(W+20),20+(i//2)*(H+20)))
sheet.resize((sheet.width//2,sheet.height//2)).save("preview.jpg",quality=88)

"""Draw the room tiles at native resolution. Run from anywhere with Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / "art"
INK, SKY, FAR, SLATE, IRON, EDGE = "#090d16","#10192c","#24334b","#324455","#495d69","#82939b"
DARK, OAK, GRAIN, BRASS, GOLD, CREAM = "#302522","#513b30","#78533a","#aa793e","#e6b85d","#f3dfae"
JADE, MINT, LIT = "#215044","#65bf91","#a5ceb0"

def draw(room):
    im = Image.new("RGB",(224,88),SKY)
    d = ImageDraw.Draw(im)
    def box(x,y,w,h,c): d.rectangle((x,y,x+w-1,y+h-1),fill=c)
    def line(points,c): d.line(points,fill=c,width=1)
    def poly(points,c): d.polygon(points,fill=c)
    def panel(x,y,w,h,fill,hi,lo):
        box(x,y,w,h,lo);box(x,y,w-1,h-1,hi);box(x+1,y+1,w-2,h-2,fill)
    def rivet(x,y): box(x,y,2,2,INK);box(x,y,1,1,GOLD)
    # A recessed sash window. Draw the far rooftops, masonry, lit panes and iron sash in depth order.
    for y in range(0,68,7):
        box(0,y,224,1,"#1e2934")
        for x in range((y//7%2)*14,224,29): box(x,y+1,1,6,"#1c2631")
    panel(7,3,96,61,SKY,SLATE,INK)
    for i in range(18):
        x=9+i*5; y=23+(i*17%20)
        box(x,y,5,61-y,FAR)
    for x,y,w in [(10,34,12),(23,40,10),(35,28,13),(50,37,14),(66,20,11),(79,31,13),(93,38,8)]:
        box(x,y,w,60-y,"#182434");box(x+2,y-2,w-4,2,SLATE);box(x+3,y-4,2,3,IRON)
        for yy in range(y+4,58,5):
            for xx in range(x+2,x+w-1,4):
                box(xx,yy,2,2,[FAR,BRASS,IRON,GOLD][(xx+yy*3)%7%4])
    for x in [9,39,70,100]:box(x,4,2,57,INK);box(x+2,4,1,57,SLATE)
    box(9,27,92,2,INK);box(9,29,92,1,IRON)
    panel(4,60,102,4,SLATE,IRON,INK)
    box(0,67,224,10,OAK);box(0,67,224,1,GRAIN)
    for i in range(26):box(i*19%221,69+i%6,2+i%7,1,DARK)
    panel(0,77,224,11,DARK,GRAIN,INK)
    for x in range(5,224,36):panel(x,80,32,7,DARK,OAK,INK)
    def book(x,y,h,c):
        panel(x,y,5,h,c,IRON,INK);box(x+1,y+3,3,1,BRASS);box(x+1,y+h-4,3,1,BRASS)
    def mug(x,y):
        panel(x+9,y+2,5,6,DARK,BRASS,INK);panel(x,y,10,11,BRASS,CREAM,DARK);box(x+1,y+1,7,1,DARK)
    if room=='practice':
        for i,c in enumerate([OAK,JADE,FAR]):book(89+i*6,48-i*2,19+i*2,c)
        poly([(122,22),(129,16),(185,16),(191,22),(184,25)],EDGE)
        poly([(184,24),(191,19),(191,52),(184,59)],SLATE)
        panel(121,22,64,37,IRON,EDGE,INK);panel(125,25,47,28,"#102e29",INK,EDGE)
        for y in range(29,51,5):box(128,y,41,1,"#193d36")
        for i,h in enumerate([4,7,5,10,9,13,8,11,17,14,19]):
            x=129+3*i;y=49-h;box(x,y-2,1,6,MINT);box(x,y,2,3,LIT)
        for y in [28,30,32,34,36]:box(175,y,6,1,SLATE)
        panel(175,45,6,4,SLATE,EDGE,INK);box(176,53,2,1,MINT)
        panel(139,59,27,4,SLATE,IRON,INK)
        poly([(122,63),(171,63),(180,72),(116,72)],EDGE)
        for j in range(3):
            for i in range(12):box(124+4*i-j,64+2*j,3,1,SLATE)
        mug(195,58)
    elif room=='archive':
        for x,y in [(102,14),(140,10),(178,18)]:
            panel(x,y,37,68-y,SLATE,EDGE,INK)
            for yy in range(y+3,60,13):
                panel(x+2,yy,32,12,IRON,SLATE,INK);panel(x+10,yy+2,15,4,CREAM,BRASS,DARK);box(x+12,yy+4,7,1,IRON)
                panel(x+13,yy+7,9,3,INK,BRASS,DARK)
        poly([(138,49),(171,49),(158,67),(125,67)],DARK)
        for i in range(4):
            x=136-i*3;y=48+i*4;box(x,y,29,5,BRASS);box(x+3+i*2,y-2,8,2,GOLD);box(x+1,y+1,24,1,CREAM)
        panel(125,62,34,11,IRON,EDGE,INK);panel(136,65,12,4,DARK,GOLD,INK)
    elif room=='ledger':
        for j,c in enumerate([JADE,OAK,FAR]):panel(86+j,60-j*4,31,4,c,BRASS,INK)
        for offset,color in [(3,OAK),(2,BRASS),(1,CREAM),(0,'#d7c5a2')]:
            poly([(111,53+offset),(134,49+offset),(146,52+offset),(163,47+offset),(179,62+offset),(149,71+offset),(117,68+offset)],color)
        line([(145,53),(149,69)],GRAIN)
        for i in range(5):
            line([(116+i,55+i*2),(134,52+i*2),(141+i,54+i*2)],IRON)
            line([(151,54+i*2),(163+i,51+i*2)],BRASS)
        panel(181,39,29,28,SLATE,EDGE,INK);panel(184,24,21,16,CREAM,EDGE,OAK)
        for i in range(4):box(188,27+i*3,9+i%3*2,1,IRON)
        for j in range(4):
            for i in range(4):panel(184+i*6,44+j*5,5,4,BRASS if i==3 else IRON,EDGE,INK)
    elif room=='bell':
        panel(102,65,49,5,OAK,BRASS,INK);panel(105,61,43,4,BRASS,GOLD,DARK)
        for y,width in enumerate([3,5,7,8,9,10,10,11,11,11,12,12,12,13,13,14,15,16,18,20]):
            box(126-width,41+y,width*2,1,BRASS);box(127-width,41+y,max(1,width//3),1,GOLD);box(130+width//2,41+y,2,1,GRAIN)
        panel(124,33,5,8,BRASS,CREAM,DARK);panel(122,31,9,3,GOLD,CREAM,OAK)
        panel(161,53,44,16,OAK,BRASS,INK);panel(165,51,36,4,BRASS,CREAM,DARK)
        poly([(166,50),(166,36),(170,29),(176,26),(189,26),(196,31),(200,37),(200,50)],SLATE)
        line([(168,48),(168,36),(173,29),(180,27)],LIT)
        for x in [174,184]:panel(x,38,8,10,BRASS,GOLD,DARK);box(x+2,36,3,3,IRON)
        poly([(179,56),(191,56),(199,65),(211,65),(218,72),(201,72)],CREAM)
        for i in range(6):box(185+4*i,58+i*2,2,1,SLATE)
    elif room=='exchange':
        panel(130,13,83,45,OAK,BRASS,INK);panel(133,16,77,39,INK,GRAIN,DARK)
        for j in range(4):
            for i in range(10):
                x=136+i*7;y=19+j*9;panel(x,y,6,7,SLATE,IRON,INK)
                for k in range(3):box(x+1+(i+k)%2,y+1+k,2,1,[GOLD,MINT,EDGE][(j+i//3)%3])
        for x in [132,210]:
            for y in [15,55]:rivet(x,y)
        panel(103,63,25,5,BRASS,GOLD,DARK);panel(113,37,4,26,BRASS,CREAM,OAK)
        poly([(94,37),(96,31),(100,27),(124,27),(130,31),(134,37)],JADE)
        box(101,28,22,2,MINT);box(94,37,40,2,GOLD);box(130,39,1,10,BRASS);box(129,49,3,2,GOLD)
    else:
        panel(100,11,113,56,DARK,BRASS,INK);panel(104,15,105,46,'#272531',OAK,INK)
        for x,y,c in [(110,34,EDGE),(143,24,GOLD),(177,30,BRASS)]:
            panel(x-3,y+2,24,10,INK,c,DARK);poly([(x,y),(x+17,y),(x+15,y+10),(x+10,y+15),(x+7,y+15),(x+2,y+10)],c)
            box(x+2,y+1,13,1,CREAM);box(x+3,y+3,2,5,CREAM);panel(x+7,y+14,4,55-y-14,c,CREAM,DARK)
            panel(x+2,54,15,3,c,CREAM,DARK);panel(x,57,19,4,OAK,BRASS,INK)
        box(102,62,109,2,BRASS)
    im.save(OUT / (room+".webp"),lossless=True)

for room in ("practice","archive","ledger","bell","exchange","vault"):
    draw(room)

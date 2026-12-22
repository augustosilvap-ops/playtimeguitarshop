import sys,os
from rembg import new_session, remove
from PIL import Image
s=new_session('isnet-general-use')
for f in sorted(os.listdir('in')):
    im=Image.open('in/'+f).convert('RGB')
    o=remove(im,session=s,post_process_mask=True)
    a=o.getchannel('A').point(lambda v:255 if v>20 else 0)
    bb=a.getbbox()
    o=o.crop(bb)
    w,h=o.size; p=int(max(w,h)*0.03)
    c=Image.new('RGBA',(w+2*p,h+2*p),(0,0,0,0)); c.paste(o,(p,p))
    if max(c.size)>1100: c.thumbnail((1100,1100))
    c.save('out/'+f.replace('.jpg','.png'),optimize=True)
    print(f, c.size)

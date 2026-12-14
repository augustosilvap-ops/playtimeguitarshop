import cv2,sys,json,numpy as np
src,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
cap=cv2.VideoCapture(src); W=int(cap.get(3)); H=int(cap.get(4))
y0,y1=int(H*.38),int(H*.68); prev=None; xs=[]; t=a; last=W/2
while t<=b:
    cap.set(cv2.CAP_PROP_POS_MSEC,t*1000); ok,f=cap.read()
    if not ok: break
    g=cv2.GaussianBlur(cv2.cvtColor(cv2.resize(f[y0:y1],(W//4,(y1-y0)//4)),cv2.COLOR_BGR2GRAY),(5,5),0).astype(np.float32)
    if prev is not None:
        d=np.abs(g-prev); d[d<18]=0; col=d.sum(0)
        if col.max()>200:
            col=np.convolve(col,np.ones(15)/15,'same'); last=float(np.argmax(col)*4)
    xs.append([round(t,2),last]); prev=g; t+=0.2
json.dump({'W':W,'H':H,'xs':xs},open(sys.argv[4],'w'))
print(len(xs),[int(x[1]) for x in xs[::10]])

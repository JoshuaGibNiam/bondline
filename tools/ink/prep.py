import re,json,glob,random,math,os
random.seed(7)
# UJI: w01..w06 train, w07..w11 test
U={}
for f in sorted(glob.glob('dl/a/data/UJIpenchars-w*')):
    w=f[-3:];cur=None;D={}
    for ln in open(f,encoding='latin1'):
        m=re.match(r'\.SEGMENT CHARACTER \S+ \S+ "(.)"',ln)
        if m: cur=[];D.setdefault(m.group(1),[]).append(cur);on=False;continue
        if ln.startswith('.PEN_DOWN'): cur is not None and cur.append([]);on=True;continue
        if ln.startswith('.PEN_UP'): on=False;continue
        m=re.match(r'\s*(-?\d+)\s+(-?\d+)\s*$',ln)
        if m and cur is not None and on: cur[-1].append([int(m.group(1)),int(m.group(2))])
    U['u'+w[1:]]={k:[[s for s in g if s] for g in v if any(g)] for k,v in D.items()}
print({k:len(v) for k,v in U.items()},len(U['u01'].get('A',[])))
print(json.dumps(U['u01']['N'][0])[:300])
# omniglot latin 26 classes in order; 20 drawers
O={}
for i,d in enumerate(sorted(os.listdir('dl/strokes_background/Latin'))):
    for f in sorted(os.listdir('dl/strokes_background/Latin/'+d)):
        w='o'+f[-6:-4];S=[];cur=None
        for ln in open(f'dl/strokes_background/Latin/{d}/{f}'):
            ln=ln.strip()
            if ln in('START','BREAK'):
                if ln=='BREAK' or cur is None: 
                    pass
                if cur: S.append(cur)
                cur=[];continue
            x=ln.split(',');cur.append([float(x[0]),-float(x[1])])
        if cur:S.append(cur)
        O.setdefault(w,{})[i]=S
json.dump({'U':U,'O':O},open('letters.json','w'))
def line_pool():
    out=[]
    for ln in open('dl/qd_line.ndjson'):
        try:d=json.loads(ln)
        except:continue
        if not d['recognized'] or len(d['drawing'])!=1:continue
        p=list(zip(*d['drawing'][0]))
        if len(p)<2:continue
        a,b=p[0],p[-1];L=math.dist(a,b)
        if L<120:continue
        ln_=sum(math.dist(p[i],p[i+1]) for i in range(len(p)-1))
        if ln_>1.12*L:continue
        # residual at 12 stations
        r=[];ux,uy=(b[0]-a[0])/L,(b[1]-a[1])/L
        q=[((x-a[0])*ux+(y-a[1])*uy,-(x-a[0])*uy+(y-a[1])*ux) for x,y in p]
        for k in range(13):
            t=L*k/12
            for i in range(len(q)-1):
                if q[i][0]<=t<=q[i+1][0]+1e-9:
                    d_=q[i+1][0]-q[i][0];f=(t-q[i][0])/d_ if d_ else 0;r.append(round((q[i][1]+f*(q[i+1][1]-q[i][1]))/L,4));break
            else:r.append(0)
        out.append(r)
    return out
P=line_pool();random.shuffle(P);P=P[:4000];print(len(P),sum(max(map(abs,r)) for r in P)/len(P))
json.dump(P,open('lines.json','w'))
H=[]
for ln in open('dl/qd_hexagon.ndjson'):
    try:d=json.loads(ln)
    except:continue
    if d['recognized']:H.append([[list(p) for p in zip(*s)] for s in d['drawing']])
print(len(H));json.dump(H[:6000],open('hex.json','w'))

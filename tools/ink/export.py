import torch,json,struct,numpy as np,sys
import trainA,trainB
sa=torch.load(sys.argv[1]);sb=torch.load(sys.argv[2]);out=sys.argv[3];blob=b'';LA=[];LB=[]
def put(w,b,meta,dst):  # w: (...,out) float
    global blob
    o=w.shape[-1];f=w.reshape(-1,o);sc=np.maximum(np.abs(f).max(0),1e-8)/127;q=np.clip(np.round(f/sc),-127,127).astype(np.int8)
    blob+=sc.astype('<f4').tobytes()+b.astype('<f4').tobytes()+q.tobytes();dst.append(dict(meta,out=o,n=int(q.size)))
n=lambda t:t.numpy().astype(np.float64)
def lin(id,k):put(n(sa[k+'.weight']).T,n(sa[k+'.bias']),{'id':id},LA)
lin('i0','inp.0');lin('i1','inp.2');lin('p0','pin.0');lin('p1','pin.2')
for i in range(trainA.NL):
    for a,b in(('b','bi'),('q','q'),('k','k'),('v','v'),('o','o'),('f1','f1'),('f2','f2')):lin(a+str(i),f'{b}.{i}')
    for a in('n1','n2'):put(n(sa[f'{a}.{i}.weight'])[None],n(sa[f'{a}.{i}.bias']),{'id':a+str(i)},LA)
put(n(sa['nf.weight'])[None],n(sa['nf.bias']),{'id':'nf'},LA)
for k in('cls','sc','pa','pb','pc'):lin(k,k)
def bn(p,meta,dw=False):
    w=n(sb[p+'.0.weight']);g=n(sb[p+'.1.weight']);b=n(sb[p+'.1.bias']);m=n(sb[p+'.1.running_mean']);v=n(sb[p+'.1.running_var']);s=g/np.sqrt(v+1e-5)
    w=w*s[:,None,None,None];put(np.transpose(w,(2,3,1,0)),b-m*s,meta,LB)
bn('stem.0',dict(k=[5,5],s=[2,2],p=[2,2],relu=1));bn('stem.1',dict(k=[3,3],s=[2,1],p=[1,1],relu=1));bn('stem.2',dict(k=[3,3],s=[2,1],p=[1,1],relu=1));bn('stem.3',dict(k=[4,3],s=[1,1],p=[0,1],relu=1))
for i,k in enumerate((5,7,9)):
    bn(f'bl.{i}.0',dict(k=[1,1],s=[1,1],p=[0,0],relu=1,res=1));bn(f'bl.{i}.1',dict(k=[1,k],s=[1,1],p=[0,k//2],relu=1,dw=1));bn(f'bl.{i}.2',dict(k=[1,1],s=[1,1],p=[0,0],res=2))
put(np.transpose(n(sb['out.weight']),(2,3,1,0)),n(sb['out.bias']),dict(k=[1,1],s=[1,1],p=[0,0]),LB)
h=json.dumps({'ch':trainB.CH,'cfg':{'d':trainA.D,'h':trainA.H,'l':trainA.NL},'a':LA,'b':LB},separators=(',',':')).encode();open(out,'wb').write(struct.pack('<I',len(h))+h+blob);print(len(h)+4+len(blob))

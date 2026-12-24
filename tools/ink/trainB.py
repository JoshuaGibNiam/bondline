import torch,torch.nn as nn,torch.nn.functional as F,numpy as np,sys,time,subprocess,os
torch.manual_seed(0);CH='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';HH=28
def cb(a,b,k,s,p,g=1):return nn.Sequential(nn.Conv2d(a,b,k,s,p,groups=g,bias=False),nn.BatchNorm2d(b))
class Net(nn.Module):
    def __init__(s):
        super().__init__();s.stem=nn.ModuleList([cb(4,24,5,2,2),cb(24,48,3,(2,1),1),cb(48,80,3,(2,1),1),cb(80,128,(4,3),1,(0,1))])
        s.bl=nn.ModuleList([nn.ModuleList([cb(128,128,1,1,0),cb(128,128,(1,k),1,(0,k//2),128),cb(128,128,1,1,0)]) for k in(5,7,9)]);s.out=nn.Conv2d(128,len(CH)+1,1);s.dr=nn.Dropout(.1)
    def forward(s,x):
        for l in s.stem:x=F.relu(l(x))
        for a,b,c in s.bl:x=x+s.dr(c(F.relu(b(F.relu(a(x))))))
        return s.out(x).squeeze(2)
def load(f):
    b=np.fromfile(f,np.uint8).tobytes();o=0;R=[]
    while o<len(b):
        w=int(np.frombuffer(b,np.int32,1,o)[0]);t=b[o+4:o+16].decode().strip();o+=16;a=np.frombuffer(b,np.int8,HH*w*4,o).reshape(HH,w,4);o+=HH*w*4;R.append((w,t,a))
    return R
def batch(R):
    W=max(r[0] for r in R);x=np.zeros((len(R),HH,W,4),np.float32)
    for i,r in enumerate(R):x[i,:,:r[0]]=r[2]/127.
    T=[[CH.index(c) for c in r[1]] for r in R];return torch.from_numpy(x).permute(0,3,1,2),torch.tensor([(r[0]+1)//2 for r in R]),torch.tensor(sum(T,[])),torch.tensor([len(t) for t in T])
def dec(p,n):
    k=p[:,:n].argmax(0).tolist();o='';q=-1
    for c in k:
        if c!=q and c<len(CH):o+=CH[c]
        q=c
    return o
def evalu(net,R):
    net.eval();bad=[]
    with torch.no_grad():
        for r in R:
            x,n,_,_=batch([r]);t=dec(net(x)[0],n[0])
            if t!=r[1]:bad.append((r[1],t))
    net.train();return bad
if __name__=='__main__':
    T=float(sys.argv[1]);out=sys.argv[2];lr0=float(sys.argv[3]) if len(sys.argv)>3 else 2e-3;net=Net()
    if len(sys.argv)>4:net.load_state_dict(torch.load(sys.argv[4]))
    print(sum(p.numel() for p in net.parameters()));dev=load('data/b_dev.bin')[:1500];ema={k:v.clone() for k,v in net.state_dict().items()};opt=torch.optim.AdamW(net.parameters(),lr0,weight_decay=.01);t0=tl=time.time();st=0;rs=np.random.RandomState(0);sh=int(os.environ.get('SH','0'))
    def gen(k):return subprocess.Popen(['node','dumpB.cjs',f'data/b_{out}_{k}.bin','12000',str(2000+k),'train'])
    q=[(sh+i,gen(sh+i)) for i in range(1)]
    while time.time()-t0<T:
        k,p=q.pop(0);p.wait();q.append((k+1,gen(k+1)));f=f'data/b_{out}_{k}.bin';R=load(f);os.remove(f);R.sort(key=lambda r:r[0]+rs.rand()*8);B=[R[i:i+48] for i in range(0,len(R),48)];rs.shuffle(B)
        for b in B:
            fr=(time.time()-t0)/T
            if fr>=1:break
            for g in opt.param_groups:g['lr']=lr0*min(1,(st+1)/200)*max(.02,.5*(1+np.cos(np.pi*fr)))
            x,n,t,tn=batch(b);L=F.ctc_loss(net(x).permute(2,0,1).log_softmax(-1),t,n,tn,blank=len(CH),zero_infinity=True);opt.zero_grad();L.backward();nn.utils.clip_grad_norm_(net.parameters(),2.);opt.step();st+=1;d=min(.998,(st+1)/(st+20))
            with torch.no_grad():
                for n_,v in net.state_dict().items():
                    if v.dtype.is_floating_point:ema[n_].mul_(d).add_(v,alpha=1-d)
        if time.time()-tl>180 or time.time()-t0>=T:
            tl=time.time();e=Net();e.load_state_dict(ema);bad=evalu(e,dev);print(int(time.time()-t0),st,round(L.item(),4),'free-read err %.4f'%(len(bad)/len(dev)),bad[:12],flush=True);torch.save(ema,out+'.pt')
    for _,p in q:p.kill()

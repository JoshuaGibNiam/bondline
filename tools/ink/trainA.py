import torch,torch.nn as nn,torch.nn.functional as F,numpy as np,sys,time,glob,subprocess,json,os
torch.manual_seed(int(os.environ.get('SEED','0')));NF,PF,NC=52,10,12;BS=int(os.environ.get('BS','32'));D,H,NL=88,4,4
class Net(nn.Module):
    def __init__(s):
        super().__init__();s.inp=nn.Sequential(nn.Linear(NF,160),nn.ReLU(),nn.Linear(160,D));s.pin=nn.Sequential(nn.Linear(PF,32),nn.ReLU(),nn.Linear(32,32),nn.ReLU());s.bi=nn.ModuleList([nn.Linear(32,H) for _ in range(NL)]);s.q=nn.ModuleList([nn.Linear(D,D) for _ in range(NL)]);s.v=nn.ModuleList([nn.Linear(D,D) for _ in range(NL)]);s.o=nn.ModuleList([nn.Linear(D,D) for _ in range(NL)]);s.k=nn.ModuleList([nn.Linear(D,D) for _ in range(NL)])
        s.f1=nn.ModuleList([nn.Linear(D,2*D) for _ in range(NL)]);s.f2=nn.ModuleList([nn.Linear(2*D,D) for _ in range(NL)]);s.n1=nn.ModuleList([nn.LayerNorm(D) for _ in range(NL)]);s.n2=nn.ModuleList([nn.LayerNorm(D) for _ in range(NL)]);s.nf=nn.LayerNorm(D)
        s.cls=nn.Linear(D,NC);s.sc=nn.Linear(D,1);s.pa=nn.Linear(D,40);s.pb=nn.Linear(32,40);s.pc=nn.Linear(40,1)
    def forward(s,x,y,m):
        B,N,_=x.shape;h=s.inp(x);p=s.pin(y);mm=(~m)[:,None,None,:]
        for i in range(NL):
            z=s.n1[i](h);f=lambda l:l(z).view(B,N,H,D//H).transpose(1,2);a=(f(s.q[i])@f(s.k[i]).transpose(-1,-2))/(D//H)**.5+s.bi[i](p).permute(0,3,1,2);a=a.masked_fill(mm,-1e4).softmax(-1);h=h+s.o[i]((a@f(s.v[i])).transpose(1,2).reshape(B,N,D));h=h+s.f2[i](F.relu(s.f1[i](s.n2[i](h))))
        h=s.nf(h);u=s.pa(h);e=s.pc(F.relu(u[:,:,None]+u[:,None]+s.pb(p)+s.pb(p).transpose(1,2))).squeeze(-1);w=m.float();return s.cls(h),e,(s.sc(h).squeeze(-1)*w).sum(1)/w.sum(1)
def load(f):
    b=np.fromfile(f,np.uint8).tobytes();o=0;R=[]
    while o<len(b):
        n=int(np.frombuffer(b,np.int32,1,o)[0]);l=float(np.frombuffer(b,np.float32,1,o+4)[0]);o+=8;c=np.frombuffer(b,np.int8,n,o);o+=n;g=np.frombuffer(b,np.int8,n,o);o+=n;x=np.frombuffer(b[o:o+4*n*NF],np.float32).reshape(n,NF);o+=4*n*NF;y=np.frombuffer(b,np.int8,n*n*PF,o).reshape(n,n,PF);o+=n*n*PF;R.append((c,g,x,y,l))
    return R
def batch(R):
    N=max(len(r[0]) for r in R);B=len(R);c=np.full((B,N),-1);g=np.full((B,N),-1);x=np.zeros((B,N,NF),np.float32);y=np.zeros((B,N,N,PF),np.float32);l=np.zeros(B,np.float32)
    for i,r in enumerate(R):n=len(r[0]);c[i,:n]=r[0];g[i,:n]=r[1];x[i,:n]=r[2];y[i,:n,:n]=r[3]/127.;l[i]=r[4]
    return [torch.from_numpy(a) for a in(c,g,x,y,l)]
def loss(net,b):
    c,g,x,y,l=b;m=c>=0;p,e,s=net(x,y,m);a=F.cross_entropy(p[m],c[m],label_smoothing=.02);q=(c==6);pm=q[:,:,None]&q[:,None];pm=pm&~torch.eye(c.shape[1],dtype=torch.bool);t=(g[:,:,None]==g[:,None]).float();e_=F.binary_cross_entropy_with_logits(e[pm],t[pm]) if pm.any() else 0
    return a+e_+.3*F.mse_loss(s,l),p,e,m,pm,t
def evalu(net,R):
    net.eval();bad=0;sb=0;eb=0;n=0;cm=np.zeros((NC,NC),int);se=0
    with torch.no_grad():
        for i in range(0,len(R),50):
            b=batch(R[i:i+50]);_,p,e,m,pm,t=loss(net,b);w=(p.argmax(-1)!=b[0])&m;w2=((e>0)!=(t>.5))&pm
            bad+=((w.any(1))|(w2.any(2).any(1))).sum().item();sb+=w.any(1).sum().item();eb+=w2.any(2).any(1).sum().item();np.add.at(cm,(b[0][m].numpy(),p.argmax(-1)[m].numpy()),1)
    net.train();return bad/len(R),sb/len(R),eb/len(R),cm
if __name__=='__main__':
    T=float(sys.argv[1]);out=sys.argv[2];lr0=float(sys.argv[3]) if len(sys.argv)>3 else 2e-3;net=Net()
    if len(sys.argv)>4:net.load_state_dict(torch.load(sys.argv[4]))
    print(sum(p.numel() for p in net.parameters()));dev=load('data/a_dev.bin');pdev=load('data/p_dev.bin');ema={k:v.clone() for k,v in net.state_dict().items()};opt=torch.optim.AdamW(net.parameters(),lr0,weight_decay=.01);t0=time.time();st=0;sh=int(os.environ.get('SH','0'));rs=np.random.RandomState(sh);tl=t0
    def gen(k):return subprocess.Popen(['node','dumpA.cjs',f'data/a_{out}_{k}.bin','8000',str(1000+k),'train'])
    NG=int(os.environ.get('NG','2'));q=[(sh+i,gen(sh+i)) for i in range(NG)];nxt=sh+NG;pool=[];tot=0
    while time.time()-t0<T:
        
        for z in list(q):
            if z[1].poll() is not None or not pool:
                z[1].wait();q.remove(z);q.append((nxt,gen(nxt)));nxt+=1;f=f'data/a_{out}_{z[0]}.bin';pool.append([0,load(f)]);os.remove(f);tot+=1
                if len(pool)>10:pool.sort(key=lambda z:-z[0]);pool.pop(0)
        pool.sort(key=lambda z:z[0]);pool[0][0]+=1;R=list(pool[0][1]);R.sort(key=lambda r:len(r[0])+rs.rand()*6);B=[R[i:i+BS] for i in range(0,len(R),BS)];rs.shuffle(B)
        for b in B:
            fr=(time.time()-t0)/T
            if fr>=1:break
            for g in opt.param_groups:g['lr']=lr0*min(1,(st+1)/300)*max(.02,.5*(1+np.cos(np.pi*fr)))
            L=loss(net,batch(b))[0];opt.zero_grad();L.backward();nn.utils.clip_grad_norm_(net.parameters(),1.);opt.step();st+=1
            d=min(.999,(st+1)/(st+20))
            with torch.no_grad():
                for n_,v in net.state_dict().items():ema[n_].mul_(d).add_(v,alpha=1-d)
        if time.time()-tl>240 or time.time()-t0>=T:
            tl=time.time();e=Net();e.load_state_dict(ema);r=evalu(e,dev);print('shards',tot,'page err %.4f'%evalu(e,pdev)[0],end=' ');print(int(time.time()-t0),st,round(L.item(),4),'sketch err %.4f cls %.4f group %.4f'%r[:3],flush=True);torch.save(ema,out+'.pt')
    for _,p in q:p.kill()
    print(r[3])

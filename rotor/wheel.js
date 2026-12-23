/* Parametric wheel in local XYZ. Each strip joins two cross sections. */
function render(el,paint,yaw=-.51,tilt=-.16,roll=.1,fast=false,worn=false){
const S=fast?410:Math.min(1480,Math.max(800,Math.floor(el.clientWidth*2))), ctx=el.getContext('2d');
el.width=el.height=S;
const img=ctx.createImageData(S,S),pix=new Uint32Array(img.data.buffer),depth=new Float32Array(S*S);
const {sin,cos,PI,min,max,abs}=Math,TAU=2*PI, ca=cos(yaw),sa=sin(yaw),ct=cos(tilt),st=sin(tilt),cr=cos(roll),sr=sin(roll)
function point(x,y,z){
let a=x*cr-y*sr,b=x*sr+y*cr,c=a*ca+z*sa,d=z*ca-a*sa,k=b*st+d*ct,scale=S*.408/(1-k*.141)
return [S*(.5+sa*.065)+c*scale,S*.5+(b*ct-d*st)*scale,k+3,c,b*ct-d*st,k]
}
function tri(a,b,c,col){
let x=a[0],y=a[1],u=b[0]-x,v=b[1]-y,h=c[0]-x,j=c[1]-y,D=u*j-v*h;
if(abs(D)<.001)return;
let x0=max(0,Math.ceil(min(x,b[0],c[0]))),x1=min(S-1,max(x,b[0],c[0])),y0=max(0,Math.ceil(min(y,b[1],c[1]))),y1=min(S-1,max(y,b[1],c[1]));
let dz=b[2]-a[2],ez=c[2]-a[2];j/=D;h/=D;v/=D;u/=D;
for(let l=y0;l<=y1;l++){
let m=(x0-x)*j-(l-y)*h,n=(l-y)*u-(x0-x)*v;
for(let i=x0,p=l*S+x0;i<=x1;i++,p++,m+=j,n-=v){
if(m<-.00001||n<-.00001||m+n>1.00001)continue;
let z=a[2]+m*dz+n*ez;if(z>=depth[p]){pix[p]=col;depth[p]=z}
}}
}
function quad(a,b,c,d,f,mat=paint){
let u=c[3]-a[3],v=c[4]-a[4],w=c[5]-a[5],g=d[3]-b[3],h=d[4]-b[4],l=d[5]-b[5],
x=v*l-w*h,y=w*g-u*l,z=u*h-v*g,L=Math.hypot(x,y,z)||1;
if(z<0)L=-L;x/=L;y/=L;z/=L;
let X=(a[3]+c[3])*.5,Y=(a[4]+c[4])*.5,Z=(a[5]+c[5])*.5;
let r=2*(z-.14*(X*x+Y*y)),rx=x*r+.14*X,ry=y*r+.14*Y;
let beam=(p,width)=>Math.exp(-p*p/width)
let light=.115+.25*max(0,z*.65-x*.4-y*.85)+.54*beam(ry+.58+.25*rx,.044)+.87*beam(rx+.84-.26*ry,.018)+.72*beam(rx-.72,.027)+.45*beam(ry-.85+.2*rx,.014)+.48*beam(ry+.99,.012);
light*=f*max(.25,1-.29*Y-.18*X);
let spec=max(0,light-.83)*100;
let color=0xff000000|min(255,mat[0]*light+spec)|min(255,mat[1]*light+spec)<<8|min(255,mat[2]*light+spec)<<16;
tri(a,b,c,color);tri(a,c,d,color)
}
const dark=[33,36,41],steel=[165,170,177],N=fast?96:240
function lathe(profile,X=0,Y=0,n=N,mat=paint){
let prev;
for(let i=0;i<=n;i++){
let t=i*TAU/n,cur=profile.map(([r,z])=>point(X+r*cos(t),Y+r*sin(t),z))
if(i)for(let k=1;k<cur.length;k++)quad(prev[k-1],cur[k-1],cur[k],prev[k],profile[k][2]??1,mat)
prev=cur
}}
lathe([[.906,-.43],[.915,-.463,.4],[.981,-.463,.7],[1,-.45,.82],[1,-.42,.85],[.956,-.398,.65],[.948,-.30,.52],[.946,-.24,.36],[.96,-.235,.8],[.96,-.216,.55],[.94,-.205,.4],[.91,-.16,.6],[.91,.15,.48],[.955,.21,.68],[.962,.36,.65],[.99,.38,.8],[1,.4,1],[1,.433,1],[.991,.446,1.25],[.982,.451,1.1],[.969,.451,.87],[.96,.447,.6],[.956,.434,.58],[.947,.431,1.18],[.936,.426,.75],[.93,.407,.48],[.916,.404,.78],[.90,.398,1],[.884,.38,.6],[.876,.34,.28],[.865,.19,.22],[.85,.12,.16],[.85,-.22,.23],[.906,-.43,.32]])
lathe([[0,-.06],[.27,-.06,.35],[.304,.113,.42],[.29,.169,.57],[.257,.19,.68],[.168,.203,.77],[.15,.218,.87],[0,.218,.7]])
// Five pairs of sculpted spokes, with chamfered shoulders.
for(let k=0;k<5;k++)for(let side of [-1,1]){
let a=k*TAU/5-PI/2,prev;
for(let i=0;i<=24;i++){
let t=i/24,R=.22+.703*t,T=a+side*(.295-.17*t+.035*sin(t*PI)),width=.049+.031*(1-t)**4+.021*t**8,
z=.188+.205*(1-(1-t)**1.75)+.017*sin(t*PI);
let cur=[[-.69,-.123],[.69,-.123],[1,-.041],[1,-.016],[.94,-.008],[.8,-.002],[.64,0],[-.64,0],[-.8,-.002],[-.94,-.008],[-1,-.016],[-1,-.041],[-.69,-.123]].map(([m,d])=>point(R*cos(T)-m*width*sin(T),R*sin(T)+m*width*cos(T),z+d))
if(i)for(let j=1;j<cur.length;j++)quad(prev[j-1],cur[j-1],cur[j],prev[j],[0,.33,.42,.68,1,1.16,1.08,1.06,1.08,1.16,1,.68,.42][j]*(.73+.32*sin(t*2.4)))
prev=cur
}}
for(let i=0;i<5;i++){
let a=i*TAU/5-PI/2,x=.209*cos(a),y=.209*sin(a);
lathe([[.055,.197],[.052,.207,1],[.045,.21,.72],[.042,.207,.36],[0,.207,.045]],x,y,44)
lathe([[.032,.209],[.031,.216,.38],[.025,.221,.83],[.018,.221,.62],[.016,.218,.2],[0,.218,.05]],x,y,6,steel)
}
lathe([[.149,.217],[.141,.227,1],[.134,.228,.79],[.128,.225,.25],[0,.225,.16]])
lathe([[.124,.226],[.118,.235,.8],[0,.238,.84]],0,0,90,dark)
for(let i=-1;i<=1;i++){
let p=(x,y)=>point(i*.041+x-y*.38,y,.241)
quad(p(-.014,-.042),p(.014,-.042),p(.014,.042),p(-.014,.042),2,[255,82,15])
}
let seed=17;
for(let i=0;i<pix.length;i++)if(pix[i]){
let p=i*4,noise=(((seed=Math.imul(16807,seed))>>>16)/65536-.5)*(worn?58:5)
if(worn){let x=i%S/S,y=i/S/S;noise-=35+22*sin(x*37+cos(y*42))*cos(y*30+x*4);if(noise<-55)img.data[p]+=32}
for(let j=0;j<3;j++)img.data[p+j]+=noise
}
ctx.putImageData(img,0,0)
}

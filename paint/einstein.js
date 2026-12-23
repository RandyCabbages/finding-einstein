/* An old physicist, sculpted from scratch: skull, brow, nose, moustache, that hair, a wool jumper. */
const EINSTEIN=`uniform vec2 S;uniform float X,Y,Z,PAT,ACC,SM,LID;uniform vec2 RT,GZ;uniform vec3 SUN,TC,BGA,BGB,KEY;uniform vec4 FK[6];layout(location=0) out vec4 o;
float M;
float strands(vec3 p,float f){return vn3(p*vec3(f,f*.35,f))*.6+vn3(p*vec3(f*2.3,f*.7,f*2.3)+5.)*.4;}
void U(inout float d,float e,float m){if(e<d){d=e;M=m;}}
float face(vec3 p){vec3 s=vec3(abs(p.x),p.yz);
 float d=ell(p-vec3(0,.12,-.08),vec3(.77,.80,.84));d=smin(d,ell(p-vec3(0,-.34,.12),vec3(.62,.58,.60)),.25);
 d=smin(d,ell(p-vec3(0,-.80,.42),vec3(.24,.17,.20)),.22);
 d=smin(d,ell(s-vec3(.36,-.24,.44),vec3(.22,.19,.20)),.16);
 d=smin(d,cap(s,vec3(.10,.20,.72),vec3(.44,.23,.52),.10,.085),.13);
 d=smax(d,-ell(s-vec3(.27,.04,.80),vec3(.185,.125,.17)),.12);
 d=smin(d,cap(p,vec3(0,.12,.72),vec3(0,-.20,.93),.075,.115),.11);d=smin(d,ell(p-vec3(0,-.25,.94),vec3(.125,.105,.12)),.06);d=smin(d,ell(s-vec3(.105,-.275,.84),vec3(.075,.062,.085)),.05);
 d=smax(d,-cap(s,vec3(.20,-.28,.80),vec3(.34,-.56,.60),.022,.012),.07);
 d=smin(d,ell(s-vec3(.27,-.10,.66),vec3(.13,.05,.08)),.06);
 d+=.011*sin(p.y*44.+sin(p.x*5.)*1.7)*smoothstep(.32,.42,p.y)*smoothstep(.80,.62,p.y)*smoothstep(.55,.2,s.x);
 d+=.007*sin(atan(p.y-.03,s.x-.30)*15.)*smoothstep(.08,.16,length(s.xy-vec2(.36,.03)))*smoothstep(.30,.18,length(s.xy-vec2(.42,.03)))*step(.36,s.x);
 d+=.004*(vn3(p*17.)-.5);return d;}
float map(vec3 p){M=0.;vec3 q=p;q.xy*=rot(RT.x);q.xz*=rot(RT.y);vec3 s=vec3(abs(q.x),q.yz);
 float d=face(q);M=1.;
 vec3 ec=vec3(.265,.045,.625);U(d,length(s-ec)-.118,2.);
 float up=max(length(s-ec)-.136,-(q.y-LID+.25*(s.x-.27)*(s.x-.27)*8.));float lo=max(length(s-ec)-.130,(q.y+.012));U(d,min(up,lo),1.);
 U(d,smax(ell(s-vec3(.80,-.05,-.02),vec3(.09,.24,.15)),-ell(s-vec3(.88,-.03,.05),vec3(.05,.15,.08)),.04),1.);
 float n=strands(q*vec3(1.,1.,1.),16.);
 vec3 b=s-vec3(.29,.265,.70);b.y-=.05*sin(b.x*7.+1.);b.z+=b.x*.42;U(d,ell(b,vec3(.215,.060,.085))-(n-.5)*.09,3.);
 vec3 m=q-vec3(0,-.455,.75);m.y+=.55*m.x*m.x+.03*smoothstep(.1,.0,s.x);m.z+=.75*m.x*m.x;float ms=vn3(vec3(q.x*30.+q.y*q.x*14.,q.y*4.,3.));U(d,ell(m,vec3(.42,.15,.17))-(ms-.5)*.10,3.);
 U(d,ell(q-vec3(0,-.615-SM*q.x*q.x,.70),vec3(.17,.045,.09)),4.);if(ACC>.5&&ACC<1.5){float pd=cap(q,vec3(.12,-.62,.78),vec3(.62,-.86,1.35),.035,.045);pd=min(pd,max(cap(q,vec3(.62,-.92,1.36),vec3(.66,-.60,1.40),.15,.17),-cap(q,vec3(.64,-.70,1.38),vec3(.68,-.3,1.44),.10,.12)));U(d,pd,7.);}if(ACC>1.5&&ACC<2.5){vec3 e=s-vec3(.29,.03,.90);e.xz*=rot(-.25);float gl=length(vec2(length(e.xy)-.215,e.z))-.018;gl=min(gl,cap(s,vec3(0.,.07,.99),vec3(.09,.06,.95),.018,.018));gl=min(gl,cap(s,vec3(.49,.06,.82),vec3(.80,.10,.05),.016,.016));U(d,gl,8.);}if(ACC>2.5&&ACC<3.5){vec3 b=q-vec3(.80,.50,.42);float f=length(b)-.07;for(int i=0;i<6;i++){float a=float(i)*1.047;f=min(f,ell(b-vec3(cos(a)*.13,sin(a)*.13,-.02),vec3(.085,.085,.03)));}U(d,f,9.);}if(ACC>3.5&&ACC<4.5){vec3 b=q-vec3(0,-1.42,.42);b.x=abs(b.x);U(d,min(ell(b-vec3(.20,0,0),vec3(.20,.13+.25*b.x*0.,.08)),length(b)-.08),9.);}
 /* hair: a cloud of locks, thrown up and out from the scalp */
 vec3 h=q-vec3(0,.16,-.22);vec3 dv=normalize(h);float a=atan(h.x,h.y),R0=length(h);
 float wa=a+.35*sin(R0*4.+a*3.)+.25*(vn3(h*2.6)-.5);
 float lock=vn3(vec3(wa*3.4,dv.z*3.,1.))*.44+vn3(vec3(wa*8.5,dv.z*6.,R0*1.6+4.))*.22+vn3(vec3(wa*22.,dv.z*13.,R0*2.2))*.11+vn3(vec3(wa*58.,dv.z*30.,R0*3.))*.05;
 float hd=ell(h,vec3(1.16,.98,.90))-(lock-.36)*.62;
 hd=smin(hd,ell(s-vec3(.93,-.10,-.12),vec3(.36,.52,.42))-(lock-.36)*.55,.2);
 /* the hairline: high on the forehead, coming down past the temples and over the ears */
 float fc=length((s.xy-vec2(0,.05))*vec2(1.18,1.))-.70+.10*(lock-.4);hd=smax(hd,-max(fc,-(q.z-.02)),.09);hd=smax(hd,q.z-.62,.12);
 U(d,hd,5.);
 /* neck, jumper, collar */
 U(d,cap(q,vec3(0,-.7,-.10),vec3(0,-1.5,-.18),.42,.48),1.);
 vec3 j=p-vec3(0,-2.35,-.25);float w=.012*sin(p.x*48.+sin(p.y*3.)*2.)+.03*(fbm(p.xy*3.)-.5)+.06*sin(p.y*7.+p.x*4.+sin(p.x*3.)*2.)*smoothstep(.4,1.4,abs(p.x));float bd=smin(ell(j,vec3(1.62,1.18,.80)),ell(p-vec3(0,-1.50,-.2),vec3(.86,.34,.52)),.3)-w;
 U(d,bd,6.);vec3 cq=p-vec3(0,-1.30,-.12);cq.yz*=rot(-.32);float cr=length(vec2(length(cq.xz*vec2(1.,1.12))-.50,cq.y))-.115-.012*sin(atan(cq.z,cq.x)*60.);U(d,cr,6.);return d;}
vec3 nor(vec3 p,float e){vec3 n=vec3(0);for(int i=min(0,int(p.x+99.));i<4;i++){vec3 v=i==0?vec3(1,-1,-1):i==1?vec3(-1,-1,1):i==2?vec3(-1,1,-1):vec3(1);n+=v*map(p+v*e*.7);}return normalize(n);}
float sh(vec3 p){float r=1.,t=.05;for(int i=0;i<44;i++){float h=map(p+SUN*t);r=min(r,7.*h/t);if(r<.01)break;t+=clamp(h*.7,.02,.2);if(t>3.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float a=0.,s=1.;for(int i=1;i<6;i++){float h=.05*float(i);a+=(h-map(p+n*h))*s;s*=.75;}return clamp(1.-1.5*a,0.,1.);}
void main(){vec3 col=vec3(0);float z=0.;for(int k=min(0,int(S.x));k<2;k++){vec2 q=(gl_FragCoord.xy+vec2(k==0?.25:.75,k==0?.7:.2)-.5*S)/S.y;q=q/Z+vec2(X,Y);
 vec3 ro=vec3(0,-.42,7.6),rd=normalize(vec3(q,-2.15));float t=4.5,h;for(int i=0;i<300;i++){h=map(ro+rd*t);if(h<.0007/max(1.,Z*.12)||t>11.)break;t+=h*.33;}
 float v=fbm(q*2.2+3.),v2=fbm(q*5.+v*2.);vec3 c=mix(BGA,BGB,smoothstep(.1,.9,v+.35*q.x+.12))*(.75+.6*v2);float zz=1.;
 if(t<11.){vec3 p=ro+rd*t;map(p);float m=M;vec3 n=nor(p,m==5.||m==3.?.007:.0035);vec3 g=p;g.xy*=rot(RT.x);g.xz*=rot(RT.y);vec3 a=vec3(.84,.58,.43);
  if(m==1.){a=mix(a,vec3(.80,.36,.27),.55*exp(-9.*dot(g-vec3(0,-.24,.95),g-vec3(0,-.24,.95)))+.40*exp(-22.*pow(length(vec2(abs(g.x)-.40,g.y+.20)),2.)));a=mix(a,vec3(.60,.37,.31),.5*exp(-60.*pow(length(vec2((abs(g.x)-.27)*.6,g.y+.09)),2.)));a*=.86+.28*fbm(g.xy*7.);}
  if(m==2.){vec3 e=vec3(sign(g.x)*.265,.045,.625);vec2 u=(g-e).xy-GZ;float r=length(u);a=mix(vec3(.90,.86,.80),vec3(.30,.20,.13),smoothstep(.060,.053,r));a=mix(a,vec3(.04,.03,.03),smoothstep(.030,.024,r));a*=.72+.28*smoothstep(.09,.0,u.y+.02);}
  if(m==3.)a=vec3(.74,.72,.70);if(m==4.)a=vec3(.66,.33,.28);if(m==5.)a=vec3(.90,.89,.87)*(.80+.3*vn3(g*vec3(6.,6.,6.)));if(m==6.){a=TC*mix(.72,1.12,fbm(p.xy*4.));if(PAT>.5&&PAT<1.5)a=mix(a,vec3(.92,.88,.78),smoothstep(-.12,.12,sin(p.y*17.+sin(p.x*2.)*.6)));if(PAT>1.5&&PAT<2.5)a*=.72+.45*step(0.,sin(p.x*15.)*sin(p.y*15.));if(PAT>2.5)a=mix(a,vec3(.93,.90,.82),smoothstep(.34,.28,abs(p.x-.1)+.22*(p.y+1.6)));}if(m==7.)a=vec3(.34,.17,.09);if(m==8.)a=vec3(.55,.42,.20);if(m==9.)a=ACC>3.5?vec3(.62,.14,.13):(length(g-vec3(.80,.50,.42))<.085?vec3(.96,.74,.20):vec3(.95,.93,.90));
  float s=sh(p+n*.012),D=max(dot(n,SUN),0.),O=ao(p,n);float wrap=m==1.?.18*max(0.,dot(n,SUN)+.45):0.;vec3 R=normalize(vec3(.85,.25,-.35));
  c=a*(KEY*(D*s+wrap*O*.5)+vec3(.34,.42,.56)*O*(.6+.4*n.y)+vec3(.85,.62,.42)*pow(max(dot(n,R),0.),2.)*.55*O);
  if(m<=2.){vec3 H=normalize(SUN-rd);c+=pow(max(dot(n,H),0.),m==2.?160.:26.)*s*(m==2.?1.6:.16);}if(m==2.)c+=smoothstep(.022,.012,length((g-vec3(sign(g.x)*.265,.045,.625)).xy-GZ-vec2(-.028,.031)))*1.2;
  zz=m*.07+.03*t;}
 for(int i=0;i<6;i++){vec2 u=(q-FK[i].xy)/FK[i].z;float r=length(u);if(r>1.6)continue;r+=(vn(u*2.2+float(i)*9.)-.5)*.55;vec3 f=FK[i].w<.5?vec3(.62,.42,.20):FK[i].w<1.5?vec3(.72,.16,.12):FK[i].w<2.5?vec3(.16,.26,.44):FK[i].w<3.5?vec3(.26,.42,.18):vec3(.86,.70,.30);f*=.75+.5*vn(u*5.)+.35*u.y;c=mix(c*mix(1.,.6,smoothstep(1.5,.9,length(u-vec2(.25,-.25)))),f,smoothstep(1.,.86,r));}
 col+=c;z+=zz;}col*=.5;col=col/(1.+col*.30)*1.10;o=vec4(pow(clamp(col,0.,1.),vec3(.4545*1.45)),z*.5);}`;

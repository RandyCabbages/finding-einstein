/* A river valley at the end of the day, with a fair on the near bank. */
const VALLEY2=`float rx(float z){return 9.+sin(z*.021)*13.+z*.035+sin(z*.006+1.)*26.;}
vec3 nd(vec2 x){vec2 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));
 return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
float ter(vec2 p,int n){float a=0.,b=1.;vec2 d=vec2(0);for(int i=0;i<n;i++){vec3 q=nd(p);d+=q.yz;a+=b*q.x/(1.+dot(d,d));b*=.5;p=mat2(1.6,-1.2,1.2,1.6)*p;}return a;}
float base(vec2 p,int n){float u=abs(p.x-rx(p.y));float m=smoothstep(26.,330.,u)*smoothstep(20.,260.,p.y+u*.3)+smoothstep(560.,1100.,p.y)*1.1;
 float h=.35*sin(p.x*.13+sin(p.y*.09))+.9*smoothstep(9.,40.,u)+m*(ter(p*.0052+vec2(3.7,1.3),n)*215.-22.);
 return h-2.6*(1.-smoothstep(5.5,10.,u+vn(p*.3)*1.6));}
float wood(vec2 p){float u=abs(p.x-rx(p.y));return smoothstep(.40,.62,vn(p*.016+4.)*.7+vn(p*.05)*.3)*smoothstep(34.,70.,u)*(1.-smoothstep(150.,260.,u));}
/* firs and larches: tiers of drooping boughs with ragged ends, each standing upright on its own bit of slope */
float TID;
float trees(vec3 p){TID=0.;if(p.z<40.||p.z>900.)return 1e3;float C=p.z<260.?6.5:9.;if(wood(p.xz)<.004)return C*1.5;vec2 g=p.xz/C,i=floor(g),sg=step(.5,fract(g))*2.-1.;float d=C*.36;
 for(int a=0;a<4;a++){vec2 q=i+vec2(a&1,a>>1)*sg,k=h22(q),c=(q+.25+.5*k)*C;float b0=base(c,3);if(h21(q+3.)>wood(c)*1.1*smoothstep(125.,55.,b0))continue;float H=C*(1.15+k.x*1.15),r=C*(.27+.15*k.y);vec2 w=p.xz-c;float l=length(w),y=p.y-b0+.4;if(l>r*1.5){d=min(d,l-r*1.25);continue;}
  float an=atan(w.y,w.x),u=clamp(y/H,0.,1.),m=u*(5.+2.*k.y)+.16*sin(an*3.+k.x*20.),f=fract(m);f=f<.86?f/.86:(1.-f)/.14;float R=r*(1.-u)*(1.24-.50*f+.13*sin(an*9.+floor(m)*2.4+k.y*30.))+.05;float e=y>H?length(vec2(l,y-H)):y<.12*H?min(l-.09*r-.1,length(vec2(max(l-R,0.),.12*H-y))):l-R;if(e<d){d=e;TID=k.x+.01+step(y,.11*H);}}return d;}
float near(vec3 p,int n){float h=p.y-base(p.xz,n);float C=p.z<260.?6.5:9.;if(h>C*2.3+6.)return h-C*2.3-2.;float d=trees(p);if(h<d){d=h;TID=0.;}return d;}
float tents(vec3 p,out float id){id=0.;float d=1e3;if(p.z<14.||p.z>112.||p.y>18.)return 1e3;for(int i=0;i<9;i++){float f=float(i);vec2 c=vec2(0,24.+f*8.5);c.x=rx(c.y)+(i%2==0?-1.:1.)*(17.+h11(f)*13.);if(i==3)c=vec2(rx(30.)-31.,34.);float g=.9;vec3 q=p-vec3(c.x,g,c.y);float r=2.2+h11(f+4.)*1.7;float a=length(q.xz),wall=max(a-r,abs(q.y-1.1)-1.1);float n=atan(q.z,q.x);float roof=max(dot(vec2(a-r*1.18+.08*sin(n*12.),q.y-2.1),normalize(vec2(1.,.95+h11(f)*.3))),2.05-q.y);float pole=cap(q,vec3(0,2.,0),vec3(0,2.6+r*1.35,0),.06,.04);float fl=max(ell(q-vec3(.55,2.5+r*1.3,0),vec3(.55,.24,.03)),-q.x);float e=min(min(wall,roof),min(pole,fl));if(e<d){d=e;id=f+1.+(roof<wall?.25:0.)+(fl<min(wall,roof)?.5:0.);}}return d*.75;}
vec3 sky(vec3 d){float s=max(dot(d,SUN),0.);float y=max(d.y,0.);vec3 c=mix(vec3(1.,.80,.56),vec3(.45,.66,.84),smoothstep(0.,.42,y));c=mix(c,vec3(.25,.42,.68),smoothstep(.3,.9,y));c+=vec3(1.,.55,.22)*pow(s,6.)*.42+vec3(1.,.8,.5)*pow(s,90.)*.7;
 vec2 q=d.xz/(d.y+.16)*1.25;float n=fbm(q*1.1+fbm(q*2.3)*.9),n2=fbm((q+SUN.xz*.16)*1.1+fbm(q*2.3)*.9);float k=smoothstep(.46,.72,n)*smoothstep(.015,.14,d.y);vec3 cl=mix(vec3(.62,.55,.68),vec3(1.,.93,.80),clamp(.55+(n-n2)*4.5+s*.3,0.,1.));return mix(c,cl,k*.92);}
float shade(vec3 p){float r=1.,t=.6;for(int i=0;i<36;i++){vec3 q=p+SUN*t;float h=near(q,3);if(h<2.2)r=min(r,7.*h/t);if(r<.01||q.y>330.)break;t+=clamp(h*.55,.5,24.);}float a;float s=1.,tt=.12;if(p.z<108.)for(int i=0;i<26;i++){vec3 q=p+SUN*tt;float h=tents(q,a);s=min(s,9.*h/tt);if(s<.02)break;tt+=clamp(h,.08,.7);}return clamp(min(r,s),0.,1.);}
vec3 pal(float h){h*=8.;return h<1.?vec3(.72,.18,.13):h<2.?vec3(.16,.30,.52):h<3.?vec3(.86,.62,.22):h<4.?vec3(.90,.86,.76):h<5.?vec3(.24,.38,.27):h<6.?vec3(.48,.22,.34):h<7.?vec3(.30,.24,.22):vec3(.80,.42,.24);}
vec4 trace(vec3 ro,vec3 rd,float far,out vec3 alb,out vec3 n,out float kind){float t=.5,h=1.;kind=0.;alb=vec3(0);n=vec3(0,1,0);float id=0.;float td=1e3;
 for(int i=0;i<420;i++){vec3 p=ro+rd*t;h=near(p,5);td=1e3;if(p.z<112.&&p.y<16.)td=tents(p,id);float e=min(td,h*.42);if(e<.00035*t/max(1.,Z*.6)||t>far)break;t+=max(min(e,p.z<112.&&p.y<9.?1.1:1e3),p.z>115.?t*.0030/max(1.,Z*.6):0.);if(p.y>340.&&rd.y>0.){t=far+1.;break;}}
 if(t>far)return vec4(ro+rd*far,-1.);vec3 p=ro+rd*t;
 if(td<h*.42+.002){float a;vec2 e=vec2(.02,0);n=normalize(vec3(tents(p+e.xyy,a)-td,tents(p+e.yxy,a)-td,tents(p+e.yyx,a)-td));kind=3.;float f=floor(id)-1.;vec2 c=vec2(0,24.+f*8.5);c.x=rx(c.y)+(int(f)%2==0?-1.:1.)*(17.+h11(f)*13.);if(f==3.)c=vec2(rx(30.)-31.,34.);float an=atan(p.z-c.y,p.x-c.x);alb=mix(pal(h11(f+2.)),vec3(.95,.90,.80),step(0.,sin(an*12.)));if(fract(id)>.4)alb=pal(h11(f+6.));return vec4(p,t);}
 kind=1.;float e=max(.02,t*.0016);float tid=0.;n=vec3(0);for(int j=int(min(0.,Z));j<5;j++){vec3 v=j==0?vec3(0):j==1?vec3(1,-1,-1):j==2?vec3(-1,-1,1):j==3?vec3(-1,1,-1):vec3(1);float q=near(p+v*e*1.5,5);if(j==0){tid=TID;if(tid<=0.)break;}n+=v*q;}if(tid>0.)n=normalize(n);else n=normalize(vec3(base(p.xz-vec2(e,0),8)-base(p.xz+vec2(e,0),8),2.*e,base(p.xz-vec2(0,e),8)-base(p.xz+vec2(0,e),8)));
 float v=fbm(p.xz*.35),v2=fbm(p.xz*.05);
 vec3 grass=mix(vec3(.34,.42,.15),vec3(.74,.66,.26),v2*1.2);grass=mix(grass,vec3(.72,.58,.36),smoothstep(.5,.7,fbm(p.xz*.11+8.)));grass*=.75+.5*v;
 vec3 rock=mix(vec3(.50,.41,.37),vec3(.74,.61,.49),fbm(vec2(p.y*.12,p.x*.01)));
 alb=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(90.,170.,p.y)));alb=mix(alb,vec3(.95,.95,.98),smoothstep(150.,205.,p.y+v2*70.)*smoothstep(.42,.68,n.y));
 float u=abs(p.x-rx(p.z));alb=mix(alb,vec3(.74,.62,.45),1.-smoothstep(8.,11.5,u+v*3.));
 if(tid>0.){if(tid>1.01){alb=vec3(.30,.21,.15);kind=1.25;}else{alb=mix(vec3(.11,.26,.16),vec3(.36,.44,.16),tid);if(tid>.88)alb=vec3(.66,.42,.13);alb*=.80+.45*vn3(p*2.2);n=normalize(n+vec3(0,.30,0));kind=1.3+tid*.4;}}return vec4(p,t);}
vec3 fog(vec3 c,vec3 rd,vec3 p,float t){float s=max(dot(rd,SUN),0.);float f=1.-exp(-t*.00105);f=max(f,(1.-exp(-t*.0035))*exp(-max(p.y,0.)*.028)*.8);return mix(c,mix(vec3(.62,.70,.82),vec3(1.05,.79,.53),.25+.75*pow(s,2.5)),clamp(f,0.,1.));}
vec3 lit(vec3 p,vec3 n,vec3 a,float kind,float s){float d=max(dot(n,SUN),0.);float back=kind>1.2&&kind<1.8?.35*max(dot(-n,SUN),0.):0.;return a*(vec3(2.05,1.56,1.0)*(d+back)*s+vec3(.40,.50,.68)*(.62+.38*n.y)+vec3(.30,.20,.12)*max(0.,-n.y*.5+.5)*.6);}

void scene(vec3 ro,vec3 rd,out vec3 col,out float t,out float line,out float walk,out float light){walk=0.;light=1.;vec3 a,n;float kind;vec4 h=trace(ro,rd,2400.,a,n,kind);float W=-1.05,tw=(W-ro.y)/rd.y;t=h.w<0.?2400.:h.w;
 if(rd.y<0.&&tw<(h.w<0.?1e5:h.w)){vec3 p=ro+rd*tw;float w=1./(1.+tw*.03);vec3 wn=normalize(vec3((fbm(p.xz*vec2(.5,1.7))-.5)*.16*w,1.,(fbm(p.xz*vec2(.5,1.7)+9.)-.5)*.26*w));vec3 r2=reflect(rd,wn);r2.y=abs(r2.y);vec3 rf=sky(r2);{float u=.5,hh;vec3 m;for(int i=0;i<60;i++){m=p+r2*u;hh=m.y-base(m.xz,3)-8.*wood(m.xz);if(hh<.01*u||u>900.)break;u+=max(hh*.5,.05);}if(u<900.)rf=fog(mix(vec3(.30,.30,.17),vec3(.62,.50,.38),smoothstep(20.,120.,m.y))*(.7+.5*vn(m.xy*.4)),r2,m,u);}float fr=.25+.75*pow(1.-max(dot(-rd,wn),0.),4.);col=mix(vec3(.10,.24,.27),rf,fr);col=fog(col,rd,p,tw);line=.30;t=tw;}
 else if(h.w<0.){col=sky(rd);line=.255;}
 else{float s=shade(h.xyz+n*.05);col=fog(lit(h.xyz,n,a,kind,s),rd,h.xyz,h.w);line=.05+.2*log(h.w)/7.;if(kind>2.5)line+=.12;else if(kind<1.2&&n.y>.86&&abs(h.x-rx(h.z))>10.6){walk=1.;light=s;}}}`;

/* A river valley at the end of the day, with a fair on the near bank. */
const VALLEY2=`float rx(float z){return 9.+sin(z*.021)*13.+z*.035+sin(z*.006+1.)*26.;}
vec3 nd(vec2 x){vec2 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));
 return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
float ter(vec2 p,int n){float a=0.,b=1.;vec2 d=vec2(0);for(int i=0;i<n;i++){vec3 q=nd(p);d+=q.yz;a+=b*q.x/(1.+dot(d,d));b*=.5;p=mat2(1.6,-1.2,1.2,1.6)*p;}return a;}
float base(vec2 p,int n){float u=abs(p.x-rx(p.y));float m=smoothstep(26.,330.,u)*smoothstep(20.,260.,p.y+u*.3)+smoothstep(560.,1100.,p.y)*1.1;
 float h=.35*sin(p.x*.13+sin(p.y*.09))+.9*smoothstep(9.,40.,u)+m*(ter(p*.0052+vec2(3.7,1.3),n)*215.-22.);
 return h-2.6*(1.-smoothstep(5.5,10.,u+vn(p*.3)*1.6));}
float wood(vec2 p){float u=abs(p.x-rx(p.y));return smoothstep(.40,.62,vn(p*.016+4.)*.7+vn(p*.05)*.3)*smoothstep(34.,70.,u)*(1.-smoothstep(150.,260.,u));}
float tree(vec2 p,out float id){id=0.;if(p.y<42.||p.y>900.)return 0.;float C=p.y<260.?6.5:9.;vec2 i=floor(p/C);float h=0.;vec2 sg=step(.5,fract(p/C))*2.-1.;float wd=wood(p);if(wd<.02)return 0.;for(int a=0;a<2;a++)for(int b=0;b<2;b++){vec2 q=i+vec2(a,b)*sg,k=h22(q),c=(q+.25+.5*k)*C;if(h21(q+3.)>wd*1.1)continue;float H=C*(1.1+k.x*1.1),r=C*(.34+.16*k.y),t=H*max(0.,1.-length(p-c)/r);if(t>h){h=t;id=k.x+.01;}}return h;}
float map(vec2 p,int n){float id;return base(p,n)+tree(p,id);}
float near(vec3 p,int n){float h=base(p.xz,n);float id;return p.y-h>24.?p.y-h-19.:p.y-h-tree(p.xz,id);}
float tents(vec3 p,out float id){id=0.;float d=1e3;if(p.z<14.||p.z>112.||p.y>18.)return 1e3;for(int i=0;i<9;i++){float f=float(i);vec2 c=vec2(0,24.+f*8.5);c.x=rx(c.y)+(i%2==0?-1.:1.)*(17.+h11(f)*13.);if(i==3)c=vec2(rx(30.)-31.,34.);float g=.9;vec3 q=p-vec3(c.x,g,c.y);float r=2.2+h11(f+4.)*1.7;float a=length(q.xz),wall=max(a-r,abs(q.y-1.1)-1.1);float n=atan(q.z,q.x);float roof=max(dot(vec2(a-r*1.18+.08*sin(n*12.),q.y-2.1),normalize(vec2(1.,.95+h11(f)*.3))),2.05-q.y);float pole=cap(q,vec3(0,2.,0),vec3(0,2.6+r*1.35,0),.06,.04);float fl=max(ell(q-vec3(.55,2.5+r*1.3,0),vec3(.55,.24,.03)),-q.x);float e=min(min(wall,roof),min(pole,fl));if(e<d){d=e;id=f+1.+(roof<wall?.25:0.)+(fl<min(wall,roof)?.5:0.);}}return d*.75;}
vec3 sky(vec3 d){float s=max(dot(d,SUN),0.);float y=max(d.y,0.);vec3 c=mix(vec3(1.,.80,.56),vec3(.45,.66,.84),smoothstep(0.,.42,y));c=mix(c,vec3(.25,.42,.68),smoothstep(.3,.9,y));c+=vec3(1.,.55,.22)*pow(s,6.)*.42+vec3(1.,.8,.5)*pow(s,90.)*.7;
 vec2 q=d.xz/(d.y+.16)*1.25;float n=fbm(q*1.1+fbm(q*2.3)*.9),n2=fbm((q+SUN.xz*.16)*1.1+fbm(q*2.3)*.9);float k=smoothstep(.46,.72,n)*smoothstep(.015,.14,d.y);vec3 cl=mix(vec3(.62,.55,.68),vec3(1.,.93,.80),clamp(.55+(n-n2)*4.5+s*.3,0.,1.));return mix(c,cl,k*.92);}
float shade(vec3 p){float r=1.,t=.6;for(int i=0;i<36;i++){vec3 q=p+SUN*t;float h=near(q,3);r=min(r,10.*h/t);if(r<.01||q.y>330.)break;t+=clamp(h*.55,.5,24.);}float a;float s=1.,tt=.12;if(p.z<108.)for(int i=0;i<26;i++){vec3 q=p+SUN*tt;float h=tents(q,a);s=min(s,9.*h/tt);if(s<.02)break;tt+=clamp(h,.08,.7);}return clamp(min(r,s),0.,1.);}
vec3 pal(float h){h*=8.;return h<1.?vec3(.72,.18,.13):h<2.?vec3(.16,.30,.52):h<3.?vec3(.86,.62,.22):h<4.?vec3(.90,.86,.76):h<5.?vec3(.24,.38,.27):h<6.?vec3(.48,.22,.34):h<7.?vec3(.30,.24,.22):vec3(.80,.42,.24);}
vec4 trace(vec3 ro,vec3 rd,float far,out vec3 alb,out vec3 n,out float kind){float t=.5,h=1.;kind=0.;alb=vec3(0);n=vec3(0,1,0);float id=0.;float td=1e3;
 for(int i=0;i<300;i++){vec3 p=ro+rd*t;h=near(p,5);td=1e3;if(p.z<112.&&p.y<16.)td=tents(p,id);float e=min(td,h*.42);if(e<.0011*t/max(1.,Z*.6)||t>far)break;t+=min(e,p.z<112.&&p.y<9.?1.1:1e3);if(p.y>340.&&rd.y>0.){t=far+1.;break;}}
 if(t>far)return vec4(ro+rd*far,-1.);vec3 p=ro+rd*t;
 if(td<h*.42+.002){float a;vec2 e=vec2(.02,0);n=normalize(vec3(tents(p+e.xyy,a)-td,tents(p+e.yxy,a)-td,tents(p+e.yyx,a)-td));kind=3.;float f=floor(id)-1.;vec2 c=vec2(0,24.+f*8.5);c.x=rx(c.y)+(int(f)%2==0?-1.:1.)*(17.+h11(f)*13.);if(f==3.)c=vec2(rx(30.)-31.,34.);float an=atan(p.z-c.y,p.x-c.x);alb=mix(pal(h11(f+2.)),vec3(.95,.90,.80),step(0.,sin(an*12.)));if(fract(id)>.4)alb=pal(h11(f+6.));return vec4(p,t);}
 kind=1.;float e=max(.02,t*.0016);n=normalize(vec3(map(p.xz-vec2(e,0),8)-map(p.xz+vec2(e,0),8),2.*e,map(p.xz-vec2(0,e),8)-map(p.xz+vec2(0,e),8)));
 float tid,tr=tree(p.xz,tid),v=fbm(p.xz*.35),v2=fbm(p.xz*.05);
 vec3 grass=mix(vec3(.34,.42,.15),vec3(.74,.66,.26),v2*1.2);grass=mix(grass,vec3(.72,.58,.36),smoothstep(.5,.7,fbm(p.xz*.11+8.)));grass*=.75+.5*v;
 vec3 rock=mix(vec3(.50,.41,.37),vec3(.74,.61,.49),fbm(vec2(p.y*.12,p.x*.01)));
 alb=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(90.,170.,p.y)));alb=mix(alb,vec3(.95,.95,.98),smoothstep(150.,205.,p.y+v2*70.)*smoothstep(.42,.68,n.y));
 float u=abs(p.x-rx(p.z));alb=mix(alb,vec3(.74,.62,.45),1.-smoothstep(8.,11.5,u+v*3.));
 if(tr>.05){alb=mix(vec3(.09,.19,.13),vec3(.27,.34,.13),tid);if(tid>.86)alb=vec3(.62,.38,.12);n=normalize(n+vec3(0,.7,0));kind=1.3+tid*.4;}return vec4(p,t);}
vec3 fog(vec3 c,vec3 rd,vec3 p,float t){float s=max(dot(rd,SUN),0.);float f=1.-exp(-t*.00105);f=max(f,(1.-exp(-t*.0035))*exp(-max(p.y,0.)*.028)*.8);return mix(c,mix(vec3(.62,.70,.82),vec3(1.05,.79,.53),.25+.75*pow(s,2.5)),clamp(f,0.,1.));}
vec3 lit(vec3 p,vec3 n,vec3 a,float kind,float s){float d=max(dot(n,SUN),0.);float back=kind>1.2&&kind<1.8?.35*max(dot(-n,SUN),0.):0.;return a*(vec3(2.05,1.56,1.0)*(d+back)*s+vec3(.40,.50,.68)*(.62+.38*n.y)+vec3(.30,.20,.12)*max(0.,-n.y*.5+.5)*.6);}

void scene(vec3 ro,vec3 rd,out vec3 col,out float t,out float line,out float walk,out float light){walk=0.;light=1.;vec3 a,n;float kind;vec4 h=trace(ro,rd,2400.,a,n,kind);float W=-1.05,tw=(W-ro.y)/rd.y;t=h.w<0.?2400.:h.w;
 if(rd.y<0.&&tw<(h.w<0.?1e5:h.w)){vec3 p=ro+rd*tw;float w=1./(1.+tw*.03);vec3 wn=normalize(vec3((fbm(p.xz*vec2(.5,1.7))-.5)*.16*w,1.,(fbm(p.xz*vec2(.5,1.7)+9.)-.5)*.26*w));vec3 r2=reflect(rd,wn);r2.y=abs(r2.y);vec3 rf=sky(r2);{float u=.5,hh;vec3 m;for(int i=0;i<60;i++){m=p+r2*u;hh=near(m,3);if(hh<.01*u||u>900.)break;u+=max(hh*.5,.05);}if(u<900.)rf=fog(mix(vec3(.30,.30,.17),vec3(.62,.50,.38),smoothstep(20.,120.,m.y))*(.7+.5*vn(m.xy*.4)),r2,m,u);}float fr=.25+.75*pow(1.-max(dot(-rd,wn),0.),4.);col=mix(vec3(.10,.24,.27),rf,fr);col=fog(col,rd,p,tw);line=.30;t=tw;}
 else if(h.w<0.){col=sky(rd);line=.255;}
 else{float s=shade(h.xyz+n*.05);col=fog(lit(h.xyz,n,a,kind,s),rd,h.xyz,h.w);line=.05+.2*log(h.w)/7.;if(kind>2.5)line+=.12;else if(kind<1.2&&n.y>.86&&abs(h.x-rx(h.z))>10.6){walk=1.;light=s;}}}`;

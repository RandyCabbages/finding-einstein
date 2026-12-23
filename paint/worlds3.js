/* 9. a railway station the size of a town */
PLACES.push(world({key:'station',name:'The Station',eye:[-3,9.5,-14],dir:[.12,-.20,1],fl:1.0,sun:[-.52,.66,.30],sunC:[2.7,2.2,1.5],skyC:[.60,.66,.74],gndC:[.28,.24,.20],fogC:[.92,.88,.76],fogD:.0050,far:80,shC:[.56,.56,.64],
 pal:['#3b4a5e','#8f3a34','#d8c7a2','#5d6f56','#2b2b33','#c08a3e','#74536e','#a8b4b8','#b5633c'],crowd:290,troupe:['race'],hero:[12,38],props:[13,13,13,1,3,4,10,15,17,20,22,23,25,26,30,6],propMax:4,hats:[1,2,3,8,10,11,17,19,21,4,23],hatty:.46,ein:{top:[.18,.24,.20]},rig:{far:190,shd:46,sn:52},
 map:`float loco(vec3 p,float k){float b=cy(vec3(p.x,p.z-1.,p.y-2.3),1.05,3.6);b=min(b,bx(p-vec3(0,1.15,1.6),vec3(1.25,.22,5.2)));b=min(b,bx(p-vec3(0,2.5,5.6),vec3(1.35,1.5,1.3)));b=min(b,bx(p-vec3(0,4.1,5.7),vec3(1.55,.10,1.6)));b=min(b,cy(p-vec3(0,3.9,-1.6),.30+.12*smoothstep(3.9,4.8,p.y),.85));b=min(b,ell(p-vec3(0,3.4,.6),vec3(.5,.6,.5)));b=min(b,ell(p-vec3(0,3.3,2.6),vec3(.42,.5,.42)));return b;}
float map(vec3 p){M=1.;float tr=p.x;float k=clamp(floor((p.x+3.)/14.+.5),-1.,2.);vec3 r=p;r.x-=k*14.-3.+7.;/* a trench between platforms */
 float pl=max(p.y,-(max(abs(r.x)-2.0,-p.z+6.)));float d=min(max(p.y,-max(abs(r.x)-2.0,6.-p.z)),p.y+1.1);U(d,p.y+1.1,2.);
 if(p.z>3.){vec3 q=r-vec3(0,-1.1,16.+7.*h11(k+4.));U(d,loco(q,k)*.9,3.);vec3 w=q;w.z-=2.2;float a=mod(w.z,2.1)-1.05;U(d,max(length(vec2(p.y+1.1-.75,a))-.75,max(abs(abs(r.x)-1.15)-.12,abs(w.z+.6)-4.2)),4.);U(d,length(vec3(q.x,q.y-2.3,q.z+2.75))-.36,5.);
  vec3 c=q-vec3(0,2.55,13.8);rp(c.z,11.4,0.,8.);U(d,bx(c,vec3(1.42,1.45,5.3))-.12,6.+.1*(k+1.));}
 /* iron and glass */
 vec3 v=p-vec3(4.,8.,0);float kk=clamp(floor(v.x/28.+.5),-1.,1.);float Z0=p.z-6.;v.x-=kk*28.;float R=length(vec2(v.x,max(v.y,0.)*1.05));float zz=mod(p.z+4.,8.)-4.;float rib=max(abs(R-14.)-.28,abs(zz)-.18);rib=max(max(rib,-v.y),-Z0);U(d,rib*.8,7.);float an=atan(v.y,v.x);if(v.y>0.){float ap=mod(an+.1963,.3927)-.1963;U(d,length(vec2(R-14.,ap*14.))-.12,7.);}
 vec3 c=vec3(abs(v.x)-14.,p.y,zz);U(d,max(min(cy(c-vec3(0,4.,0),.20+.10*smoothstep(1.2,.0,c.y),4.4),max(abs(length(c.xy-vec2(-2.4,6.))-2.4)-.07,max(abs(c.z)-.07,max(-c.y+6.,c.x+.0)))),-Z0),7.);
 /* benches, trolleys, trunks, a kiosk */
 vec2 g=floor(p.xz/5.);float h=h21(g+6.);vec3 t=p;t.xz-=(g+.5+(h22(g)-.5)*.3)*5.;if(abs(r.x)>3.6&&h<.34){float e;if(h<.12)e=min(bx(t-vec3(0,.45,0),vec3(.9,.05,.28)),min(bx(t-vec3(0,.75,.26),vec3(.9,.28,.04)),bx(vec3(abs(t.x)-.75,t.y-.22,t.z),vec3(.05,.22,.25))));else if(h<.25){e=bx(t-vec3(0,.35,0),vec3(.62,.35,.38));e=min(e,bx(t-vec3(.1,.92,0),vec3(.42,.20,.30)));e=min(e,bx(t-vec3(-.1,1.26,.03),vec3(.27,.13,.2)));}else{e=min(bx(t-vec3(0,.42,0),vec3(1.1,.06,.6)),length(vec2(length(vec2(abs(t.x)-.7,t.y-.22))-.18,abs(t.z)-.5))-.05);e=min(e,smin(ell(t-vec3(-.3,.8,0),vec3(.5,.35,.45)),ell(t-vec3(.5,.75,.1),vec3(.45,.3,.4)),.2));}U(d,e,8.+.1*floor(h*20.));}else U(d,1.2,1.);
 U(d,(p.z>86.?bx(p-vec3(0,0,96.),vec3(60.,24.,3.)):86.-p.z+5.),9.);U(d,46.-abs(p.x-4.),9.);
 /* steam */
 return d;}
vec3 sky(vec3 d){return mix(vec3(1.02,.96,.82),vec3(.62,.80,.92),smoothstep(.05,.7,d.y))*(.9+.2*fbm(d.xz/(abs(d.y)+.2)*2.));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float k=clamp(floor((p.x+3.)/14.+.5),-1.,2.);float rx=p.x-k*14.+3.-7.;
 if(m<1.5){vec2 u=floor(p.xz*1.1);a=mix(vec3(.62,.58,.52),vec3(.76,.70,.60),h21(u)*.6+.4*vn(p.xz));if(p.z>5.&&abs(abs(rx)-2.6)<.14)a=vec3(.92,.88,.72);if(n.y>.8)walk=1.;else a=vec3(.40,.30,.26);wet=.10*smoothstep(.45,.6,fbm(p.xz*.3))*step(.8,n.y);}
 else if(m<2.5){a=vec3(.36,.31,.28)*(.8+.4*vn(p.xz*4.));a=mix(a,vec3(.62,.60,.60),step(abs(abs(rx)-.95),.07));}
 else if(m<3.5){a=k<-.5?vec3(.16,.34,.24):k<.5?vec3(.52,.14,.12):k<1.5?vec3(.14,.24,.42):vec3(.18,.18,.20);if(p.y>4.2)a*=.5;a=mix(a,vec3(.85,.66,.28),step(abs(fract(p.z*.42)-.5),.03)*step(p.y,3.6));}
 else if(m<4.5)a=vec3(.55,.16,.12);else if(m<5.5)em=vec3(1.9,1.6,.9);
 else if(m<6.8){a=mod(k,2.)<.5?vec3(.60,.20,.16):vec3(.20,.36,.30);if(p.y>.7)a=vec3(.90,.84,.68);vec2 w=vec2(mod(p.z,1.75)-.875,p.y-1.75);float g=max(abs(w.x)-.58,abs(w.y)-.55);if(g<0.){a=vec3(.12,.12,.16);em=vec3(1.1,.80,.42)*step(.4,h21(vec2(floor(p.z/1.75),k)));}if(n.y>.6)a=vec3(.55,.52,.50);}
 else if(m<7.5)a=vec3(.30,.40,.38);else if(m<8.9){float q=fract(m*3.7);a=q<.35?vec3(.44,.26,.15):q<.7?vec3(.32,.40,.34):vec3(.66,.50,.30);a*=.8+.3*step(.12,abs(fract(p.y*2.4)-.5));}
 else{a=mix(vec3(.66,.38,.28),vec3(.78,.52,.38),h21(floor(vec2(p.x+p.z,p.y*2.)*1.4)));vec2 w=vec2(mod(p.x+p.z,7.)-3.5,p.y-7.);if(length(vec2(w.x,max(w.y,0.)))<2.2&&w.y>-5.)a=vec3(.25,.24,.28);}}`,
 post:`void post(inout vec3 c,vec3 d,float t){float s=vn(vec2((d.x+d.y*.62)*8.,3.))*vn(vec2((d.x+d.y*.62)*19.,1.));c+=vec3(.75,.60,.36)*smoothstep(.22,.6,s)*smoothstep(.5,-.1,d.y)*smoothstep(-.6,-.1,d.y)*.42;vec2 q=d.xy*vec2(5.,6.);float st=fbm(q+vec2(0,2.)+fbm(q*1.7));c=mix(c,vec3(.98,.95,.90),smoothstep(.50,.76,st)*smoothstep(-.20,.05,d.y)*smoothstep(.42,.12,d.y)*.8*smoothstep(12.,34.,t));}`}));
/* 10. a wood where the mushrooms won */
PLACES.push(world({key:'spore',name:'The Tall Mushrooms',eye:[1,7.4,-13],dir:[.0,-.09,1],fl:1.0,sun:[-.62,.62,-.44],sunC:[2.25,1.85,1.10],skyC:[.34,.48,.52],gndC:[.24,.24,.14],fogC:[.66,.82,.66],fogD:.0070,far:72,shC:[.55,.62,.56],
 pal:['#e6dfc3','#b5492f','#3f6a4b','#d9a441','#6a4c7d','#274a55','#c97b8f','#8c9a4a','#5a3b2c'],crowd:260,troupe:['duel2'],hero:[12,34],props:[1,2,5,8,10,12,14,16,18,19,21,25,27,30,7],hats:[7,7,18,1,6,10,20,24,19,16,5,8],hatty:.44,ein:{top:[.46,.50,.22]},rig:{far:150,shd:34},
 map:`float gy(vec2 p){return 1.7*(fbm(p*.055)-.5)+.25*sin(p.x*.4+p.y*.2)-1.3*smoothstep(3.2,.8,abs(p.x-7.-3.5*sin(p.y*.11)));}
float shroom(vec3 q,float h,float R,float f){float l=.08*sin(q.y*.5+f*9.);q.x+=l*q.y*.5;float s=cap(q,vec3(0,-1.,0),vec3(0,h,0),R*.30,R*.17)-.05*vn3(q*vec3(3.,.4,3.));vec3 c=q-vec3(0,h,0);float e=f<.34?.62:f<.67?.36:.95;float cap_=max(ell(c,vec3(R,R*e,R)),-(c.y+R*.10-.12*R*cos(length(c.xz)/R*3.)));if(cap_<s){s=smin(cap_,s,.2);M=2.+f;}else M=4.+f;return s;}
float map(vec3 p){float g=gy(p.xz);float d=(p.y-g)*.8;float mm=1.;vec2 C=vec2(10.),c=floor(p.xz/C),sg=step(.5,fract(p.xz/C))*2.-1.;
 for(int i=0;i<4;i++){vec2 k=c+vec2(i&1,i>>1)*sg;vec2 h=h22(k+8.);vec2 o=(k+.5+(h-.5)*.45)*C;if(length(o-vec2(1.,5.))<9.5||abs(o.x-7.-3.5*sin(o.y*.11))<2.6)continue;float f=h21(k+21.);float H=5.+9.*h.y*h.y+3.*step(20.,abs(o.x)),R=2.6+2.6*h.x;vec3 q=p-vec3(o.x,gy(o),o.y);float b=length(q.xz)-R-.6;if(b>1.5){d=min(d,b*.8);continue;}float e=shroom(q,H,R,f)*.72;if(e<d){d=e;mm=M;}
  if(f>.45){vec3 w=q-vec3(-.1,1.15,-R*.27);float dr=max(ell(w,vec3(.62,1.15,.34)),-w.z-.4);if(dr*.8<d){d=dr*.8;mm=6.;}}}
 vec2 c2=floor(p.xz/3.1);vec2 h=h22(c2+44.);vec2 o=(c2+.5+(h-.5)*.5)*3.1;float f=h21(c2+3.);if(f<.30){vec3 q=p-vec3(o.x,gy(o),o.y);float e=1e3;for(int i=0;i<3;i++){float fi=float(i);vec3 r=q-vec3(.35*cos(fi*2.1+h.x*6.),0,.35*sin(fi*2.1+h.x*6.));e=min(e,shroom(r,.35+.35*h11(fi+h.y),.20+.12*h11(fi+3.),fract(f*9.)));}if(e*.7<d){d=e*.7;mm=M;}}else d=min(d,1.0);
 /* snails big enough to be a nuisance */
 for(int i=0;i<2;i++){vec3 q=p-(i==0?vec3(-9.5,0,15.):vec3(12.5,0,25.));q.y-=gy(p.xz-q.xz);q.xz*=rot(i==0?-.5:2.2);if(length(q)>6.){d=min(d,length(q)-4.6);continue;}float b=smin(ell(q-vec3(.3,.32,0),vec3(2.5,.42,.62)),cap(q,vec3(1.9,.4,0),vec3(2.7,1.35,0),.42,.34),.4);vec3 s=vec3(q.x,q.y,abs(q.z));b=min(b,cap(s,vec3(2.7,1.5,.12),vec3(3.15,2.35,.38),.07,.05));b=min(b,length(s-vec3(3.15,2.4,.38))-.12);if(b*.8<d){d=b*.8;mm=7.;}vec3 v=q-vec3(-.4,1.75,0);float r=length(v.xy),a=atan(v.y,v.x);float sh=length(vec2(max(r-1.05,0.),v.z*1.15))-.72+.10*smoothstep(.10,.0,abs(fract(r*1.5-a/6.283)-.5));if(sh*.7<d){d=sh*.7;mm=8.;}}
 M=mm;U(d,p.y+.62,9.);return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.80,.92,.70),vec3(.36,.66,.62),smoothstep(-.02,.4,d.y));return mix(c,vec3(.98,.98,.80),.5*fbm(d.xy*vec2(4.,7.)));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.7);
 if(m<1.5){a=mix(vec3(.24,.38,.15),vec3(.52,.58,.24),v);a=mix(a,vec3(.60,.46,.30),smoothstep(.52,.62,fbm(p.xz*.13+3.)));a*=.8+.35*vn(p.xz*5.);float bk=abs(p.x-7.-3.5*sin(p.z*.11));walk=step(2.4,bk);}
 else if(m<4.){float f=m-2.;vec3 b=f<.2?vec3(.80,.20,.14):f<.34?vec3(.88,.50,.18):f<.5?vec3(.52,.32,.52):f<.67?vec3(.62,.44,.28):f<.84?vec3(.26,.50,.52):vec3(.90,.76,.46);if(n.y>-.05){vec2 u=p.xz*1.1;vec2 i=floor(u);float s=length(fract(u)-.5-(h22(i)-.5)*.4);a=mix(b,vec3(.96,.92,.80),smoothstep(.27,.23,s)*step(h21(i+5.),.75)*(f<.34||f>.67?1.:0.));}else a=vec3(.92,.84,.66)*(.75+.25*sin(atan(n.z,n.x)*30.));}
 else if(m<5.5)a=mix(vec3(.86,.80,.64),vec3(.70,.60,.44),vn3(p*vec3(3.,.5,3.)));
 else if(m<6.5){a=vec3(.46,.24,.14)*(.8+.3*step(.2,abs(fract(p.x*3.)-.5)));}
 else if(m<7.5)a=vec3(.72,.62,.44)*(.85+.3*vn3(p*3.));else if(m<8.5)a=mix(vec3(.62,.32,.20),vec3(.92,.76,.48),vn3(p*1.6));else{a=vec3(.16,.30,.24);wet=.55;n=normalize(vec3(vn(p.xz*3.)-.5,9.,vn(p.xz*3.+4.)-.5));}}`,
 post:`void post(inout vec3 c,vec3 d,float t){float s=vn(vec2((d.x-d.y*.5)*11.,1.))*vn(vec2((d.x-d.y*.5)*27.,4.));c+=vec3(.55,.62,.30)*smoothstep(.25,.6,s)*smoothstep(-.35,.4,d.y)*.38;vec2 q=d.xy*34.;vec2 i=floor(q);c+=vec3(.9,.85,.4)*step(.93,h21(i))*smoothstep(.12,.03,length(fract(q)-.5-(h22(i)-.5)*.6));}`}));
/* 11. islands that have come loose */
PLACES.push(world({key:'loose',name:'The Loose Islands',eye:[-2,21,-22],dir:[.05,-.24,1],fl:1.05,sun:[-.46,.70,-.52],sunC:[2.15,1.95,1.62],skyC:[.52,.66,.86],gndC:[.34,.38,.42],fogC:[.72,.85,.96],fogD:.0048,far:105,shC:[.56,.58,.72],
 pal:['#f7f0dd','#e2574c','#f2b632','#2a7f9e','#7fb069','#b86aa5','#f58f5c','#33446b','#9ad1d4'],crowd:290,troupe:['leap2'],hero:[18,54],props:[1,3,4,5,7,7,7,9,11,12,14,15,16,20,23,24,25,26,28],propMax:3,hats:[1,3,5,6,8,10,11,12,16,20,21,22,23],hatty:.40,ein:{top:[.55,.70,.82]},rig:{far:420,shd:44},
 map:`const float C=17.;float it(vec2 k){return 2.+7.*(h21(k+9.)-.3)+.12*length(k)*step(4.,length(k))*4.;}
float map(vec3 p){M=1.;float d=1e3;vec2 c=floor(p.xz/C),sg=step(.5,fract(p.xz/C))*2.-1.;for(int i=0;i<4;i++){vec2 k=c+vec2(i&1,i>>1)*sg;vec2 h=h22(k+15.);float hh=h21(k+77.);if(k.y<-1.)continue;float y=it(k),R=5.6+2.4*h.x;vec3 q=p-vec3((k.x+.5)*C+(h.x-.5)*2.4,y,(k.y+.5)*C+(h.y-.5)*2.4);float a=atan(q.z,q.x);float r=length(q.xz)*(1.+.07*sin(a*3.+h.x*9.)+.04*sin(a*7.+h.y*7.));float dp=6.+6.*h.y;float rr=R*pow(clamp(1.+q.y/dp,0.,1.),.62);float e=max(max(r-rr,q.y-.25*sin(q.x*.4+h.x*7.)*sin(q.z*.35)),-q.y-dp);e+=(vn3(p*.8)-.4)*.9*smoothstep(-.3,-1.6,q.y);U(d,e*.55,1.);
  if(hh<.30){vec3 t=q-vec3(R*.42,0,R*.40);t.xz*=rot(h.x*3.);float w=bx(t-vec3(0,1.6,0),vec3(1.7,1.6,1.5));U(d,w,2.);U(d,max(dot(vec2(abs(t.x),t.y-3.1),vec2(.64,.77))-1.35,max(abs(t.z)-1.8,2.9-t.y)),3.);U(d,bx(t-vec3(1.,4.6,.6),vec3(.25,.8,.25)),2.);}
  else if(hh<.72){vec3 t=q-vec3(-R*.40,0,R*.42);U(d,cap(t,vec3(0,-.3,0),vec3(.2,3.2,0),.34,.20),4.);float f=ell(t-vec3(.2,4.6,0),vec3(2.1,1.7,2.));f=smin(f,ell(t-vec3(1.4,3.9,.5),vec3(1.3,1.,1.2)),.4);U(d,(f-.5*vn3(p*1.7)+.2)*.7,5.+.3*floor(h.x*3.));}
  else if(hh<.86){vec3 t=q-vec3(0,0,R*.35);U(d,cn(t,1.35,.95,5.4),2.);U(d,cn(t-vec3(0,5.4,0),1.3,.05,1.5),3.);vec3 s=t-vec3(0,4.8,-1.35);s.xy*=rot(h.x*3.);float bl=1e3;for(int j=0;j<2;j++){bl=min(bl,bx(s,vec3(3.4,.05,.05)));bl=min(bl,bx(vec3(abs(s.x)-2.,s.y-.28,s.z),vec3(1.3,.26,.03)));s.xy=vec2(s.y,-s.x);}U(d,bl,6.);}
  float y2=it(k+vec2(1,0));vec2 h2=h22(k+vec2(16.,15.));vec3 A=vec3(R*.80,.0,0),B=vec3(C+(h2.x-h.x)*2.4-(5.6+2.4*h2.x)*.80,y2-y,(h2.y-h.y)*2.4);float x=clamp((q.x-A.x)/(B.x-A.x),0.,1.);float sag=-1.1*x*(1.-x)*4.*.55;vec3 b=vec3(q.x-mix(A.x,B.x,x),q.y-mix(A.y,B.y,x)-sag,q.z-mix(A.z,B.z,x));float br=length(vec3(b.x,max(abs(b.y)-.05,0.),max(abs(b.z)-.60,0.)))-.02;br=min(br,length(vec2(length(b.xy-vec2(0,.95)),abs(b.z)-.62))-.035);if(q.x>A.x-.3&&q.x<B.x+.3)U(d,br*.6,6.);else U(d,max(br*.6,.4),6.);}
 /* balloons */
 for(int i=0;i<5;i++){float f=float(i);vec3 q=p-vec3(-34.+17.*f+5.*h11(f),19.+9.*h11(f+3.),30.+26.*h11(f+7.));float R=3.2+1.6*h11(f+1.);q/=R;if(length(q)>2.6){d=min(d,(length(q)-2.2)*R);continue;}float b=smin(length(q-vec3(0,.2,0))-1.,cap(q,vec3(0,-.5,0),vec3(0,-1.05,0),.55,.24),.3)-.02*abs(cos(atan(q.z,q.x)*8.));U(d,b*R*.85,7.+.1*f);U(d,bx(q-vec3(0,-1.75,0),vec3(.20,.15,.20))*R,6.);U(d,(length(vec2(length(vec2(abs(q.x)-.20,abs(q.z)-.20)),max(abs(q.y+1.35)-.3,0.)))-.012)*R,6.);}
 /* a floor of cloud far below */
 U(d,(p.y+20.-10.*fbm(p.xz*.022+1.)-3.*fbm(p.xz*.09))*.6,9.);return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.94,.95,.92),vec3(.20,.50,.88),smoothstep(-.02,.42,d.y));vec2 q=d.xz/(abs(d.y)+.16);float n=fbm(q*1.3+fbm(q*2.6)*.8);return mix(c,vec3(1.04,1.02,.98),smoothstep(.50,.68,n)*smoothstep(.0,.12,d.y)*.95);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){if(n.y>.72){a=mix(vec3(.36,.56,.20),vec3(.74,.76,.32),fbm(p.xz*.4));a=mix(a,vec3(.86,.72,.48),smoothstep(.56,.64,fbm(p.xz*.3+6.)));vec2 i=floor(p.xz*2.);if(h21(i)>.86)a=mix(a,h21(i+3.)<.5?vec3(.95,.45,.40):vec3(.98,.94,.80),smoothstep(.2,.1,length(fract(p.xz*2.)-.5)));walk=1.;}else a=mix(vec3(.56,.42,.32),vec3(.78,.62,.46),vn3(p*vec3(.6,2.4,.6)));}
 else if(m<2.5){a=vec3(.94,.88,.76);vec2 w=vec2(mod(p.x+p.z,1.7)-.85,mod(p.y,2.)-1.2);if(max(abs(w.x)-.28,abs(w.y)-.36)<0.&&abs(n.y)<.4)a=vec3(.24,.34,.44);}
 else if(m<3.5)a=vec3(.80,.32,.22)*(.8+.3*step(.2,fract(p.y*2.5)));else if(m<4.5)a=vec3(.42,.28,.18);
 else if(m<5.9){a=m<5.2?vec3(.34,.52,.20):m<5.5?vec3(.88,.52,.56):vec3(.86,.62,.20);a*=.75+.5*vn3(p*2.4);}
 else if(m<6.5)a=vec3(.60,.42,.26)*(.75+.3*step(.15,fract(p.x*2.6)));
 else if(m<8.){float f=floor((m-7.)*10.+.5);vec3 b=f<1.?vec3(.90,.28,.22):f<2.?vec3(.96,.70,.20):f<3.?vec3(.22,.48,.62):f<4.?vec3(.72,.36,.60):vec3(.36,.60,.40);a=mod(floor(atan(n.z,n.x)*2.5465+.5),2.)<.5?b:vec3(.97,.93,.84);if(f==2.)a=mod(floor(p.y*1.2),2.)<.5?b:vec3(.97,.93,.84);}
 else{a=vec3(.96,.96,1.);em=vec3(.10,.12,.16);}}`}));
/* 12. the opera, seen from the stage */
PLACES.push(world({key:'opera',name:'The Opera',eye:[0,14.2,-13],dir:[0,-.15,1],fl:.92,sun:[.16,.62,-.76],sunC:[1.75,1.30,.86],skyC:[.36,.26,.26],gndC:[.34,.17,.13],fogC:[.40,.20,.17],fogD:.006,far:60,shC:[.62,.52,.54],
 pal:['#1c1a22','#7c1f2b','#e9dcc0','#23364f','#3f2a4a','#b88a3e','#2f4a3c','#5d5a60','#8d4c5e'],crowd:330,troupe:[],hero:[14,40],finale:1,ein:{top:[.12,.12,.15]},rig:{far:110,shd:14,sn:24,step:.72},
 lamps:`const float LAMPK=.35;vec3 lamps(vec3 p,vec3 n){vec3 l=vec3(0,17.5,18.)-p;float q=dot(l,l);return vec3(1.,.72,.38)*120.*(max(dot(n,l)/sqrt(q),0.)*.7+.3)/(70.+q);}`,
 map:`float map(vec3 p){vec3 c=p-vec3(0,0,14.);float r=length(vec2(c.x,max(c.z,-60.)*.86)),a=atan(c.x,c.z);if(c.z<0.)r=abs(c.x);
 /* the stalls climb in steps */
 float rowz=max(p.z-3.,0.);float st=floor(rowz/2.2);float g=min(st,9.)*.42-.0;float d=(p.y-g-.0)*.6;d=min(d,(p.y-g-.42*smoothstep(1.9,2.2,mod(rowz,2.2)))*.6);M=1.;
 U(d,25.5-r,2.);
 for(int i=0;i<4;i++){float f=float(i);float y=5.6+4.3*f,R=18.6+1.2*f;float fl=max(R-r,abs(p.y-y)-.16);U(d,fl,3.);float bw=.10*abs(sin(a*22.))+.10*sin((p.y-y)*4.);float rail=max(abs(r-R-.05+bw*.6)-.14,abs(p.y-y-.30)-.62);U(d,rail*.7,4.);U(d,length(vec2(r-R-.05,p.y-y-.95))-.12,5.);
  float ca=6.283/36.;float ak=(floor(a/ca)+.5)*ca;vec3 q=vec3(r*sin(a-ak),p.y-y,r*cos(a-ak)-R-.4);vec3 e=vec3(abs(q.x)-R*ca*.5,q.yz);U(d,max(cap(e,vec3(0,-.2,0),vec3(0,4.2,0),.15,.13),abs(q.y-2.)-2.2),5.);U(d,ell(vec3(q.x,q.y-.15,q.z+.72),vec3(.16,.22,.16)),6.);
  vec3 dr=vec3(abs(q.x)-R*ca*.5+.35,q.y-2.9,q.z-.5);U(d,(ell(dr,vec3(.42,1.3,.18))-.04*sin(dr.x*40.))*.7,7.);}
 /* ceiling and the big light */
 vec3 h=p-vec3(0,21.,16.);h.y=max(h.y,0.);U(d,(1.-length(h/vec3(30.,7.5,34.)))*5.,8.);vec3 l=p-vec3(0,17.6,18.);if(length(l)<7.){float cr=1e3;for(int i=0;i<3;i++){float f=float(i);float R=3.6-1.1*f;vec3 q=l-vec3(0,-1.+1.2*f,0);cr=min(cr,length(vec2(length(q.xz)-R,q.y))-.09);float n=18.-5.*f;float an=atan(q.z,q.x),k=6.283/n;float ap=(fract(an/k)-.5)*k;vec3 w=vec3(length(q.xz)*cos(ap)-R,q.y-.32,length(q.xz)*sin(ap));U(d,ell(w,vec3(.12,.24,.12)),6.);U(d,ell(w+vec3(0,.75,0),vec3(.07,.26,.07)),9.);}cr=min(cr,cap(l,vec3(0,-1.6,0),vec3(0,8.,0),.16,.05));U(d,cr,5.);}else U(d,length(l)-6.,5.);
 return d;}
vec3 sky(vec3 d){return vec3(.30,.12,.12);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){vec3 c=p-vec3(0,0,14.);float an=atan(c.x,c.z);
 if(m<1.5){a=vec3(.50,.10,.11)*(.8+.35*vn(p.xz*3.));if(abs(p.x)<.9)a=vec3(.62,.44,.20)*(.8+.3*step(.5,fract(p.z)));if(n.y>.8)walk=1.;else a=vec3(.60,.42,.18);}
 else if(m<2.5){a=vec3(.40,.08,.10);vec2 u=vec2(an*24.,p.y*1.4);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u)-.5;a=mix(a,vec3(.66,.42,.18),smoothstep(.20,.16,abs(length(f)-.18)+.1*abs(sin(atan(f.y,f.x)*3.))));}
 else if(m<3.5){a=vec3(.44,.12,.12);if(n.y>.8)walk=1.;}
 else if(m<4.5){a=mix(vec3(.90,.82,.66),vec3(.86,.60,.22),smoothstep(.1,.4,abs(sin(an*22.)*sin(p.y*5.))));}
 else if(m<5.5)a=vec3(1.05,.74,.28);else if(m<6.5)em=vec3(2.3,1.75,.95);else if(m<7.5)a=vec3(.62,.08,.10);
 else if(m<8.5){vec2 u=p.xz-vec2(0,16.);float r=length(u),k=atan(u.y,u.x);a=mix(vec3(.28,.44,.62),vec3(.92,.74,.56),fbm(u*.16+3.));a=mix(a,vec3(.98,.90,.78),smoothstep(.5,.66,fbm(u*.24)));float g=min(abs(fract(k*2.546)-.5)*r*.4,min(abs(r-9.),abs(r-20.)));a=mix(vec3(.98,.70,.28),a,smoothstep(.22,.32,g));em=a*.30;}
 else em=vec3(.75,.80,.85);}`}));

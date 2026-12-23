/* More places he isn't. home: which portrait they hide on (counted from 0). */
Object.assign(TROUPE,{
 plant:(p)=>{for(let i=0;i<5;i++)p(-2.1+i*1.0,(i%2)*.25,{pose:'bow',turn:.25,hat:i==2?16:0,hL:[-.10,.42,.52],hR:[.10,.38,.56],exact:1})},
 dive:(p)=>{p(-1.6,0,{hL:[-.06,1.98,.20],hR:[.06,1.98,.20],turn:.5,skirt:0,hat:0,exact:1});p(-.5,.1,{hL:[-.08,1.62,.60],hR:[.08,1.62,.60],pitch:.5,turn:.5,skirt:0,hat:0,exact:1});p(.7,0,{pose:'jump',turn:.5,skirt:0,hat:0},.35);p(1.8,.2,{pose:'slump',turn:-.6})},
 bounce:(p)=>{for(let i=0;i<5;i++)p(-2.2+i*1.1,(i%2)*.5,{pose:'jump',turn:.4-i*.2,skirt:0},[.3,1.1,2.0,1.2,.4][i])},
 idol:(p)=>{p(0,0,{prop:24,hL:[-.30,1.9,.1],hR:[.30,1.9,.1],hat:6,exact:1});for(let i=0;i<4;i++)p(-1.8+i*1.2,1.35,{pose:'kneel',turn:3.14,pitch:.7,hL:[-.12,.30,.55],hR:[.12,.30,.55],exact:1})},
 leaves:(p)=>{p(-1.5,0,{prop:18,pose:'walk',turn:1.1});p(-.2,.2,{pose:'reach',kid:1});p(.8,0,{pose:'lie',turn:1.1,kid:1,skirt:0});p(1.9,.1,{prop:1,pose:'bow',turn:-1.1})},
 march:(p)=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++)p(-1.8+i*1.2,j*1.0-.4,{top:j?[.10,.09,.12]:[.90,.86,.76],leg:j?[.10,.09,.12]:[.90,.86,.76],pat:0,skirt:0,hat:0,turn:j?3.14:0,hL:[-.24,.88,.02],hR:[.24,.88,.02],exact:1})},
 wind:(p)=>{for(let i=0;i<4;i++){const a=i*1.57+.5;p(Math.sin(a)*1.0,Math.cos(a)*1.0,{pose:'push',turn:a+1.57,skirt:0})}p(2.3,.2,{pose:'point',turn:-1.4,hat:3})},
 roast:(p)=>{for(let i=0;i<5;i++){const a=-1.3+i*.65;p(Math.sin(a)*1.7,-Math.cos(a)*1.4+.6,{pose:i%2?'crouch':'knees',turn:-a*.9,prop:0,hR:[.10,.72,.70],kid:i==3?1:0})}}});
PLACARDS.push(
 ['HE HATES','RICE','#dfe3c4','#3b4a22'],['STILL','LOOKING?','#c9d8cf','#2c4a44'],['WRONG','HILL','#e6d2a6','#5a3a1c'],
 ['HE FORGOT','HIS TOWEL','#f0e4d4','#2f5c7c'],['LANES 1-4:','NO ALBERTS','#cfe0e4','#24424e'],['NO DIVING.','NO EINSTEIN.','#e9d3c4','#8a3326'],
 ['WRONG','PLANET','#c9c6cf','#2c2a3a'],['NO SIGNAL','FROM HIM','#b9c4cc','#23323e'],['ONE SMALL','MISTAKE','#e2dccb','#4a3f50'],
 ['1000 YEARS','TOO LATE','#d6c39a','#4b3318'],['CURSED.','ALSO EMPTY.','#a9b08a','#2b3418'],['HE LEFT NO','FOOTPRINTS','#d9cfb6','#5a4326'],
 ['ASK THE','DUCKS','#e7d9b4','#6b3a1a'],['BOAT LEFT.','HE WAS ON IT.','#c6d0d4','#2c3f52'],['WRONG','BRIDGE','#dcb594','#46261a'],
 ['CHECK.','NOT MATE.','#f0ead8','#201c22'],['HE PLAYS','VIOLIN','#3a3440','#e9dfc6'],['YOUR MOVE.','NOT HERE.','#e2c9a0','#3a2430'],
 ['TIME IS','RELATIVE. BYE.','#d8c08a','#40280f'],['YOU JUST','MISSED HIM','#cbb9a0','#3a2a20'],['TICK. TOCK.','NOPE.','#e4d6b8','#54301a'],
 ['HAIR WOULD','CATCH FIRE','#d9a884','#3c1610'],['WARM.','BUT NO.','#e8c69a','#7a2414'],['GONE TO','COOL OFF','#b8b0b4','#3a2028']);
const side5=(home,o)=>SIDES.push(world({side:1,home,wordR:.12,near:[20,52],crowd:120,hatty:.5,...o}));
/* 1. stepped fields full of water, the words planted in darker rice */
side5(2,{key:'rice',name:'The Rice Terraces',eye:[0,17,-16],dir:[.02,-.20,1],fl:1.03,sun:[.62,.50,-.40],sunC:[2.2,1.86,1.22],skyC:[.50,.62,.78],gndC:[.22,.27,.16],fogC:[.80,.88,.84],fogD:.0020,far:80,shC:[.52,.60,.60],
 words:()=>stencil(['TRY AGAIN'],1024,256,220),wordAt:[18,5.4,52],signs:[16,17,18],
 pal:['#c94f3a','#f0e6d0','#3b5f8a','#d9a83a','#6f4a7a','#8a5a36','#2f6a62','#e0a08a'],troupe:['plant'],props:[1,2,7,9,10,14,16,18,20,30,8],hats:[16,1,13,5,19,15,21],ein:{top:[.5,.5,.5]},rig:{far:400,shd:40,step:.55,n:230},
 map:`const float TS=1.35;
float hill(vec2 p){float h=max(0.,p.y+6.)*.135+5.5*(fbm(p*.018+3.)-.45)+.6*sin(p.x*.07);float k=smoothstep(20.,13.,length((p-vec2(18.,52.))*vec2(1.,1.5)));return mix(h,4.4*TS,k)+smoothstep(100.,300.,p.y)*50.*fbm(p*.012);}
float ter(vec2 p,out float f){float h=hill(p)/TS;f=fract(h);if(p.y>112.){f=.85;return h*TS+1.2*fbm(p*.2);}return TS*(floor(h)+smoothstep(.90,1.,f))+.20*smoothstep(.76,.80,f)*smoothstep(.93,.88,f);}
float hut(vec3 p,float k){float d=bx(p-vec3(0,1.6,0),vec3(2.4,1.6,1.9));for(int i=0;i<2;i++){float s=i==0?-1.:1.;}vec3 q=p-vec3(0,3.0,0);d=min(d,max(dot(vec2(abs(q.z),q.y),vec2(.62,.78))-1.9,max(abs(q.x)-3.3,-q.y-.6)));return d;}
float palm(vec3 p,float s){vec3 q=p;q.x-=.02*q.y*q.y*(s-.5);float d=cap(q,vec3(0),vec3(0,7.5,0),.26,.16);q.y-=7.5;float a=atan(q.z,q.x),r=length(q.xz);float k=abs(fract(a*1.114)-.5);d=min(d,max(abs(q.y-.9*r+.32*r*r)-.05,max(r-3.2,(k*r*.9-.42*(1.-r/3.4))))*.5);return d;}
float map(vec3 p){M=1.;float f,h=ter(p.xz,f);float d=p.y-h;if(f<.78)M=2.;
 for(int i=0;i<5;i++){vec2 c=i==0?vec2(-19.,30.):i==1?vec2(-25.,37.):i==2?vec2(38.,66.):i==3?vec2(-8.,84.):vec2(-14.,90.);float g;vec3 q=p-vec3(c.x,ter(c,g)-.1,c.y);if(length(q.xz)<7.){q.xz*=rot(.5+float(i)*.4);U(d,hut(q,0.),4.);}else U(d,length(q.xz)-5.5,4.);}
 for(int i=0;i<6;i++){vec2 c=i==0?vec2(-13.,19.):i==1?vec2(22.,18.):i==2?vec2(-32.,52.):i==3?vec2(37.,40.):i==4?vec2(-3.,66.):vec2(-39.,32.);float g;vec3 q=p-vec3(c.x,ter(c,g),c.y);if(length(q.xz)<6.)U(d,palm(q,h11(float(i)+3.)),q.y>6.?6.:5.);else U(d,length(q.xz)-4.,5.);}return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.98,.90,.74),vec3(.36,.60,.84),smoothstep(0.,.45,d.y));return mix(c,vec3(1.02,.98,.92),smoothstep(.45,.66,fbm(d.xz/(d.y+.2)*1.1))*.8*smoothstep(.02,.12,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.8);
 if(m<1.5){a=mix(vec3(.30,.46,.16),vec3(.62,.66,.26),v);if(p.z>120.)a=mix(vec3(.20,.36,.24),vec3(.40,.52,.32),v);walk=step(p.z,105.);}
 else if(m<2.5){float f;ter(p.xz,f);walk=step(p.z,105.);vec2 c=p.xz/vec2(.52,.60);vec2 g=fract(c)-.5;float id=h21(floor(hill(p.xz)/TS)+vec2(3.,floor(p.x/23.)));float sh=smoothstep(.30,.16,length(g+(h22(floor(c))-.5)*.3));
  a=mix(vec3(.34,.36,.28),vec3(.50,.50,.38),v);wet=.62;n=normalize(vec3((vn(p.xz*2.)-.5)*.03,1.,(vn(p.xz*2.+7.)-.5)*.03));if(id>.45){a=mix(a,mix(vec3(.38,.60,.16),vec3(.66,.74,.24),id),.35+.65*sh);wet=.30*(1.-sh);}
  vec2 u=(p.xz-vec2(18.,52.))/vec2(25.,13.)+.5;if(max(abs(u.x-.5),abs(u.y-.5))<.55){a=vec3(.62,.72,.24)*(.8+.35*sh);wet=0.;if(max(abs(u.x-.5),abs(u.y-.5))<.5&&texture(TX,u).r>.5)a=vec3(.24,.44,.16)*(.8+.4*sh);}}
 else if(m<4.5)a=n.y>.35?mix(vec3(.52,.40,.22),vec3(.76,.62,.34),vn(p.xy*vec2(3.,9.))):vec3(.56,.38,.24)*(.7+.4*step(.15,abs(fract(p.x*1.3)-.5)));
 else if(m<5.5)a=vec3(.46,.36,.26);else a=mix(vec3(.18,.40,.14),vec3(.44,.60,.20),vn3(p*2.));}`});
/* 2. indoor baths: the words are laid in the tiles at the bottom of the pool */
side5(2,{key:'baths',name:'The Swimming Baths',eye:[0,11,-17],dir:[.0,-.17,1],fl:1.0,sun:[-.30,.86,-.34],sunC:[2.1,1.80,1.34],skyC:[.86,.90,.90],gndC:[.62,.60,.54],fogC:[.94,.92,.84],fogD:.0026,far:78,shC:[.58,.66,.72],
 words:()=>stencil(["HE CAN'T SWIM"],1024,192,130),wordAt:[0,-.5,34],signs:[19,20,21],
 pal:['#e0503c','#2f6fa8','#f2c34a','#f4ead6','#3f9a8a','#d987a0','#31415f','#ee9a5a'],troupe:['dive'],props:[2,16,19,24,25,26,30,13,20,21],hats:[9,4,17,11,1,18,20,12],ein:{top:[.5,.5,.5]},rig:{far:230,shd:36,n:200},
 map:`float pool(vec2 p){vec2 q=abs(p-vec2(0,32.))-vec2(13.,21.);return length(max(q,0.))+min(max(q.x,q.y),0.)-1.5;}
float map(vec3 p){M=1.;float o=pool(p.xz);float d=max(p.y,-o);d=min(d,max(p.y-.22,abs(o-.35)-.35));if(o<.5)U(d,p.y+.42,2.);
 vec3 s=vec3(abs(p.x),p.yz);vec3 q=s-vec3(21.,0,4.);rp(q.z,10.,0.,8.);float c=cy(q-vec3(0,6.,0),.95-.03*cos(atan(q.z,q.x)*12.),6.);c=min(c,bx(q-vec3(0,.4,0),vec3(1.4,.4,1.4)));c=min(c,cn(q-vec3(0,11.2,0),1.,1.8,1.));U(d,c,3.);
 /* arches over the columns, side walls, end wall, glass roof on ribs */
 q=s-vec3(21.,12.2,9.);rp(q.z,10.,0.,7.);U(d,max(abs(q.x)-1.,max(-(length(q.yz)-4.),max(-q.y,q.y-6.))),4.);U(d,29.-s.x,5.);U(d,86.-p.z,6.);
 float R=length(vec2(p.x,p.y-10.))-24.;q=p;rp(q.z,5.,0.,17.);U(d,max(abs(R)-.18,abs(q.z)-.14),7.);
 /* a slide, floats and rubber ducks */
 q=p-vec3(9.,0,45.);float b=bx(q-vec3(3.4,3.,0),vec3(.9,3.,.9));vec3 k=q-vec3(-.6,2.9,0);k.xy*=rot(-.80);b=min(b,max(bx(k,vec3(4.6,.5,.9)),-bx(k-vec3(0,.3,0),vec3(5.,.5,.7))));U(d,b,8.);
 for(int i=0;i<6;i++){float f=float(i);vec3 c=p-vec3(-9.+18.*h11(f+2.),-.25,15.+34.*h11(f+7.));float D=length(c)-2.2;if(D<.6){if(i<3){U(d,length(vec2(length(c.xz)-1.15,c.y))-.36,9.+f*.1);}else{float e=smin(ell(c-vec3(0,.35,0),vec3(1.2,.7,.85)),length(c-vec3(.75,1.25,0))-.52,.25);U(d,e,10.);U(d,ell(c-vec3(1.35,1.2,0),vec3(.35,.12,.24)),11.);}}else U(d,D,9.);}
 return d;}
vec3 sky(vec3 d){return mix(vec3(.86,.93,.96),vec3(.52,.74,.92),clamp(d.y,0.,1.))*1.1;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){vec2 g=p.xz*.62;float ck=mod(floor(g.x)+floor(g.y),2.);a=mix(vec3(.86,.84,.76),vec3(.52,.68,.66),ck);a*=.86+.2*h21(floor(g));float o=pool(p.xz);if(o<.75)a=vec3(.94,.92,.86);walk=step(.8,o)*step(abs(p.x),27.)*step(p.z,82.);wet=.10*walk;}
 else if(m<2.5){vec2 r=vec2(vn(p.xz*1.3),vn(p.xz*1.3+9.))-.5;vec2 b=p.xz+r*.35;vec2 g=b*1.2;a=mix(vec3(.16,.60,.66),vec3(.26,.72,.74),h21(floor(g)));if(abs(fract(b.x/6.5+.5)-.5)<.035&&abs(b.x)<12.)a=vec3(.12,.24,.44);float ca=1.-abs(fbm(p.xz*.8)-.5)*7.;a+=vec3(.40,.44,.36)*max(ca,0.)*.6;
  vec2 u=(b-vec2(0,34.))/vec2(23.,5.6)+.5;if(max(abs(u.x-.5),abs(u.y-.5))<.5)a=mix(a,vec3(.07,.18,.36),.8*smoothstep(.35,.6,texture(TX,u).r));wet=.20;n=normalize(vec3(r.x*.12,1.,r.y*.12));}
 else if(m<3.5)a=vec3(.92,.86,.76)*(.85+.2*fbm(p.xy*2.));else if(m<4.5)a=mix(vec3(.93,.88,.78),vec3(.76,.42,.30),step(.72,fract(p.y*.42)));
 else if(m<5.5){vec2 g=p.zy*.8;a=p.y<5.?mix(vec3(.18,.46,.50),vec3(.30,.60,.60),h21(floor(g))):vec3(.94,.90,.80);if(abs(p.y-5.2)<.3)a=vec3(.86,.56,.24);}
 else if(m<6.5){vec2 g=p.xy*.9;a=mix(vec3(.90,.86,.76),vec3(.80,.78,.70),h21(floor(g)));float r=length(p.xy-vec2(0,13.));if(r<9.){a=vec3(.62,.82,.90);em=vec3(.30,.34,.34);if(abs(fract(atan(p.x,p.y-13.)*1.91)-.5)>.47||abs(r-5.)<.18||r>8.4)a=vec3(.30,.34,.38),em=vec3(0);}else if(p.y<5.)a=vec3(.20,.48,.52)*(.8+.4*h21(floor(g)));}
 else if(m<7.5)a=vec3(.86,.90,.88);else if(m<8.5)a=vec3(.90,.32,.24);else if(m<9.9){float s=step(.5,fract(atan(p.z,p.x)*.0+fract(m*10.)*.3+(p.x+p.z)*.45));a=mix(vec3(.94,.92,.86),m<9.15?vec3(.90,.30,.26):m<9.25?vec3(.24,.50,.78):vec3(.96,.70,.20),s);}else if(m<10.5)a=vec3(.98,.80,.18);else a=vec3(.95,.45,.12);}`});
/* 3. the moon: the words are scuffed into the dust */
side5(4,{key:'moon',name:'The Moon',eye:[0,13,-15],dir:[.0,-.13,1],fl:1.0,sun:[-.72,.42,-.30],sunC:[2.5,2.35,2.05],skyC:[.16,.20,.34],gndC:[.16,.15,.17],fogC:[.12,.13,.22],fogD:.0012,far:80,shC:[.36,.38,.52],
 words:()=>stencil(['WRONG ROCK'],1024,224,190),wordAt:[-15,.1,42],signs:[22,23,24],
 pal:['#f4f0e6','#e8763a','#3f74b8','#f2c546','#c93f3a','#8fb0c6','#5a4a86','#e6d8c0'],troupe:['bounce'],props:[1,7,12,13,17,18,19,21,23,25,3],hats:[14,7,4,24,3,15,20,12],ein:{top:[.5,.5,.5]},rig:{far:420,shd:60,step:.7,n:220},
 map:`float crat(vec2 p,float c,float s){vec2 i=floor(p/c),f=p-(i+.5)*c;vec2 o=(h22(i+s)-.5)*c*.4;float R=c*(.14+.16*h21(i+s+4.)),r=length(f-o)/R;if(h21(i+s+9.)<.35)return 0.;return R*(.26*exp(-pow((r-1.)*3.4,2.))-.36*smoothstep(1.,.2,r));}
float gr(vec2 p){float k=smoothstep(14.,20.,length((p-vec2(-15.,42.))*vec2(.85,1.8)));return (crat(p,26.,1.)+crat(p+7.,11.,5.)*.8+crat(p+3.,5.,8.)*.6)*k+smoothstep(110.,240.,p.y)*34.*fbm(p*.018);}
float map(vec3 p){M=1.;float d=(p.y-gr(p.xz))*.75;
 /* rocket */
 vec3 q=p-vec3(17.,gr(vec2(17.,46.)),46.);if(length(q.xz)<9.){float h=clamp((q.y-2.)/17.,0.,1.);float r=2.9*sqrt(max(0.,1.-pow(h*1.9-.55,2.)*.62))*(1.-smoothstep(.72,1.,h)*.96);U(d,max(length(q.xz)-r,max(q.y-19.,2.-q.y))*.7,2.);float a=floor(atan(q.z,q.x)/2.094+.5)*2.094;vec3 f=q;f.xz*=rot(-a);U(d,max(abs(f.z)-.16,max(f.x-4.8+.35*max(0.,f.y-1.),max(2.-f.x,max(f.y-9.+f.x*.9,-f.y))))*.6,3.);U(d,length(vec2(length(vec2(q.x+.2,q.y-13.))-1.05,q.z+2.5))-.22,4.);}else U(d,length(q.xz)-6.,2.);
 /* glass-green domes, a flag, a buggy */
 for(int i=0;i<3;i++){vec2 c=i==0?vec2(-24.,66.):i==1?vec2(-12.,74.):vec2(38.,72.);float R=i==0?7.:i==1?5.:8.;vec3 k=p-vec3(c.x,gr(c)-.5,c.y);U(d,length(k)-R,5.);U(d,bx(k-vec3(0,1.6,-R),vec3(1.4,1.6,1.4))-.2,6.);}
 q=p-vec3(4.,gr(vec2(4.,30.)),30.);U(d,cap(q,vec3(0),vec3(0,6.4,0),.09,.07),4.);U(d,bx(q-vec3(1.7,5.4,.18*sin(q.x*2.4)),vec3(1.6,.95,.04))*.8,7.);
 q=p-vec3(-12.,gr(vec2(-12.,22.)),22.);q.xz*=rot(.6);U(d,bx(q-vec3(0,1.3,0),vec3(1.9,.22,1.1))-.1,3.);U(d,min(bx(q-vec3(-.7,2.1,0),vec3(.12,.7,.9)),cap(q,vec3(1.4,1.4,0),vec3(1.7,3.2,.0),.06,.05)),4.);U(d,length(vec2(length(q-vec3(1.8,3.7,0))-.8,0.))-.0+max(0.,q.x-1.9),5.);vec3 w=vec3(abs(q.x)-1.35,q.y-.72,abs(q.z)-1.35);U(d,cy(w.xzy,.70,.24),6.5);return d;}
vec3 sky(vec3 d){vec2 q=d.xy/d.z;vec2 g=floor(q*70.);float s=h21(g);vec3 c=mix(vec3(.10,.10,.20),vec3(.04,.05,.13),smoothstep(0.,.5,d.y))+vec3(.95,.92,.80)*step(.975,s)*smoothstep(.42,.1,length(fract(q*70.)-.5))*(.4+s*.5);c+=vec3(.20,.14,.30)*smoothstep(.45,.75,fbm(q*2.4+vec2(q.y*2.,0.)));
 vec2 e=q-vec2(-.34,.30);float r=length(e)/.13;if(r<1.){float z=sqrt(1.-r*r);vec3 n=vec3(e/.13,z);float l=fbm(n.xy*1.9+vec2(2.,n.z));vec3 k=mix(vec3(.12,.34,.66),vec3(.34,.56,.24),smoothstep(.50,.54,l));k=mix(k,vec3(1.),smoothstep(.50,.62,fbm(n.xy*vec2(2.,4.)+9.)));c=k*(.10+1.25*max(dot(n,normalize(vec3(-.7,.4,.5))),0.));}else c+=vec3(.16,.30,.50)*exp(-(r-1.)*7.);return c;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){a=mix(vec3(.50,.48,.48),vec3(.74,.71,.66),fbm(p.xz*.35));a*=.82+.3*vn(p.xz*3.)*vn(p.xz*1.1);walk=step(p.z,95.);vec2 u=(p.xz-vec2(-15.,42.))/vec2(26.,9.)+.5;u+=(vec2(vn(p.xz*2.),vn(p.xz*2.+5.))-.5)*.018;if(max(abs(u.x-.5),abs(u.y-.5))<.5)a*=1.-.55*smoothstep(.3,.6,texture(TX,u).r);}
 else if(m<2.5)a=mod(floor((p.y+1.)/3.),2.)<1.?vec3(.94,.90,.82):vec3(.84,.26,.20);else if(m<3.5)a=vec3(.90,.62,.18);else if(m<4.5)a=vec3(.70,.72,.76);
 else if(m<5.5){a=vec3(.30,.56,.54);em=vec3(.16,.30,.20)*(.5+vn(p.xy*.8));if(abs(fract(p.x*.35)-.5)>.45||abs(fract(p.y*.42)-.5)>.45){a=vec3(.86,.88,.86);em=vec3(0);}}
 else if(m<6.2)a=vec3(.86,.84,.78);else if(m<6.8)a=vec3(.16,.15,.18);else a=mix(vec3(.94,.90,.80),vec3(.26,.46,.76),step(length(vec2(p.x-5.7,p.y-gr(vec2(4.,30.))-5.4)),.55));}`});
/* 4. a temple the jungle is taking back: the words are carved over the door */
side5(4,{key:'temple',name:'The Lost Temple',eye:[0,9,-15],dir:[.0,-.02,1],fl:1.0,sun:[-.45,.70,-.35],sunC:[2.5,2.1,1.25],skyC:[.56,.68,.56],gndC:[.30,.34,.18],fogC:[.84,.90,.70],fogD:.0040,far:66,shC:[.48,.58,.50],
 words:()=>stencil(['LONG GONE'],1024,192,170),wordAt:[0,25.6,77],signs:[25,26,27],
 pal:['#c98a3c','#e6dcc0','#7a3f2a','#3f6f7a','#b84a34','#8a7a4a','#4a3a5a','#d8b070'],troupe:['idol'],props:[1,2,9,12,13,17,18,19,20,21,23],hats:[1,15,16,19,13,23,21,8],ein:{top:[.5,.5,.5]},rig:{far:300,shd:46,step:.66,n:220},
 map:`float map(vec3 p){M=1.;float d=p.y-.25*fbm(p.xz*.4);vec3 s=vec3(abs(p.x),p.yz);
 /* the stepped pyramid with a stair up the front */
 vec3 q=p-vec3(0,0,84.);float D=max(abs(q.x)-34.,abs(q.z)-30.);if(D<3.){float k=clamp(floor(q.y/4.6),0.,3.);for(int i=0;i<2;i++){float f=min(k+float(i),3.);float w=27.-f*5.;U(d,bx(q-vec3(0,f*4.6+2.3,0),vec3(w,2.3,w*.86))-.12+.10*vn3(p*1.3),2.);}
  float st=max(abs(q.x)-4.6,max(dot(q.yz-vec2(0,-28.),normalize(vec2(1.,-1.06))),q.y-18.4));st-=.24*abs(fract(q.y*1.1)-.5);U(d,st*.8,3.);vec3 b=vec3(abs(q.x)-5.4,q.yz);U(d,max(abs(b.x)-.8,max(dot(b.yz-vec2(1.,-28.),normalize(vec2(1.,-1.06))),b.y-19.2)),2.);
  vec3 r=q-vec3(0,18.4,0);float sh=bx(r-vec3(0,4.4,0),vec3(9.,4.4,7.))-.1;sh=max(sh,-max(abs(r.x)-1.8,max(r.y-3.6,-r.z-12.)));U(d,sh,2.);U(d,bx(r-vec3(0,9.6,0),vec3(10.,.9,8.)),2.);}else U(d,D,2.);
 /* big stone heads, fallen drums */
 vec3 h=s-vec3(15.5,0,30.);h.x-=p.x<0.?0.:2.;if(length(h)<9.){float e=smin(ell(h-vec3(0,3.4,0),vec3(2.7,3.9,2.7)),bx(h-vec3(0,.9,0),vec3(2.3,1.,2.3))-.3,.7);vec3 f=vec3(abs(h.x),h.yz);e=smin(e,cap(h,vec3(0,4.6,-2.5),vec3(0,2.9,-3.1),.35,.62),.4);e=smax(e,-ell(f-vec3(1.05,4.5,-2.55),vec3(.62,.34,.5)),.2);e=smin(e,ell(h-vec3(0,1.95,-2.35),vec3(1.2,.42,.6)),.2);e=smin(e,cap(f,vec3(.3,5.3,-2.3),vec3(1.9,5.2,-1.6),.32,.26),.3);U(d,e*.8+.05*vn3(p*2.),4.);}else U(d,length(h)-6.5,4.);
 q=p-vec3(-9.,.9,17.);q.xz*=rot(.5);U(d,cy(q.yxz,.95,1.7),2.);q=p-vec3(11.,.9,44.);q.xz*=rot(-.7);U(d,cy(q.yxz,.95,2.2),2.);
 /* great trees: trunks with roots, a canopy, hanging vines */
 for(int i=0;i<4;i++){vec2 c=i==0?vec2(-24.,24.):i==1?vec2(26.,40.):i==2?vec2(-30.,54.):vec2(30.,16.);vec3 t=p-vec3(c.x,0,c.y);float r=length(t.xz);if(r<14.){float a=atan(t.z,t.x);U(d,(r-1.5-.35*sin(a*5.+t.y*.12)-2.6*exp(-t.y*.55)*(.6+.4*sin(a*5.)))*.6,5.);U(d,(ell(t-vec3(0,21.,0),vec3(12.,5.6,11.))-2.2*vn3(p*.42)-1.2*vn3(p*1.2)-.5*vn3(p*2.8)+1.5)*.50,6.);vec3 v=t;float k=rp(v.x,2.6,-3.,3.);v.z-=4.*sin(k*2.+float(i));U(d,cap(v,vec3(0,20.,0),vec3(.3*sin(k),7.+3.*h11(k+c.x),0),.13,.07),6.);}else U(d,r-12.,6.);}
 /* ferns at the edges */
 float o=fbm(p.xz*.13);if(p.y<2.6&&s.x>11.){vec3 g=p;vec2 i=floor(g.xz/2.6);g.xz-=(i+.5)*2.6;if(h21(i)<smoothstep(11.,20.,s.x)*.9&&p.z<50.){float r=length(g.xz),a=atan(g.z,g.x);U(d,max(abs(g.y-1.5*r+.75*r*r-.1)-.05,max(r-1.25,abs(fract(a*1.27)-.5)*r*.8-.13))*.45,6.);}else U(d,.6,1.);}
 return d;}
vec3 sky(vec3 d){return mix(vec3(.86,.90,.72),vec3(.44,.70,.76),smoothstep(0.,.5,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=vn3(p*.5)*.6+vn3(p*1.9)*.4;
 if(m<1.5){vec2 g=p.xz*.42;g+=.25*vec2(vn(p.xz*.6),vn(p.xz*.6+4.));float pth=smoothstep(8.5,7.,abs(p.x)+2.*vn(p.xz*.3));a=mix(vec3(.30,.40,.16),vec3(.54,.50,.26),v);vec2 f=fract(g);a=mix(a,vec3(.68,.62,.48)*(.75+.35*h21(floor(g)))*smoothstep(.0,.1,min(min(f.x,1.-f.x),min(f.y,1.-f.y))),pth);walk=step(abs(p.x),21.)*step(p.z,53.);}
 else if(m<4.5){a=mix(vec3(.52,.48,.38),vec3(.76,.70,.54),v);if(m<2.5&&abs(n.y)<.5){vec2 g=vec2((abs(n.z)>.5?p.x:p.z)*.42+.5*mod(floor(p.y*.86),2.),p.y*.86),f=fract(g);a*=.82+.3*h21(floor(g));a*=.55+.45*smoothstep(0.,.09,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));}a=mix(a,vec3(.28,.42,.16),smoothstep(.50,.70,vn3(p*.33+3.)+.3*n.y));
  vec2 u=vec2(p.x/15.,(p.y-25.6)/2.6)+.5;if(m<2.5&&p.y>18.4&&n.z<-.6&&max(abs(u.x-.5),abs(u.y-.5))<.5)a*=1.-.72*smoothstep(.35,.6,texture(TX,u).r);}
 else if(m<5.5)a=mix(vec3(.30,.22,.16),vec3(.50,.40,.28),vn(vec2(atan(p.z,p.x)*9.,p.y*.7)));else a=mix(vec3(.10,.26,.10),vec3(.44,.56,.16),vn3(p*1.5)*.6+vn3(p*3.6)*.4);}`});
/* 5. a canal in autumn: the words are painted on the bridge */
side5(6,{key:'canal',name:'The Autumn Canal',eye:[0,9.5,-16],dir:[.0,-.07,1],fl:1.0,sun:[.60,.46,-.40],sunC:[2.1,1.55,.95],skyC:[.44,.50,.62],gndC:[.28,.22,.16],fogC:[.88,.80,.70],fogD:.0050,far:72,shC:[.54,.50,.58],
 words:()=>stencil(['MOVED AWAY'],1024,160,140),wordAt:[0,5.0,43],signs:[28,29,30],
 pal:['#7a2f2a','#d88a2e','#2f4a5e','#e8d8b8','#5a6a3a','#a8562c','#46324a','#c9b08a'],troupe:['leaves'],props:[1,3,4,5,10,14,15,16,20,26,27,28],hats:[2,3,5,8,11,19,17,13],ein:{top:[.5,.5,.5]},rig:{far:240,shd:44,n:200},
 map:`float br(vec3 p){vec3 q=p-vec3(0,0,46.);float top=4.6-.022*q.x*q.x;float d=max(max(q.y-top,abs(q.z)-3.),abs(q.x)-14.);d=max(d,-(length(vec2(q.x,q.y+3.4)*vec2(.80,1.))-6.6));vec3 r=vec3(q.x,q.y,abs(q.z)-2.8);d=min(d,max(max(r.y-top-1.0,top-r.y-.4),max(abs(r.z)-.26,abs(r.x)-14.)));return d;}
float map(vec3 p){M=1.;float w=abs(p.x)-7.5;float d=max(p.y,-w);d=max(d,-1.5-p.y);if(w<.3)U(d,p.y+1.3,2.);vec3 s=vec3(w,p.yz);U(d,max(bx(vec3(s.x-.45,p.y-.12,0.),vec3(.45,.22,1.)),0.),3.);
 float sd=p.x<0.?0.:50.;
 /* tall thin houses, each with its own gable */
 {vec3 r=vec3(abs(p.x)-19.5,p.y,p.z-6.);float k0=rp(r.z,6.4,0.,14.);float k=k0+sd;float H=9.+6.*h11(k+2.);r.x-=.5*h11(k+4.);float ty=h11(k+8.);float b=bx(r-vec3(4.,H*.5,0),vec3(4.,H*.5,3.08));float g;vec3 q=r-vec3(4.,H,0);if(ty<.45)g=max(q.y+abs(q.z)*1.15-3.6,max(abs(q.x)-4.,-q.y-.2))*.65;else if(ty<.75){float st=3.08-floor(max(q.y,0.)/1.)*.72;g=max(max(abs(q.z)-st,abs(q.x)-4.),max(q.y-4.,-q.y-.2))*.8;}else g=max(length(q.zy*vec2(1.,.85))-3.08,max(abs(q.x)-4.,-q.y-.2));U(d,min(b,g),4.);U(d,bx(r-vec3(5.,H+3.6,1.6),vec3(.5,1.4,.5)),5.);}
 U(d,br(p),6.);
 /* trees along the water, half bare */
 {vec3 r=vec3(abs(p.x)-10.6,p.y,p.z-9.);float k=rp(r.z,11.5,0.,6.)+sd;if(!(abs(p.z-46.)<4.5&&r.y<6.)){U(d,min(cap(r,vec3(0),vec3(.3*sin(k),5.2,0),.38,.24),min(cap(r,vec3(0,3.8,0),vec3(1.4,7.,.6),.2,.1),cap(r,vec3(0,4.2,0),vec3(-1.4,7.4,-.5),.2,.1))),7.);U(d,(ell(r-vec3(0,8.3,0),vec3(2.9,2.7,2.8))-1.0*vn3(p*1.0+k)-.9*vn3(p*2.4)-.45*vn3(p*5.)+1.15)*.50,8.+.01*k);}}
 /* barges */
 for(int i=0;i<3;i++){vec3 q=p-(i==0?vec3(-3.6,-1.2,17.):i==1?vec3(3.4,-1.2,31.):vec3(-2.6,-1.2,64.));if(length(q)<9.){q.xz*=rot(i==1?.06:-.08);float t=q.z/5.4;float h=max(abs(q.x)-1.7*sqrt(max(0.,1.-t*t*t*t)),max(abs(q.y-.5)-.8-.3*t*t,abs(q.z)-5.4))*.8;U(d,h,9.+float(i)*.1);U(d,bx(q-vec3(0,1.9,.8),vec3(1.15,.8,2.6))-.08,10.+float(i)*.1);U(d,cy(q-vec3(.5,3.2,2.2),.16,.8),5.);}else U(d,length(q)-7.,9.);}
 return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.98,.82,.60),vec3(.44,.62,.80),smoothstep(0.,.42,d.y));return mix(c,vec3(1.,.93,.86),smoothstep(.46,.64,fbm(d.xz/(d.y+.16)*vec2(.8,1.4)))*.75*smoothstep(.02,.15,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float sd=p.x<0.?0.:50.;
 if(m<1.5){vec2 g=p.xz*vec2(1.5,1.1);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g);a=mix(vec3(.50,.42,.38),vec3(.70,.60,.50),h21(floor(g)))*(.6+.4*smoothstep(0.,.14,min(min(f.x,1.-f.x),min(f.y,1.-f.y))));if(n.y<.5)a=vec3(.44,.32,.26);vec2 l=floor(p.xz*2.6);float lf=step(1.-.42*smoothstep(.35,.7,fbm(p.xz*.24)),h21(l+3.));a=mix(a,mix(vec3(.86,.34,.10),vec3(.94,.70,.18),h21(l)),lf*.9);walk=step(8.6,abs(p.x))*step(abs(p.x),19.);}
 else if(m<2.5){a=vec3(.20,.26,.22);wet=.60;vec2 r=vec2(vn(p.xz*vec2(1.2,3.)),vn(p.xz*vec2(1.2,3.)+7.))-.5;n=normalize(vec3(r.x*.10,1.,r.y*.10));vec2 l=floor(p.xz*2.2);if(h21(l)>.955){a=mix(vec3(.88,.40,.12),vec3(.95,.74,.24),h21(l+2.));wet=0.;}}
 else if(m<3.5)a=vec3(.74,.70,.62);
 else if(m<4.5){float k=floor((p.z-6.)/6.4+.5)+sd,z=p.z-6.-(k-sd)*6.4;vec3 b=h11(k+3.)<.35?vec3(.60,.26,.18):h11(k+3.)<.55?vec3(.36,.22,.20):h11(k+3.)<.75?vec3(.82,.70,.48):vec3(.46,.40,.36);vec2 g=vec2(p.z*1.8+.5*mod(floor(p.y*3.6),2.),p.y*3.6);a=b*(.84+.3*h21(floor(g)));if(abs(n.x)>.6){float H=9.+6.*h11(k+2.);vec2 w=vec2(mod(z+3.,2.)-1.,mod(p.y,3.2)-1.7);float o=max(abs(w.x)-.62,abs(w.y)-1.02);if(p.y<H-.3){if(o<0.)a=vec3(.95,.92,.84);if(o<-.10){a=vec3(.20,.26,.34)+.12*step(.5,h21(vec2(floor(p.y/3.2),k)+floor(z*.5)));if(h21(vec2(floor(p.y/3.2),k)+floor((z+3.)*.5))>.62){a=vec3(.98,.76,.36);em=vec3(.45,.28,.08);}if(min(abs(w.x),abs(w.y))<.05)a=vec3(.95,.92,.84),em=vec3(0);}}if(abs(p.y-H)<.18)a=vec3(.93,.89,.80);if(p.y<2.6&&abs(z)<.75)a=h11(k)<.5?vec3(.16,.34,.30):vec3(.62,.16,.14);}else if(n.y>.3)a=vec3(.52,.28,.20);}
 else if(m<5.5)a=vec3(.46,.24,.18);
 else if(m<6.5){vec2 g=vec2(p.x*.9+.5*mod(floor(p.y*1.7),2.),p.y*1.7);a=mix(vec3(.56,.42,.34),vec3(.74,.60,.46),h21(floor(g)));if(n.y>.8){walk=1.;}vec2 u=vec2(p.x/13.,(p.y-4.35+.0*p.x)/1.75)+.5;if(n.z<-.5&&max(abs(u.x-.5),abs(u.y-.5))<.5)a=mix(a,vec3(.96,.92,.80),.82*smoothstep(.35,.6,texture(TX,u).r));}
 else if(m<7.5)a=vec3(.30,.22,.18);else if(m<8.95)a=mix(mix(vec3(.72,.22,.10),vec3(.92,.52,.14),h11(m*100.)),vec3(.96,.78,.26),vn3(p*1.7)*.8)*(.72+.5*vn3(p*4.2));
 else if(m<9.05)a=vec3(.18,.32,.40);else if(m<9.15)a=vec3(.60,.18,.14);else if(m<9.5)a=vec3(.20,.34,.24);else a=mix(vec3(.88,.78,.56),vec3(.30,.40,.46),step(max(abs(mod(p.z,1.7)-.85)-.45,abs(p.y-.8)-.35),0.));}`});
/* 6. a chessboard at sundown: the words are inlaid in one long rank */
side5(6,{key:'chess',name:'The Chessboard',eye:[0,14,-15],dir:[.03,-.17,1],fl:1.02,sun:[-.78,.32,.36],sunC:[2.3,1.35,.78],skyC:[.46,.40,.58],gndC:[.24,.18,.20],fogC:[.92,.64,.50],fogD:.0030,far:84,shC:[.44,.38,.54],
 words:()=>stencil(['WRONG SQUARE'],1024,160,130),wordAt:[6,.0,45],signs:[31,32,33],
 pal:['#f0e8d8','#211c26','#b83a34','#d9a441','#4a5f8a','#8a4f6a','#e6c8a8','#5a4436'],troupe:['march'],props:[3,4,6,8,12,16,18,21,23,24,28],hats:[3,6,24,17,22,8,11,10],ein:{top:[.5,.5,.5]},rig:{far:420,shd:80,n:200},
 map:`const float C=8.;
float prof(vec3 p,float ty){float r=length(p.xz),y=p.y;float d=min(cy(p-vec3(0,.45,0),2.7,.45)-.1,cy(p-vec3(0,1.25,0),2.15,.3)-.12);float H=ty<.5?6.:ty<1.5?8.:ty<2.5?10.:13.;float s=mix(1.75,.95,smoothstep(1.4,H*.75,y))+.5*smoothstep(H*.86,H,y);d=min(d,max(r-s,max(1.-y,y-H))*.8);d=min(d,length(vec2(r-1.1,y-H+.6))-.34);
 if(ty<.5)d=min(d,length(p-vec3(0,H+1.1,0))-1.55);else if(ty<1.5){float a=atan(p.z,p.x);d=min(d,max(max(abs(r-1.35)-.42,abs(y-H-.8)-1.),-max(abs(fract(a*.955)-.5)*r*1.05-.32,H+.8-y)));d=min(d,cy(p-vec3(0,H+.2,0),1.7,.5));}
 else if(ty<2.5){d=min(d,max(ell(p-vec3(0,H+1.5,0),vec3(1.35,2.1,1.35)),-bx((p-vec3(.7,H+2.4,0))*mat3(.8,.6,0,-.6,.8,0,0,0,1),vec3(.9,.13,2.))));d=min(d,length(p-vec3(0,H+3.8,0))-.36);}
 else{d=min(d,cn(p-vec3(0,H,0),1.,1.75,2.1));d=min(d,ell(p-vec3(0,H+2.1,0),vec3(1.6,.7,1.6)));d=min(d,min(bx(p-vec3(0,H+3.7,0),vec3(.22,1.1,.22)),bx(p-vec3(0,H+3.9,0),vec3(.75,.22,.22))));}return d;}
float map(vec3 p){M=1.;float d=p.y;d=max(d,-9.);
 for(int i=0;i<10;i++){vec4 g=i==0?vec4(-2.,3.,0.,0.):i==1?vec4(2.,2.,0.,1.):i==2?vec4(-3.,6.,1.,1.):i==3?vec4(4.,7.,3.,0.):i==4?vec4(0.,8.,2.,1.):i==5?vec4(-5.,9.,3.,1.):i==6?vec4(5.,4.,1.,0.):i==7?vec4(-5.,4.,2.,0.):i==8?vec4(2.,10.,1.,0.):vec4(-2.,11.,0.,0.);vec3 q=p-vec3((g.x+.5)*C,0,(g.y+.5)*C);float r=length(q.xz);if(r<4.)U(d,prof(q,g.z),2.+g.w);else U(d,r-3.2,2.+g.w);}
 /* one has been knocked over */
 vec3 q=p-vec3(-11.,1.7,17.);q.xz*=rot(.5);q=vec3(q.y,q.x+3.,q.z);U(d,prof(q,0.),3.);
 float o=p.z-128.;U(d,max(p.y+.0,0.)+max(0.,-o)*.0+1e2,9.);return d;}
vec3 sky(vec3 d){float y=d.y;vec3 c=mix(vec3(1.05,.62,.34),vec3(.86,.50,.52),smoothstep(0.,.14,y));c=mix(c,vec3(.36,.36,.62),smoothstep(.12,.55,y));vec2 q=vec2(d.x/d.z*2.2,y*11.);float f=fbm(q+fbm(q*.7)*1.2);c=mix(c,vec3(1.1,.72,.50),smoothstep(.48,.62,f)*.8*smoothstep(.55,.1,y));c=mix(c,vec3(.52,.32,.46),smoothstep(.62,.74,f)*.7*smoothstep(.55,.1,y));float s=length(d.xy/d.z-vec2(-.60,.07));return c+vec3(1.2,.9,.5)*smoothstep(.075,.065,s)+vec3(.4,.2,.05)*exp(-s*5.);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){vec2 g=p.xz/C;float k=mod(floor(g.x)+floor(g.y),2.);float v=fbm(p.xz*vec2(.5,.16)+floor(g)*5.);a=k<.5?mix(vec3(.24,.13,.12),vec3(.40,.22,.17),v):mix(vec3(.86,.74,.56),vec3(.98,.90,.74),v);vec2 f=abs(fract(g)-.5);a*=1.-.5*smoothstep(.488,.498,max(f.x,f.y));walk=step(p.z,110.);wet=.10;
  vec2 u=vec2((p.x-6.)/40.,(p.z-44.)/6.4)+.5;if(max(abs(u.x-.5),abs(u.y-.5))<.5){float w=smoothstep(.35,.6,texture(TX,u).r);a=mix(a,k<.5?vec3(.70,.48,.34):vec3(.60,.42,.30),w);}}
 else if(m<2.5)a=mix(vec3(.90,.82,.66),vec3(1.,.95,.82),vn3(p*vec3(1.,.5,1.)));else a=mix(vec3(.16,.09,.10),vec3(.32,.16,.15),vn3(p*vec3(1.6,.4,1.6)));if(m>1.5)wet=.07;}`});
/* 7. inside a clock: the words are on the glass face, seen from behind */
side5(8,{key:'clock',name:'Inside the Clock',eye:[0,10,-15],dir:[.0,-.05,1],fl:1.0,sun:[-.46,.42,-.62],sunC:[2.1,1.62,1.02],skyC:[.52,.46,.48],gndC:[.36,.26,.18],fogC:[.72,.52,.34],fogD:.0028,far:66,shC:[.46,.40,.46],
 words:()=>stencil(['WRONG TIME'],1024,192,160),wordAt:[0,14.2,74],signs:[34,35,36],
 pal:['#b8862f','#6a2f2a','#e8dcc0','#38505a','#8a5a34','#42363e','#c96f3a','#7f8f7a'],troupe:['wind'],props:[3,8,13,14,15,17,18,19,21,23,27],hats:[3,2,17,22,9,23,5,24],ein:{top:[.5,.5,.5]},rig:{far:200,shd:22,n:210,step:.75},
 map:`float gear(vec3 p,float R,float n,float a,float w){p.xy*=rot(a);float r=length(p.xy),k=atan(p.y,p.x)*n/6.2832;float th=smoothstep(.16,.30,abs(fract(k)-.5));float d=max(r-R-.09*R*0.-min(.9,R*.16)*th,abs(p.z)-w);float s=floor(atan(p.y,p.x)/1.2566+.5)*1.2566;vec2 q=p.xy*rot(-s);d=max(d,-max(max(R*.28-r,r-R*.78),.12*R-abs(abs(atan(p.y,p.x)-s)-.628)*0.-abs(q.y)));d=max(d,-(r-R*.07));return min(d*.75,max(abs(r-R*.22)-R*.07,abs(p.z)-w-.35));}
float map(vec3 p){M=1.;float d=p.y;vec3 s=vec3(abs(p.x),p.yz);U(d,28.-s.x,2.);U(d,76.-p.z,3.);U(d,34.-p.y,2.);
 /* gears turning into one another */
 for(int i=0;i<8;i++){vec4 g=i==0?vec4(-18.,15.,58.,8.):i==1?vec4(-21.,3.5,48.,5.4):i==2?vec4(20.,8.,50.,7.2):i==3?vec4(17.,22.,60.,6.):i==4?vec4(-22.,12.,30.,5.6):i==5?vec4(23.,15.,34.,5.2):i==6?vec4(-14.,28.,64.,5.):vec4(24.,4.,20.,4.2);vec3 q=p-g.xyz;float D=max(length(q.xy)-g.w*1.2,abs(q.z)-1.4);if(D<1.){U(d,gear(q,g.w,floor(g.w*2.6),float(i)*.7,.55),4.+float(i)*.1);U(d,cy((q).xzy,g.w*.09,9.),5.);}else U(d,D,4.);}
 /* flat gears people can stand on */
 vec3 q=p-vec3(5.,.45,26.);float r=length(q.xz),k=atan(q.z,q.x)*26./6.2832;U(d,max(r-9.-.8*smoothstep(.16,.30,abs(fract(k)-.5)),abs(q.y)-.45)*.8,6.);U(d,cy(q-vec3(0,.7,0),1.4,.5),5.);q=p-vec3(-10.5,.3,14.);r=length(q.xz);k=atan(q.z,q.x)*18./6.2832;U(d,max(r-5.6-.7*smoothstep(.16,.30,abs(fract(k)-.5)),abs(q.y)-.3)*.8,6.2);
 /* the pendulum, a coiled spring, beams */
 q=p-vec3(1.,40.,62.);q.xy*=rot(-.34);U(d,cap(q,vec3(0),vec3(0,-27.,0),.22,.22),5.);U(d,ell(q-vec3(0,-28.5,0),vec3(3.1,3.1,.7)),7.);
 q=s-vec3(26.,0,12.);rp(q.z,16.,0.,4.);U(d,bx(q-vec3(0,17.,0),vec3(1.,17.,1.)),8.);q=p-vec3(0,31.,12.);rp(q.z,16.,0.,4.);U(d,bx(q,vec3(28.,1.1,1.)),8.);
 return d;}
vec3 sky(vec3 d){return vec3(.9,.7,.4);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=vn3(p*vec3(.6,1.2,.6));
 if(m<1.5){float b=floor(p.x/1.7);a=mix(vec3(.36,.22,.14),vec3(.60,.40,.24),fbm(vec2(p.x*2.+b*5.,p.z*.18)));a*=.6+.4*smoothstep(0.,.07,abs(fract(p.x/1.7)-.0));walk=step(p.z,68.)*step(abs(p.x),25.);}
 else if(m<2.5){vec2 g=vec2(p.z*.6+.5*mod(floor(p.y*1.1),2.),p.y*1.1);a=mix(vec3(.46,.30,.22),vec3(.62,.44,.32),h21(floor(g)))*.9;}
 else if(m<3.5){vec2 q=p.xy-vec2(0,15.);float r=length(q);a=vec3(.44,.30,.22);if(r<14.6){a=vec3(.98,.90,.66);em=vec3(.80,.62,.32)*(1.-.35*r/14.6)*(.85+.2*fbm(p.xy*.4));float an=atan(q.x,q.y),h=an*12./6.2832;float ink=0.;if(r>10.8&&r<13.3&&abs(fract(h+.5)-.5)*6.2832/12.*r<.5)ink=1.;if(abs(r-13.8)<.16||abs(r-10.3)<.10)ink=1.;if(r>13.6)ink=max(ink,step(.86,fract(an*60./6.2832)));vec2 w=q*rot(-.95);if(abs(w.x)<.40-.02*w.y&&w.y>-1.5&&w.y<7.)ink=1.;w=q*rot(2.2);if(abs(w.x)<.28&&w.y>-2.&&w.y<10.)ink=1.;if(r<.9)ink=1.;
   vec2 u=vec2(-p.x/15.,(p.y-11.0)/2.9)+.5;u.x=1.-u.x;if(max(abs(u.x-.5),abs(u.y-.5))<.5)ink=max(ink,smoothstep(.35,.6,texture(TX,u).r)*.8);a=mix(a,vec3(.14,.09,.08),ink);em*=1.-ink*.92;}else if(r<16.)a=vec3(.66,.46,.20);}
 else if(m<4.95){a=mix(vec3(.62,.40,.14),vec3(.88,.66,.28),h11(floor(m*10.)))*(.75+.4*v);if(h11(floor(m*10.)+3.)<.3)a=mix(vec3(.40,.42,.44),vec3(.60,.60,.58),v);wet=.10;}
 else if(m<5.5)a=vec3(.40,.38,.38);else if(m<6.5){a=mix(vec3(.60,.40,.18),vec3(.84,.62,.30),v);vec2 c=m<6.1?vec2(5.,26.):vec2(-10.5,14.);float r=length(p.xz-c);if(abs(fract(r*.45)-.5)<.06)a*=.6;walk=step(.8,n.y)*step(1.6,r);}
 else if(m<7.5){a=vec3(.94,.72,.28);wet=.2;}else a=mix(vec3(.26,.16,.11),vec3(.42,.28,.18),fbm(p.xy*vec2(1.,.3)+p.z));}`});
/* 8. a volcano at night: the words glow in the cracks */
side5(8,{key:'volcano',name:'The Volcano',eye:[0,12,-15],dir:[.02,-.08,1],fl:1.0,sun:[.42,.62,-.42],sunC:[.62,.60,.90],skyC:[.20,.18,.32],gndC:[.22,.10,.08],fogC:[.34,.16,.20],fogD:.0050,far:72,shC:[.50,.44,.58],
 words:()=>stencil(['TOO HOT'],1024,288,260),wordAt:[-17,.1,42],signs:[37,38,39],
 pal:['#d8c8b0','#c94a2a','#e8a83c','#5a6f8a','#7a3a5a','#a89a90','#3a5a5a','#e6d8b8'],troupe:['roast'],props:[1,7,9,12,17,18,19,21,24,10,22],hats:[14,15,16,7,23,13,9,10],ein:{top:[.5,.5,.5]},rig:{far:420,shd:30,step:.62,n:220,sn:26},
 lamps:`float riv(vec2 p){return abs(p.x-9.-7.*sin(p.y*.055+.4)-2.*sin(p.y*.17))-2.4-.8*vn(p*.4);}
const float LAMPK=.6;vec3 lamps(vec3 p,vec3 n){float r=max(riv(p.xz),0.);float s=dot(n,normalize(vec3((p.x>9.+7.*sin(p.z*.055+.4)?-1.:1.),.35,0.)));return vec3(1.9,.62,.16)*exp(-r*.13)*(.45+.55*max(s,0.))*smoothstep(120.,60.,p.z);}`,
 map:`float gr(vec2 p){float r=riv(p);float k=smoothstep(12.,17.,length((p-vec2(-17.,42.))*vec2(.95,1.9)));float h=1.5*(fbm(p*.16)-.45)*k+.5*abs(vn(p*.7)-.5)*k;h=mix(-1.,h,smoothstep(-.3,1.6,r));vec2 c=p-vec2(-6.,190.);float q=length(c);h+=smoothstep(130.,24.,q)*78.*pow(smoothstep(130.,18.,q),1.5)-smoothstep(20.,8.,q)*20.+smoothstep(130.,60.,q)*5.*abs(vn(vec2(atan(c.y,c.x)*9.,q*.03))-.5);return h;}
float map(vec3 p){M=1.;float d=(p.y-gr(p.xz))*(p.z>70.?.55:.8);if(riv(p.xz)<2.&&p.z<130.)U(d,p.y+.55,2.);
 /* black spires and boulders */
 for(int i=0;i<6;i++){vec3 c=i==0?vec3(-24.,20.,9.):i==1?vec3(27.,26.,11.):i==2?vec3(-31.,54.,14.):i==3?vec3(30.,60.,13.):i==4?vec3(23.,14.,5.):vec3(-9.,66.,7.);vec3 q=p-vec3(c.x,-1.,c.y);float r=length(q.xz);if(r<7.)U(d,(r-3.6*pow(max(0.,1.-q.y/c.z),.75)-.9*vn3(p*.9)+max(0.,q.y-c.z))*.6,3.);else U(d,r-5.,3.);}
 /* a stone bridge over the lava */
 vec3 q=p-vec3(9.+7.*sin(1.77+.4)+2.*sin(5.4),0,32.);float top=1.9-.03*q.x*q.x;U(d,max(max(q.y-top-.15*vn3(p*2.),top-1.1-q.y),max(abs(q.z)-1.9,abs(q.x)-7.5))*.8,4.);return d;}
vec3 sky(vec3 d){vec2 q=d.xy/d.z;vec3 c=mix(vec3(.62,.22,.18),vec3(.09,.08,.20),smoothstep(0.,.5,d.y));vec2 g=floor(q*80.);c+=vec3(.8,.75,.7)*step(.985,h21(g))*smoothstep(.4,.1,length(fract(q*80.)-.5))*smoothstep(.2,.5,d.y);vec2 u=q-vec2(-.045,.36);float w=.045+.42*max(u.y+.02,0.);float pl=smoothstep(1.,.35,abs(u.x+.12*u.y+.05*sin(u.y*14.))/w)*step(-.06,u.y);float f=fbm(q*vec2(7.,5.)+fbm(q*9.));c=mix(c,mix(vec3(.24,.16,.20),mix(vec3(1.2,.46,.14),vec3(.46,.24,.24),smoothstep(0.,.35,u.y)),f),pl*.92);c+=vec3(1.5,.55,.12)*exp(-length(u*vec2(1.,.8))*9.)*.8;return c;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){float v=fbm(p.xz*.6);a=mix(vec3(.15,.12,.14),vec3(.36,.29,.30),v);float r=riv(p.xz);float cr=smoothstep(.045,.0,abs(fbm(p.xz*.26+3.)-.5))*smoothstep(12.,1.,r);em=vec3(1.5,.42,.08)*cr*.8;walk=step(1.6,r)*step(p.z,82.);
  if(p.z>100.){float q=length(p.xz-vec2(-6.,190.));vec2 k=p.xz-vec2(-6.,190.);float an=atan(k.x,-k.y);float s=smoothstep(.055,.0,abs(an-.10+.13*sin(q*.06)))+smoothstep(.035,.0,abs(an+.42+.10*sin(q*.08)));em=vec3(1.7,.50,.09)*s*smoothstep(118.,60.,q);a*=.8;}
  vec2 u=(p.xz-vec2(-17.,42.))/vec2(25.,11.)+.5;u+=(vec2(vn(p.xz*1.4),vn(p.xz*1.4+5.))-.5)*.02;if(max(abs(u.x-.5),abs(u.y-.5))<.5){float w=smoothstep(.35,.62,texture(TX,u).r);em+=vec3(1.1,.30,.06)*w*(.35+.6*vn(p.xz*1.2));}}
 else if(m<2.5){vec2 q=p.xz*vec2(.5,.28);float f=fbm(q*1.6+fbm(q*2.)*1.6);a=vec3(.2,.05,.03);em=mix(vec3(.62,.10,.04),vec3(2.3,1.05,.22),smoothstep(.34,.62,f));WET=1.;em=mix(em,vec3(.12,.05,.05),smoothstep(.62,.70,f)*.8);}
 else if(m<3.5)a=mix(vec3(.13,.10,.13),vec3(.30,.24,.26),vn3(p*1.4));else{a=mix(vec3(.34,.28,.28),vec3(.54,.44,.40),h21(floor(p.xz*1.1)));walk=step(.8,n.y);}}`});

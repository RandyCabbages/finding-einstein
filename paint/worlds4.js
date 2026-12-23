/* Side trips: worlds he isn't in. Smaller crowds, a few people with signs, and one word hidden in the place itself. */
const SIDES=[];
Object.assign(TROUPE,{
 pick:(p)=>{p(-1.8,0,{pose:'bow',turn:.6,prop:1});p(-.6,.3,{pose:'bow',turn:-.5});p(.7,0,{pose:'kneel',turn:.7,hat:16});p(1.9,.2,{prop:10,pose:'walk',turn:-1.2})},
 scare:(p)=>{p(0,0,{hL:[-.62,1.44,0],hR:[.62,1.44,0],hat:1,exact:1,smile:8,skirt:0});p(-1.5,.5,{pose:'point',turn:1.3,kid:1});p(1.4,.6,{pose:'shrug',turn:-1.1});p(2.2,.1,{pose:'think',turn:-1.4})},
 parade:(p)=>{for(let i=0;i<5;i++)p(-2+i*.95,0,{turn:1.57,pose:'walk',hR:[.28,1.72,.12],hat:0,pat:9,skirt:0});p(3.0,0,{turn:1.57,prop:6,hat:23,skirt:0})},
 blind:(p)=>{p(0,0,{eyes:1,hL:[-.20,1.40,.55],hR:[.20,1.40,.55],turn:.4,pose:'walk'});p(-1.2,.4,{pose:'run',turn:-1.6,kid:1});p(1.2,.5,{pose:'crouch',turn:-1.2});p(.5,-1.3,{pose:'shrug',turn:3.0});p(-1.0,-1.0,{pose:'dance2',turn:.8,kid:1})},
 dig:(p)=>{p(-1.3,0,{prop:18,pose:'bow',turn:1.2,hat:14});p(0,.4,{pose:'kneel',turn:.2});p(1.3,.1,{pose:'shade',turn:-1.1});p(2.2,-.2,{prop:19,turn:-1.3})},
 echo:(p)=>{for(let i=0;i<3;i++)p(-1.1+i*.9,(i%2)*.3,{turn:2.7+i*.25,hL:[-.12,1.54,.24],hR:[.12,1.54,.24],smile:8,pitch:.12});p(1.9,.4,{turn:2.5,hR:[.22,1.62,.02],hp:.1,pitch:.2})},
 chain:(p)=>{for(let i=0;i<6;i++)p(-2.4+i*.95,.1*(i%2),{turn:i%2?.5:-.5,hL:[-.42,1.10,.28],hR:[.42,1.10,.28],prop:i==3?10:0,exact:1})},
 waltz:(p)=>{for(let i=0;i<3;i++){const x=-1.9+i*1.9,d=(i%2)*.6,a=.6+i;p(x-Math.sin(a)*.32,d-Math.cos(a)*.32,{turn:a,hL:[-.30,1.42,.42],hR:[.12,1.20,.50],exact:1,fem:false,skirt:0});p(x+Math.sin(a)*.32,d+Math.cos(a)*.32,{turn:a+3.14,hL:[-.12,1.36,.48],hR:[.30,1.42,.42],exact:1,fem:true,skirt:1})}},
 photo:(p)=>{p(.2,2.6,{prop:21,turn:3.14,pose:'crouch',py:.70});for(let i=0;i<4;i++)p(-1.2+i*.8,-.5,{pose:['hips','cheer','wave','cross'][i]});for(let i=0;i<3;i++)p(-.8+i*.8,.35,{pose:['kneel','knees','sit'][i],kid:i==1?1:0})}});
/* the tulip fields: the word is planted, and only reads from up here */
SIDES.push(world({side:1,key:'tulips',name:'The Tulip Fields',eye:[0,14,-16],dir:[.03,-.215,1],fl:1.05,sun:[-.55,.62,-.30],sunC:[2.1,1.85,1.35],skyC:[.44,.58,.80],gndC:[.24,.26,.16],fogC:[.80,.88,.94],fogD:.0030,far:70,shC:[.52,.58,.62],
 words:()=>stencil(['NOT HERE'],1024,256,230),wordAt:[17,.6,83],wordR:.13,signs:[0,1,2,3],near:[22,60],
 pal:['#f4efe0','#355f8c','#d9b23c','#7a4a2c','#c9523a','#5e7f56','#a9c4d6','#4a3f5c','#e7a58c'],crowd:125,troupe:['pick','scare'],props:[1,3,4,7,10,13,15,20,24,26,30,21],hats:[1,16,5,11,15,21,19,2,9],hatty:.5,ein:{top:[.40,.42,.50]},rig:{far:420,shd:42,step:.62,n:230},
 map:`const vec2 F=vec2(17.,15.);
bool wrd(vec2 p){vec2 u=vec2((p.x-3.)/28.,(p.y-64.)/38.);return max(abs(u.x-.5),abs(u.y-.5))<.5&&texture(TX,u).r>.5;}
vec2 fld(vec2 p){vec2 w=abs(p-vec2(17.,82.5));if(w.x<17.&&w.y<22.5)return vec2(min(15.5-w.x,21.2-w.y),.3);vec2 c=floor(p/F),q=p-(c+.5)*F;return vec2(min(F.x*.5-1.5-abs(q.x),F.y*.5-1.3-abs(q.y)),h21(c+vec2(3.,8.)));}
float mill(vec3 p,float a){float d=max(length(p.xz)-mix(3.2,1.9,clamp(p.y/11.,0.,1.)),max(p.y-11.,-p.y))*.9;d=min(d,ell(p-vec3(0,11.2,0),vec3(2.2,1.7,2.4)));d=min(d,max(cy(p-vec3(0,4.6,0),4.1,.12),3.9-length(p.xz)-1.3));vec3 q=p-vec3(0,11.2,-2.9);d=min(d,length(q)-.45);q.xy*=rot(a);float an=floor(atan(q.y,q.x)/1.5708+.5)*1.5708;q.xy*=rot(-an);q.xy=vec2(abs(q.x),q.y);d=min(d,bx(q-vec3(4.4,0,0),vec3(4.4,.11,.09)));vec3 s=q-vec3(5.2,.75,0);d=min(d,max(bx(s,vec3(3.5,.68,.05)),.045-min(abs(fract(s.x*1.4)-.5)/1.4,abs(fract(s.y*2.2)-.5)/2.2)));return d;}
float map(vec3 p){M=1.;float g=.10*sin(p.x*.3)*sin(p.z*.23)+smoothstep(130.,320.,p.z)*(fbm(p.xz*.02)*26.-4.);float d=p.y-g;
 vec2 f=fld(p.xz);float wat=abs(p.x+26.-2.*sin(p.z*.03))-3.2;d=max(d,-max(wat,-p.y-1.4));if(p.y<-.35&&wat<.5)U(d,p.y+.75,2.);
 if(p.z>11.&&p.z<150.&&wat>1.2){if(f.x>0.&&p.y<1.6){vec2 c=vec2(.56,.62);vec2 i=floor(p.xz/c);vec2 o=(h22(i)-.5)*.16;vec3 q=vec3(p.x-(i.x+.5)*c.x-o.x,p.y,p.z-(i.y+.5)*c.y-o.y);float h=.74+.20*h21(i+5.);U(d,min(ell(q-vec3(0,h,0),vec3(.17,.20,.17)),.6),3.);U(d,(p.y-.36-.16*vn(p.xz*5.))*.7,4.);}else U(d,max(-f.x*.7,p.y-1.2)+.12,3.);}
 vec3 m=p-vec3(-13.,0,62.);U(d,length(m.xz)<14.?mill(m,.35):length(m.xz)-12.,5.);m=p-vec3(46.,0,96.);U(d,length(m.xz)<14.?mill(m,.95):length(m.xz)-12.,5.2);m=p-vec3(-46.,0,120.);U(d,length(m.xz)<14.?mill(m,.05):length(m.xz)-12.,5.4);
 m=p-vec3(33.,0,54.);float hs=bx(m-vec3(0,1.8,0),vec3(5.,1.8,3.4));hs=min(hs,max(dot(vec2(abs(m.z),m.y-3.4),vec2(.68,.73))-2.7,max(abs(m.x)-5.3,3.3-m.y)));hs=min(hs,bx(m-vec3(3.,6.6,1.),vec3(.5,1.6,.5)));U(d,hs,6.);
 /* poplars along the far road */
 m=p-vec3(0,0,136.);float k=rp(m.x,7.,-22.,22.);float H=9.+4.*h11(k);U(d,(ell(m-vec3(0,H*.55,0),vec3(1.5,H*.55,1.5))-.5*vn3(p*1.2)+.1)*.7,7.);return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.90,.93,.90),vec3(.22,.50,.86),smoothstep(0.,.42,d.y));vec2 q=d.xz/(d.y+.14);float n=fbm(q*.75+fbm(q*1.6)*.7),n2=fbm(q*.75+.12+fbm(q*1.6)*.7);return mix(c,mix(vec3(.70,.74,.84),vec3(1.08,1.04,.96),clamp(.6+(n-n2)*4.,0.,1.)),smoothstep(.47,.62,n)*smoothstep(.0,.08,d.y));}
vec3 tul(float h){h*=7.;return h<1.?vec3(.86,.12,.10):h<2.?vec3(.96,.72,.12):h<3.?vec3(.90,.36,.55):h<4.?vec3(.95,.90,.82):h<5.?vec3(.50,.16,.46):h<6.?vec3(.95,.44,.12):vec3(.78,.10,.26);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.7);
 if(m<1.5){a=mix(vec3(.40,.52,.20),vec3(.66,.68,.30),v);float f=fld(p.xz).x;if(p.z>11.&&p.z<150.)a=mix(vec3(.72,.58,.40),a,smoothstep(.35,.6,fbm(p.xz*.5+4.)));walk=step(p.y,.5)*step(-.4,p.y)*step(p.z,f<0.||p.z<11.?120.:0.)*step(1.2,abs(p.x+26.-2.*sin(p.z*.03))-3.2);}
 else if(m<2.5){a=vec3(.16,.32,.38);wet=.62;n=normalize(vec3((vn(p.xz*vec2(3.,1.))-.5)*.10,1.,(vn(p.xz*vec2(3.,1.)+7.)-.5)*.10));}
 else if(m<3.5){vec2 c=floor(p.xz/F);float k=h21(c+vec2(3.,8.));a=tul(k);if(mod(floor(p.x/2.24),4.)<1.)a=tul(fract(k+.37));if(max(abs(p.x-17.)-17.,abs(p.z-82.5)-22.5)<0.)a=wrd(p.xz)?vec3(.98,.70,.66):vec3(.86,.24,.34);a*=.78+.45*h21(floor(p.xz/vec2(.56,.62)));a*=.65+.45*smoothstep(.55,1.,p.y);}
 else if(m<4.5)a=mix(vec3(.16,.34,.14),vec3(.40,.56,.22),vn(p.xz*6.));
 else if(m<5.9){a=p.y>9.8?vec3(.34,.24,.20):m<5.1?vec3(.86,.80,.68):m<5.3?vec3(.56,.30,.22):vec3(.40,.48,.44);a*=.86+.22*vn(vec2(p.y*3.,p.x*3.));if(abs(n.z)>.8&&p.y>2.&&p.y<20.&&t>1.)a*=1.;}
 else if(m<6.5){a=n.y>.4?vec3(.70,.34,.22)*(.8+.3*step(.5,fract(p.y*2.4))):vec3(.92,.88,.80);vec2 w=vec2(mod(p.x-33.+5.,2.5)-1.25,p.y-1.7);if(n.z<-.7)a=mix(a,vec3(.18,.30,.40),step(max(abs(w.x)-.42,abs(w.y)-.6),0.));}
 else a=mix(vec3(.18,.34,.18),vec3(.46,.54,.22),vn3(p*1.4));}`}));
/* a bedroom floor, seen by someone two inches tall: the word is in the blocks */
SIDES.push(world({side:1,key:'toys',name:'The Bedroom Floor',eye:[1,10,-15],dir:[-.03,-.15,1],fl:1.02,sun:[.62,.60,-.42],sunC:[2.3,1.75,1.12],skyC:[.48,.46,.54],gndC:[.36,.26,.20],fogC:[.88,.78,.70],fogD:.0032,far:75,shC:[.56,.50,.56],
 words:()=>stencil(['N','O','P','E','K','3','A','&'],128,128,112),wordAt:[-42.7,2.2,66],wordR:.13,signs:[4,5,6,7],near:[22,52],
 pal:['#e04b3a','#3f7fc0','#f0c03c','#f7efe0','#4f9d69','#e98fae','#7c5bb0','#f08a3c','#2f3f66'],crowd:135,troupe:['parade','blind'],props:[2,3,4,5,7,12,15,16,17,24,25,28,27],hats:[3,4,6,7,8,10,12,17,18,20,22,24],hatty:.5,ein:{top:[.45,.30,.26]},rig:{far:330,shd:60,n:200},
 map:`float blk(vec3 p,float s){return bx(p,vec3(s-.22))-.22;}
vec4 B(int i){return i==0?vec4(-51.,2.,66.,.16):i==1?vec4(-45.2,2.,68.4,-.20):i==2?vec4(-39.6,2.,65.8,.10):i==3?vec4(-34.4,2.,67.8,-.28):i==4?vec4(17.,2.6,27.,.5):i==5?vec4(-15.,2.4,24.,-.35):vec4(16.4,7.7,27.4,.15);}
float bs(int i){return i<4?2.:i==4?2.6:i==5?2.4:2.5;}
float car(vec3 p,float e){float d=bx(p-vec3(0,1.5,0),vec3(1.3,.9,2.1))-.12;if(e>.5){d=min(d,cy((p-vec3(0,2.3,-.7)).xzy,1.05,1.7));d=min(d,cy(p-vec3(0,4.,-1.7),.42,.8));d=min(d,bx(p-vec3(0,3.,1.3),vec3(1.4,1.5,.9))-.1);}else d=max(d,-bx(p-vec3(0,2.4,0),vec3(1.05,.9,1.8)));vec3 w=vec3(abs(p.x)-1.45,p.y-.75,abs(p.z)-1.3);d=min(d,cy(w.yxz,.72,.16));return d;}
float map(vec3 p){M=1.;float d=p.y;float rg=max(length((p.xz-vec2(2.,24.))*vec2(1.,1.25))-19.,abs(p.y)-.16);U(d,rg,2.);
 for(int i=0;i<7;i++){vec4 b=B(i);vec3 q=p-b.xyz;float s=bs(i);if(length(q)<s*2.+2.){q.xz*=rot(b.w);U(d,blk(q,s),10.+float(i));}else U(d,length(q)-s*1.8,10.+float(i));}
 /* a wooden train going round the rug */
 for(int i=0;i<4;i++){float a=-.55-float(i)*.235;vec3 q=p-vec3(2.+24.*sin(a),0.,24.+19.*cos(a));if(length(q)<7.){q.xz*=rot(a+1.45);q=q.xyz;U(d,car(vec3(q.x,q.y,q.z),float(i==0)),20.+float(i));}else U(d,length(q)-5.,20.);}
 /* stacking rings, a ball, a top, crayons */
 vec3 q=p-vec3(27.,0,50.);for(int i=0;i<5;i++){float f=float(i);U(d,length(vec2(length(q.xz)-3.6+.55*f,q.y-1.1-f*1.75))-1.05,30.+f);}U(d,min(cap(q,vec3(0),vec3(0,10.,0),.7,.6),length(q-vec3(0,10.6,0))-1.2),36.);
 U(d,length(p-vec3(-2.,4.6,66.))-4.6,37.);
 q=p-vec3(9.,.55,12.);q.xz*=rot(.9);U(d,max(cy(q.xzy.xzy.yxz,.55,3.6),-9.),38.);U(d,cap(q,vec3(3.6,0,0),vec3(4.5,0,0),.42,.10),38.);q=p-vec3(-11.5,.55,13.5);q.xz*=rot(-.4);U(d,cy(q.yxz,.55,3.2),39.);U(d,cap(q,vec3(3.2,0,0),vec3(4.1,0,0),.42,.10),39.);
 /* the bed, its blanket hanging down, and the wall */
 float bl=bx(p-vec3(30.,20.,104.),vec3(44.,9.+.8*sin(p.x*.7)+.4*sin(p.x*1.9),16.-.6*sin(p.x*.9)))-.6;U(d,bl*.7,40.);U(d,bx(p-vec3(-12.,8.,90.),vec3(1.6,9.,1.6)),41.);
 U(d,140.-p.z,42.);U(d,bx(p-vec3(0,2.5,139.),vec3(160.,2.5,1.)),43.);return d;}
vec3 sky(vec3 d){return vec3(.93,.84,.74);}
vec3 cl(float i){i=mod(i,6.);return i<1.?vec3(.86,.22,.17):i<2.?vec3(.96,.74,.20):i<3.?vec3(.20,.46,.74):i<4.?vec3(.30,.62,.36):i<5.?vec3(.93,.50,.18):vec3(.52,.32,.66);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){float b=floor(p.x/5.);float g=fbm(vec2(p.x*1.4+b*7.,p.z*.09));a=mix(vec3(.60,.38,.22),vec3(.82,.58,.36),g+.25*(h11(b)-.5));a*=smoothstep(0.,.10,abs(fract(p.x/5.)-.0))*.3+.7;float e=mod(p.z+h11(b)*30.,34.);a*=smoothstep(.0,.2,e)*.3+.7;walk=step(p.z,86.);wet=.05;}
 else if(m<2.5){vec2 u=(p.xz-vec2(2.,24.))*vec2(1.,1.25);float r=length(u);float an=atan(u.y,u.x);a=r>17.6?vec3(.94,.88,.76):r>14.?vec3(.22,.40,.58):r>13.2?vec3(.95,.80,.42):r>7.?mix(vec3(.78,.28,.24),vec3(.95,.86,.70),step(.6,sin(an*12.+r*1.2))):r>6.2?vec3(.94,.88,.76):vec3(.26,.50,.46);a*=.82+.25*vn(p.xz*vec2(6.,6.));walk=1.;}
 else if(m<19.){int i=int(m-9.5);vec4 b=B(i);float s=bs(i);vec3 q=p-b.xyz,k=n;q.xz*=rot(b.w);k.xz*=rot(b.w);vec2 u=abs(k.z)>.7?vec2(q.x,q.y):abs(k.x)>.7?vec2(q.z*-sign(k.x),q.y):q.xz;u=u/(2.*s)+.5;vec3 c=cl(float(i)*1.+float(i>3));a=vec3(.90,.76,.54)*(.85+.2*vn(vec2(q.x*1.,q.y*8.)));float ed=max(abs(u.x-.5),abs(u.y-.5));a=mix(a,c,step(.40,ed)*step(ed,.46));float L=abs(k.z)>.7?float(i):mod(float(i)*3.+(abs(k.x)>.7?5.:6.),4.)+4.;if(i>3&&abs(k.z)>.7)L=float(i);if(L>7.)L=7.;if(ed<.38){float w=texture(TX,vec2((L+clamp((u.x-.5)/.76+.5,0.,1.))/8.,clamp((u.y-.5)/.76+.5,0.,1.))).r;a=mix(a,c,smoothstep(.4,.6,w));}walk=0.;}
 else if(m<29.){float i=m-20.;a=p.y<1.5&&n.y<.5?vec3(.90,.72,.44):cl(i*1.+2.);a*=.9+.15*vn(p.xy*3.);}
 else if(m<35.5)a=cl(m-30.);else if(m<36.5)a=vec3(.92,.76,.50);else if(m<37.5){vec3 q=normalize(p-vec3(-2.,4.6,66.));a=abs(q.y+.3*q.x)<.22?vec3(.96,.92,.84):q.y+.3*q.x>0.?vec3(.84,.24,.22):vec3(.22,.42,.70);}
 else if(m<38.5)a=vec3(.30,.60,.34);else if(m<39.5)a=vec3(.58,.28,.62);else if(m<40.5){a=mix(vec3(.36,.50,.66),vec3(.92,.88,.80),step(.5,fract(p.x*.12))*.5+step(.5,fract(p.y*.12))*.5);a*=.8+.3*vn(p.xy*2.);}
 else if(m<41.5)a=vec3(.46,.28,.18);else if(m<42.5)a=mix(vec3(.74,.80,.72),vec3(.86,.88,.78),step(.5,fract(p.x*.07)));else a=vec3(.94,.92,.86);}`}));
/* a crystal cave: the word glows on the far wall */
SIDES.push(world({side:1,key:'cave',name:'The Crystal Cave',eye:[0,8,-15],dir:[.02,-.10,1],fl:.98,sun:[.20,.90,-.38],sunC:[1.15,1.05,1.30],skyC:[.32,.34,.58],gndC:[.24,.18,.32],fogC:[.18,.17,.38],fogD:.0065,far:62,shC:[.58,.56,.70],
 words:()=>stencil(["HE'S NOT\nDOWN HERE"],1024,512,190),wordAt:[-13,17,74],wordR:.12,signs:[8,9,10,11],near:[20,46],
 pal:['#e8c05a','#c96a3c','#d8d2e6','#5f86b8','#8a4f86','#4d8f86','#e6e0cf','#a03c3c','#6a5a8c'],crowd:115,troupe:['dig','echo','chain'],props:[8,9,13,14,17,18,19,21,27,11],hats:[14,14,4,5,13,23,10,24,12],hatty:.6,ein:{top:[.50,.46,.60]},rig:{far:170,shd:12,sn:18,step:.62,n:210},
 lamps:`const float LAMPK=.55;vec3 cpos(int i){return i==0?vec3(-15.,3.,18.):i==1?vec3(14.,4.,27.):i==2?vec3(-17.,4.,42.):i==3?vec3(19.,5.,52.):vec3(2.,3.,64.);}vec3 ccol(int i){return i==0?vec3(.30,.95,1.):i==1?vec3(1.,.42,.80):i==2?vec3(1.,.72,.28):i==3?vec3(.45,.62,1.):vec3(.45,1.,.66);}
vec3 lamps(vec3 p,vec3 n){vec3 s=vec3(0);for(int i=0;i<5;i++){vec3 l=cpos(i)+vec3(0,2.5,0)-p;float q=dot(l,l);s+=ccol(i)*52.*(max(dot(n,l)/sqrt(q),0.)*.75+.25)/(22.+q);}return s;}`,
 fogc:'vec3 fogc(vec3 d){return mix(vec3(.12,.16,.30),vec3(.24,.14,.32),smoothstep(-.4,.4,d.x));}',
 map:`float hexp(vec3 p,vec3 dir,float L,float r){vec3 w=normalize(dir),u=normalize(cross(w,vec3(.1,.2,1.))),v=cross(w,u);vec3 q=vec3(dot(p,u),dot(p,w),dot(p,v));vec2 k=abs(q.xz);float h=max(k.x*.866+k.y*.5,k.y)-r*mix(1.,.82,clamp(q.y/L,0.,1.));return max(h,(q.y-L+max(k.x*.866+k.y*.5,k.y)*1.3)*.62);}
float map(vec3 p){M=1.;float n=fbm(p.xz*.16)*1.;float lk=length((p.xz-vec2(8.,42.))*vec2(1.,.8))-9.5+2.*vn(p.xz*.3);float d=p.y-.5*n+1.5*smoothstep(1.5,-1.5,lk);if(p.y<1.)U(d,p.y+.25+step(1.8,lk)*2.,2.);
 float rk=vn3(p*.16)*7.+vn3(p*.42)*2.4+vn3(p*1.3)*.5;vec3 q=p-vec3(0,2.,30.);float in_=1.-length(q/vec3(33.,32.,80.));float wl=in_*26.-rk+5.;wl=min(wl,(78.-p.z)-rk*.35*smoothstep(0.,1.,length((p.xy-vec2(-13.,17.))/vec2(15.,7.))-.4));U(d,wl*.62,3.);
 /* teeth from the roof */
 q=p;q.x+=3.;float a=rp(q.x,9.,-3.,3.);q.z-=20.;float b=rp(q.z,11.,0.,4.);float h=h21(vec2(a,b)+3.);q.xz+=(h22(vec2(a,b))-.5)*4.;float L=7.+11.*h;float ty=29.-.04*a*a*20.;U(d,max(length(q.xz)-1.9*clamp((q.y-ty+L)/L,0.,1.)-.18*sin(q.y*2.),ty-L-q.y)*.6,3.);
 for(int i=0;i<5;i++){vec3 c=p-cpos(i)+vec3(0,cpos(i).y+.6,0);float D=length(c-vec3(0,3.5,0));if(D<11.){float e=hexp(c,vec3(.05,1.,.0),8.6,1.25);e=min(e,hexp(c-vec3(.8,0,-.3),vec3(.55,1.,-.2),6.2,.9));e=min(e,hexp(c-vec3(-.8,0,-.2),vec3(-.62,1.,-.1),5.6,.95));e=min(e,hexp(c-vec3(.1,0,-.9),vec3(.12,1.,-.75),4.2,.7));e=min(e,hexp(c-vec3(-.4,0,.6),vec3(-.25,1.,.7),5.,.7));U(d,e*.8,10.+float(i));}else U(d,D-9.5,10.+float(i));}
 return d;}
vec3 sky(vec3 d){return vec3(.10,.10,.22);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){a=mix(vec3(.36,.32,.42),vec3(.60,.52,.54),fbm(p.xz*.5));a*=.8+.3*vn(p.xz*3.);float lk=length((p.xz-vec2(8.,42.))*vec2(1.,.8))-9.5+2.*vn(p.xz*.3);walk=step(2.2,lk)*step(p.z,66.);}
 else if(m<2.5){a=vec3(.06,.16,.24);wet=.80;n=normalize(vec3((vn(p.xz*1.6)-.5)*.05,1.,(vn(p.xz*1.6+5.)-.5)*.05));}
 else if(m<3.5){a=mix(vec3(.28,.25,.38),vec3(.52,.44,.52),fbm(p.xy*.3+p.z*.1));a*=.75+.5*smoothstep(.3,.7,vn(vec2(p.y*1.4+fbm(p.xz*.2)*6.,1.)));float gl=smoothstep(.80,.92,vn3(p*3.2));vec3 vc=ccol(int(mod(floor(p.x*.1)+floor(p.y*.12)+20.,5.)));em=gl*vc*.75+vc*.42*smoothstep(.035,.0,abs(vn3(p*.42+7.)-.5))*smoothstep(.35,.7,vn3(p*.23));
  vec2 u=(p.xy-vec2(-13.,17.))/vec2(15.,7.5)+.5;if(p.z>60.&&max(abs(u.x-.5),abs(u.y-.5))<.5){float w=texture(TX,u).r;em+=vec3(.24,.62,.50)*smoothstep(.35,.65,w)*(.55+.5*vn(p.xy*1.5));}}
 else{int i=int(m-9.5);vec3 c=ccol(i);float f=pow(1.-abs(n.z),1.);a=c*.5+.15;em=c*(.42+.65*f*vn3(p*1.1)+.20*step(.5,fract(p.y*.8+p.x*.5)));}}`}));
/* the white town: the word is hanging out to dry */
SIDES.push(world({side:1,key:'white',name:'The White Town',eye:[0,9.5,-15],dir:[.0,-.06,1],fl:1.0,sun:[-.50,.66,-.42],sunC:[1.75,1.52,1.14],skyC:[.34,.46,.72],gndC:[.36,.32,.27],fogC:[.72,.84,.96],fogD:.0030,far:75,shC:[.54,.60,.78],
 words:()=>stencil(['N','O','T','H','E','R','E','!'],128,128,120),wordAt:[0,16.4,56],wordR:.09,signs:[12,13,14,15],near:[20,52],
 pal:['#2f62a8','#f2c14a','#c94f3a','#f6e9d2','#6d8f5a','#d98aa0','#3c3f5e','#e08a4a','#8fb8c8'],crowd:120,troupe:['waltz','photo'],props:[1,3,5,9,10,14,16,20,22,23,24,28,30],hats:[1,2,9,11,15,16,17,19,21,10,22],hatty:.5,ein:{top:[.70,.72,.76]},rig:{far:260,shd:46,n:200},
 map:`float gy(float z){return max(0.,floor((z-24.)/2.6)+1.)*.62*step(z,75.)+12.4*step(75.,z);}
float map(vec3 p){M=1.;float k0=floor((p.z-24.)/2.6);float d=p.y-gy(p.z);d=min(d,length(max(vec2(gy(p.z+1.3)-p.y,0.),0.))+1e3);float nx=24.+(k0+1.)*2.6;if(p.z>18.&&p.z<75.)d=min(d,max(nx-p.z,.02)+step(gy(p.z+2.6)+.01,p.y)*1e3);
 vec3 s=vec3(abs(p.x),p.yz);float sd=p.x<0.?0.:40.;
 for(int L=0;L<2;L++){float f=float(L);vec3 r0=s-vec3(12.4+f*8.5,0,14.);float k0=rp(r0.z,7.6,0.,9.),sg0=r0.z<0.?-1.:1.;for(int J=0;J<2;J++){float kj=k0+float(J)*sg0;if(kj<0.||kj>9.)continue;vec3 r=r0;r.z-=float(J)*sg0*7.6;float k=kj+sd+f*90.;float b=gy(kj<1.?0.:14.+kj*7.6-4.);float H=b+5.+f*5.5+4.6*h11(k+1.);r.x-=4.2+.9*h11(k+6.);float e=bx(r-vec3(0,H*.5,0),vec3(4.2,H*.5,3.78))-.10;float ty=h11(k+12.);vec3 q=r-vec3(0,H,0);
  if(ty<.30){U(d,max(length(q-vec3(0,.6,0))-2.7,-q.y),4.);e=min(e,cy(q-vec3(0,.3,0),2.85,.5));U(d,cap(q,vec3(0,3.2,0),vec3(0,4.3,0),.10,.05),5.);}else if(ty<.62){e=min(e,bx(q-vec3(1.,1.3,.6),vec3(2.2,1.3,2.2))-.08);}else e=max(e,-bx(q,vec3(3.8,.7,3.4)));
  U(d,e,2.+f*.1);}}
 /* flowers spilling over the walls */
 vec3 r=s-vec3(12.5,0,17.8);float k=rp(r.z,7.6,0.,7.)+sd;if(h11(k+31.)<.6){float y=gy(14.+3.8+(k-sd)*7.6)+3.+2.*h11(k);U(d,(ell(r-vec3(0,y,0),vec3(1.2,1.9,1.5))-.5*vn3(p*2.6)+.15)*.6,6.);U(d,cy(r-vec3(-.7,y-3.,0),.5,.55),7.);}
 /* washing lines from house to house */
 r=p-vec3(0,0,33.);k=rp(r.z,11.5,0.,3.);float y=gy(33.+k*11.5)+7.6+.5*k;float sg=.018*r.x*r.x;U(d,max(length(vec2(r.y-y-sg,r.z))-.035,abs(r.x)-12.9)*.8,5.);
 if(k<1.5||k>2.5){vec3 q=r;float c=rp(q.x,2.1,-5.,5.);float w=.55+.3*h11(c+k*9.),h=.75+.45*h11(c*3.+k);float yy=y+.018*c*c*4.41-h;q.z-=.10*sin(q.x*3.+q.y*1.6+c);U(d,bx(q-vec3(0,yy,0),vec3(w,h,.03))*.75,8.);}
 else{vec3 q=r;float c=rp(q.x,1.95,-4.,3.);q.x-=.0;float yy=y+.018*c*c*3.8-1.05;q.z-=.07*sin(q.x*3.+q.y*2.+c);U(d,bx(q-vec3(0,yy,0),vec3(.84,1.0,.03))*.75,9.);}
 /* a bell arch at the top of the steps */
 r=p-vec3(0,12.4,84.);float ar=max(bx(r-vec3(0,6.,0),vec3(6.5,6.,1.2)),-min(max(abs(r.x)-2.4,r.y-5.),length(r.xy-vec2(0,5.))-2.4));vec3 q=r;q.x=abs(q.x)-3.2;ar=min(ar,bx(q-vec3(0,14.5,0),vec3(.7,2.6,.9)));ar=min(ar,bx(r-vec3(0,17.6,0),vec3(4.4,.6,1.1)));U(d,ar,2.);U(d,ell(r-vec3(0,14.6,0),vec3(1.1,1.3,1.1)),10.);U(d,length(r-vec3(0,18.2,0))-1.7,4.);return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.62,.80,.95),vec3(.10,.30,.74),smoothstep(-.02,.55,d.y));vec2 q=d.xz/(d.y+.2);return mix(c,vec3(1.,.98,.94),smoothstep(.60,.78,fbm(q*vec2(1.6,.5)+2.))*.7*smoothstep(.03,.2,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float sd=p.x<0.?0.:40.;
 if(m<1.5){vec2 s=p.xz*.62;s.x+=.35*floor(s.y);vec2 i=floor(s+.35*vec2(vn(p.xz*.7),vn(p.xz*.7+5.))),f=fract(s+.35*vec2(vn(p.xz*.7),vn(p.xz*.7+5.)));a=mix(vec3(.70,.66,.60),vec3(.88,.84,.76),h21(i));a=mix(vec3(.97,.96,.92),a,smoothstep(.0,.09,min(min(f.x,1.-f.x),min(f.y,1.-f.y))));if(n.y<.5)a=vec3(.93,.92,.88);walk=step(abs(p.x),11.7);}
 else if(m<3.){a=vec3(.96,.95,.91)*(.92+.10*fbm(p.zy*.8));float k=floor((p.z-14.)/7.6+.5);float z=p.z-14.-k*7.6;if(abs(n.z)>.7){z=mod(abs(p.x)-13.,8.5)-4.2;k+=17.;}if(abs(n.y)<.5&&p.z<82.){vec2 w=vec2(abs(z)-1.9,mod(p.y+k*1.3,3.7)-1.9);float g=max(abs(w.x)-.62,abs(w.y)-.92);vec3 b=h11(k+sd+2.)<.6?vec3(.14,.36,.68):vec3(.20,.52,.50);a=mix(a,b,step(g,.0));if(max(abs(w.x)-.36,abs(w.y)-.68)<0.)a=vec3(.12,.18,.28)+.25*step(.0,-abs(w.x)+.03)+.25*step(0.,-abs(w.y)+.03);}if(n.y>.7)a=vec3(.90,.84,.74);}
 else if(m<4.5)a=vec3(.12,.34,.70)*(.9+.15*vn(p.xy*2.));else if(m<5.5)a=vec3(.30,.26,.26);
 else if(m<6.5)a=mix(vec3(.80,.16,.46),vec3(.96,.46,.66),vn3(p*4.))*mix(1.,.0,0.)*(.7+.5*vn3(p*7.));if(m>5.5&&m<6.5&&vn3(p*2.2+4.)>.62)a=vec3(.26,.46,.22);
 if(m>6.5&&m<7.5)a=vec3(.76,.42,.26);
 if(m>7.5&&m<8.5){float c=floor(p.x/2.1+.5)+floor((p.z-33.)/11.5+.5)*7.;float h=h11(c+3.);a=h<.2?vec3(.90,.36,.26):h<.4?vec3(.96,.80,.36):h<.6?vec3(.40,.62,.80):h<.8?vec3(.94,.92,.86):vec3(.62,.44,.66);if(h11(c+9.)<.45)a=mix(a,vec3(.97,.94,.88),step(0.,sin(p.y*7.)));}
 if(m>8.5&&m<9.5){float c=floor(p.x/1.95+.5);float x=p.x-c*1.95;float y=gy(56.)+7.6+1.+.018*c*c*3.8-1.05;float L=c+4.;a=h11(c+2.)<.5?vec3(.97,.95,.88):vec3(.90,.92,.95);float id=L<2.5?L:L-1.;if(abs(L-3.)>.5&&L<7.5){float w=texture(TX,vec2((id+clamp(x/1.5+.5,.02,.98))/8.,clamp((p.y-y)/1.7+.5,.0,1.))).r;a=mix(a,vec3(.16,.32,.62),smoothstep(.4,.6,w));}else a=vec3(.86,.34,.28);}
 if(m>9.5)a=vec3(.70,.50,.22);}`}));

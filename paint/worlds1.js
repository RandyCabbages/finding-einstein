/* Shared light and marching for the built places; each world supplies shapes, colours and sky. */
const RIG=(o)=>`
const float FAR=${(o.far||240).toFixed(1)},SHD=${(o.shd||40).toFixed(1)},STEP=${(o.step||.8).toFixed(2)};
float M;void U(inout float d,float e,float m){if(e<d){d=e;M=m;}}
float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float cy(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float cn(vec3 p,float r1,float r2,float h){float t=clamp(p.y/h,0.,1.);return max((length(p.xz)-mix(r1,r2,t))*.85,max(p.y-h,-p.y));}
float rp(inout float x,float c,float a,float b){float k=clamp(floor(x/c+.5),a,b);x-=k*c;return k;}
${o.map}
void scene(vec3 ro,vec3 rd,out vec3 col,out float t,out float line,out float walk,out float light){col=vec3(0);t=FAR;line=.48;walk=0.;light=1.;vec3 thr=vec3(1),O=ro,r=rd;
 for(int b=min(0,int(ro.x+999.));b<2;b++){float u=.05,d;int i=0;for(;i<${o.n||190};i++){d=map(O+r*u);if(d<.0009*u/max(1.,Z*.5)+.0004||u>FAR)break;u+=d*STEP;}
  if(u>FAR||(i>=${o.n||190}&&d>.0025*u)){col+=thr*sky(r);break;}
  vec3 p=O+r*u;float m=M;float e=max(.004,u*.0009/max(1.,Z*.4));vec3 n=vec3(0);for(int j=min(0,int(u));j<4;j++){vec3 v=j==0?vec3(1,-1,-1):j==1?vec3(-1,-1,1):j==2?vec3(-1,1,-1):vec3(1);n+=v*map(p+v*e);}n=normalize(n);vec3 gn=n;
  float sh=1.,ao=1.,h=.06;for(int j=0;j<${(o.sn||44)+4};j++){bool A=j<4;float k=.12+.35*float(j)*float(j)*.35;vec3 q=A?p+n*k:p+n*.04+SUN*h;float s=map(q);if(A)ao-=max(k-s,0.)/k*.21;else{sh=min(sh,9.*s/h);h+=clamp(s*.8,.05,3.);if(sh<.01||h>SHD)break;}}sh=clamp(sh,0.,1.);ao=clamp(ao,.12,1.);
  vec3 a=vec3(.7),em=vec3(0);float w=0.,wet=0.;mat(p,n,m,u,a,w,em,wet);vec3 lp=lamps(p,n);
  vec3 c=a*(sunC*max(dot(n,SUN),0.)*sh+mix(gndC,skyC,.5+.5*n.y)*ao+lp*ao)+em;
  float f=1.-exp(-u*fogD);c=mix(c,fogc(r),f);
  if(b==0){t=u;WET=max(WET,wet);walk=w*step(.8,gn.y);light=sh+LAMPK*dot(lp,vec3(.4));line=.04+.2*fract(m*.137)+.16*log(1.+u)/6.;}
  col+=thr*c*(1.-wet);if(wet<.02)break;thr*=wet*mix(vec3(1),a*1.6,.35);O=p+n*.06;r=reflect(r,n);r.y=abs(r.y);}
 post(col,rd,t);}`;
const DEF={lamps:'const float LAMPK=0.;vec3 lamps(vec3 p,vec3 n){return vec3(0);}',fogc:'vec3 fogc(vec3 d){return mix(fogC,fogC*1.12+sunC*.12,pow(max(dot(d,SUN),0.),4.));}',post:'void post(inout vec3 c,vec3 d,float t){}'};
const world=o=>({...o,glsl:RIG({...o.rig,map:[o.lamps||DEF.lamps,o.fogc||DEF.fogc,o.post||DEF.post,o.map].join('\n')})});
const PLACES=[];
/* 1. the fair in the valley: reuse the terrain, leave the people to the people painter */
PLACES.push({key:'valley',name:'The Fair',glsl:VALLEY2,eye:[-4,10.5,-9],dir:[.10,.02,1],fl:1.05,sun:[-.62,.50,-.42],sunC:[2.05,1.56,1.0],skyC:[.40,.50,.68],gndC:[.24,.22,.18],fogC:[.80,.74,.68],fogD:.00105,far:95,shC:[.50,.52,.62],tile:48,
 pal:['#c8452f','#2f5c93','#e0a93c','#efe6d0','#4d7a4f','#8b4668','#6b5344','#d9793f','#7fa9b8'],hatty:.5,crowd:330,troupe:['tug','band','cake'],hero:[13,34],ein:{top:[.32,.35,.40]}});
/* 2. a harbour with a storm coming in */
PLACES.push(world({key:'harbour',name:'The Harbour',eye:[-1,10,-15],dir:[.12,-.25,1],fl:1.08,sun:[.55,.42,-.5],sunC:[1.15,1.10,.92],skyC:[.36,.45,.50],gndC:[.16,.17,.17],fogC:[.46,.55,.54],fogD:.0062,far:75,shC:[.50,.56,.62],
 pal:['#e2b32c','#e2b32c','#27435e','#8f2f2a','#dfe0d6','#3d5a4f','#56423a','#6f8f9c','#c9682f'],crowd:260,troupe:['fish','stack','ladder'],hero:[13,36],props:[1,9,11,13,15,17,18,19,20,21,22,27,10],hats:[2,2,5,8,16,1,18,3,13,4,23],hatty:.55,ein:{top:[.82,.60,.16]},rig:{far:260,shd:34},
 map:`float wv(vec2 p){return sin(p.x*.21+p.y*.13)*.55+sin(p.x*.43-p.y*.31+1.)*.35+(fbm(p*.22)-.5)*1.7;}
float ship(vec3 p,float s,float k){p/=s;p.xy*=rot(.05*sin(k*3.));float zz=p.z/7.2;float w=2.1*(1.-pow(abs(zz),2.6));float hull=max(max(abs(p.x)-w*smoothstep(-2.6,1.,p.y)-.02,abs(p.y+.2-.5*zz*zz)-1.5),abs(p.z)-7.2)*.6;float d=hull;for(int i=0;i<3;i++){float z=-4.+float(i)*3.7,H=9.+3.*float(i==1);d=min(d,cap(p,vec3(0,0,z),vec3(0,H,z),.13,.07));vec3 q=p-vec3(0,H*.55,z);d=min(d,min(cap(q,vec3(-2.6,0,0),vec3(2.6,0,0),.07,.07),cap(q,vec3(-1.8,H*.27,0),vec3(1.8,H*.27,0),.06,.06)));vec3 r=q-vec3(0,-H*.05,.0);r.z-=.0;d=min(d,ell(r-vec3(0,.10,.12),vec3(2.4,.24,.24)));d=min(d,cap(vec3(abs(p.x),p.yz),vec3(1.9,.8,z+.6),vec3(0,H*.85,z),.022,.022));}d=min(d,cap(p,vec3(0,1.2,6.8),vec3(0,3.,10.6),.10,.05));return d*s;}
float map(vec3 p){M=0.;float d=1e3;float q=bx(p-vec3(-22.,-3.,70.),vec3(27.,3.,100.));vec3 r=p-vec3(0,0,17.);float k=rp(r.z,24.,0.,3.);q=min(q,bx(r-vec3(16.,-3.,0),vec3(13.,3.,3.6)));U(d,q-.05,1.);
 if(p.y<2.5)U(d,(p.y+1.9-wv(p.xz)*smoothstep(-2.,18.,p.x))*.7,2.);
 /* tall houses shoulder to shoulder */
 r=p-vec3(-17.,0,0);float z0=r.z;k=rp(r.z,6.4,-2.,18.);float hh=8.+4.*h11(k+3.),w=3.12;r.x+=1.2*h11(k+9.);float ho=bx(r-vec3(-5.,hh*.5,0),vec3(5.,hh*.5,w));vec3 g=r-vec3(-5.,hh,0);ho=min(ho,max(dot(vec2(abs(g.z),g.y),vec2(.80,.60))-w*.80,max(abs(g.x)-5.,-g.y)));ho=min(ho,bx(r-vec3(-3.,hh+2.6,1.6),vec3(.5,1.8,.4)));U(d,ho*.8,3.);
 vec3 aw=r-vec3(.9,2.9,0);aw.xy*=rot(.35);if(h11(k+21.)<.55)U(d,bx(aw,vec3(1.3,.05,2.3)),6.);
 /* boats */
 r=p-vec3(17.,-.6,29.);k=rp(r.z,24.,0.,2.);r.x-=3.*h11(k);r.xz*=rot(1.45+.2*k);U(d,ship(r,1.15+.25*h11(k+7.),k),4.);
 r=p-vec3(30.,-1.6,5.);r.xz*=rot(.8);U(d,ship(r,.5,2.),4.);
 /* cargo */
 vec2 c=floor(p.xz/7.);vec3 b=p;b.xz-=(c+.5)*7.;float kk=h21(c+4.);if(p.x<5.&&p.x>-15.&&kk<.34&&p.z>2.){b.xz-=(h22(c)-.5)*3.;float e;if(kk<.12){e=bx(b-vec3(0,.5,0),vec3(.8,.5,.6));e=min(e,bx(b-vec3(.2,1.35,.05),vec3(.5,.35,.45)));e=min(e,bx(b-vec3(1.6,.4,.3),vec3(.6,.4,.5)));}else if(kk<.23){e=cy(b-vec3(0,.55,0),.42+.05*cos(b.y*2.6-1.4),.55);e=min(e,cy(b-vec3(.95,.55,.2),.42,.55));e=min(e,cy(b-vec3(.45,.42,-.8),.42,.4));}else e=smin(ell(b-vec3(0,.2,0),vec3(1.1,.55,.8)),ell(b-vec3(.7,.2,.4),vec3(.8,.4,.8)),.3)-.05*vn3(b*8.);U(d,min(e,2.),5.);}else U(d,2.2,1.);
 /* the far headland */
 U(d,(p.y+7.-(fbm(p.xz*.02+3.)*66.-8.)*smoothstep(105.,185.,p.z+.35*p.x))*.45,7.);return d;}
vec3 sky(vec3 d){vec2 q=d.xz/(abs(d.y)+.22);float n=fbm(q*1.2+fbm(q*2.1)*1.3),n2=fbm(q*1.2+.25+fbm(q*2.1)*1.3);vec3 c=mix(vec3(.13,.18,.22),vec3(.60,.66,.62),smoothstep(.25,.75,n));c+=(n-n2)*1.4;c=mix(c,vec3(.98,.90,.62),smoothstep(.62,.80,n)*.7*smoothstep(-.6,.6,d.x));return mix(vec3(.62,.66,.58),c,smoothstep(-.02,.22,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.6);
 if(m<1.5){vec2 s=p.xz*vec2(1.,1.4);s.x+=.5*step(1.,mod(s.y,2.));float e=h21(floor(s));a=mix(vec3(.30,.31,.33),vec3(.50,.47,.43),e*.6+v*.5);a*=.8+.2*smoothstep(.0,.08,min(fract(s.x),fract(s.y)));if(p.x>5.2)a=mix(vec3(.33,.25,.19),vec3(.48,.38,.29),h11(floor(p.x*2.6)));if(n.y>.8){walk=1.;float pu=smoothstep(.50,.62,fbm(p.xz*.23+2.));wet=mix(.08,.55,pu);n=normalize(mix(n,vec3(0,1,0),pu)+vec3(vn(p.xz*9.)-.5,0,vn(p.xz*9.+4.)-.5)*.03);}else a*=.6;}
 else if(m<2.5){float f=smoothstep(.55,.95,wv(p.xz)+.5*fbm(p.xz*1.6)-.2);a=mix(vec3(.07,.17,.18),vec3(.14,.32,.30),v);a=mix(a,vec3(.86,.90,.86),f*.8+smoothstep(.62,.75,fbm(p.xz*.9))*.5);n=normalize(n+vec3(fbm(p.xz*1.7)-.5,0,fbm(p.xz*1.7+7.)-.5)*.5);wet=.30*(1.-f);}
 else if(m<3.5){float k=floor((p.z)/6.4+.5);float c=h11(k+1.);a=c<.2?vec3(.62,.28,.22):c<.4?vec3(.82,.74,.58):c<.6?vec3(.34,.48,.52):c<.8?vec3(.78,.56,.30):vec3(.56,.60,.50);a*=.85+.25*fbm(p.zy*1.2);vec2 w=vec2(p.z-k*6.4,p.y);if(n.x>.7){vec2 c2=vec2(abs(w.x)-1.45,mod(w.y+.3,2.9)-1.7);float g=max(abs(c2.x)-.55,abs(c2.y)-.8);if(w.y>2.9){a=mix(a,vec3(.92,.88,.78),smoothstep(.14,.12,g));if(g<0.){a=vec3(.10,.13,.16);if(h21(vec2(k*7.+sign(w.x),floor((w.y+.3)/2.9)))<.42)em=vec3(1.5,.95,.36)*(.7+.3*step(.05,abs(c2.x)));a*=step(.05,min(abs(c2.x),abs(c2.y+.2)))*.8+.2;}}else{float dr=max(abs(w.x)-.7,w.y-2.3);a=mix(a,vec3(.20,.13,.10),step(dr,0.));}}if(n.y>.4)a=vec3(.30,.22,.22)*(.8+.4*vn(p.xz*vec2(4.,1.)));}
 else if(m<4.5){a=mix(vec3(.24,.15,.11),vec3(.42,.28,.18),vn(vec2(p.y*5.,p.z*.4)));if(p.y>1.8)a=vec3(.40,.30,.22);if(p.y>4.&&abs(n.y)<.98&&vn3(p*.7)>.40)a=vec3(.86,.80,.68);}
 else if(m<5.5){a=mix(vec3(.45,.31,.18),vec3(.66,.50,.32),vn3(p*vec3(1.,9.,1.)));}
 else if(m<6.5)a=mix(vec3(.88,.84,.74),h11(floor(p.z/6.4+.5)+5.)<.5?vec3(.66,.20,.17):vec3(.20,.38,.44),step(0.,sin(p.z*5.)));
 else a=mix(vec3(.20,.27,.24),vec3(.34,.37,.30),v);}`,
 post:`void post(inout vec3 c,vec3 d,float t){vec2 q=vec2(atan(d.x,d.z)*60.+d.y*9.,d.y*7.);for(int i=0;i<2;i++){float f=float(i);vec2 s=q*(1.+f*.8);float k=h21(vec2(floor(s.x*2.),floor(s.y+h11(floor(s.x*2.))*9.)));c=mix(c,vec3(.78,.84,.84),step(.86,k)*smoothstep(.16,.02,abs(fract(s.x*2.)-.5))*.16);}}`}));
/* 3. a market after dark */
PLACES.push(world({key:'market',name:'The Night Market',eye:[0,8.6,-11],dir:[-.05,-.23,1],fl:1.0,sun:[.25,.85,-.45],sunC:[1.5,.98,.52],skyC:[.17,.20,.38],gndC:[.20,.13,.13],fogC:[.16,.15,.30],fogD:.011,far:72,shC:[.60,.55,.66],
 pal:['#d8432e','#e9a63a','#f2dfb6','#2f6d75','#8d3b6c','#3a3d6e','#5c8b52','#e57f5a','#b9b0d6'],crowd:330,troupe:['duel','bread','sleep'],hero:[12,34],props:[1,2,3,4,7,10,13,15,17,19,20,24,30,25],hatty:.36,hats:[5,6,8,10,13,14,15,17,20,21,4,2,24],ein:{top:[.40,.16,.20]},rig:{far:170,shd:9,sn:20},
 lamps:`const float LAMPK=.62;vec3 lamps(vec3 p,vec3 n){vec3 s=vec3(0);for(int i=0;i<3;i++){float z=(floor(p.z/7.)+float(i)-.5)*7.;for(int j=0;j<2;j++){vec3 l=vec3(j==0?-5.2:5.2,3.1,z)-p;float q=dot(l,l);s+=vec3(1.,.55,.20)*9.*(max(dot(n,l)/sqrt(q),0.)*.8+.2)/(3.+q);}}vec3 l=vec3(0,6.4,p.z)-p;float q=dot(l,l);s+=vec3(1.,.42,.22)*7.*(max(dot(n,normalize(l)),0.)*.7+.3)/(8.+q);return s;}`,
 fogc:'vec3 fogc(vec3 d){return mix(vec3(.30,.20,.28),vec3(.13,.15,.32),smoothstep(-.1,.25,d.y));}',
 map:`float map(vec3 p){M=0.;float d=p.y+.03*vn(p.xz*2.);M=1.;vec3 s=vec3(abs(p.x),p.yz);float sd=p.x<0.?0.:50.;
 /* houses, leaning in */
 vec3 r=s-vec3(13.5,0,0);float k=rp(r.z,8.,-1.,16.)+sd;float hh=9.+5.*h11(k+2.);float ho=bx(r-vec3(4.,hh*.5,0),vec3(4.,hh*.5,3.9));ho=min(ho,bx(r-vec3(3.6,hh*.5+2.2,0),vec3(4.6,hh*.5-2.2,3.9)));vec3 e=r-vec3(3.6,hh,0);e.y-=.05*e.x*e.x;ho=min(ho,bx(e,vec3(5.6,.22,4.1)));U(d,ho,2.);
 r=s-vec3(8.7,0,0);float kb=rp(r.z,4.,-1.,32.)+sd;if(h11(kb+6.)<.8){r.y-=4.8+1.6*h11(kb);U(d,bx(r-vec3(0,0,0),vec3(.08,1.2,.55)),7.);U(d,cap(r,vec3(0,1.3,0),vec3(.4,1.3,0),.04,.04),6.);}
 /* stalls */
 r=s-vec3(6.8,0,0);k=rp(r.z,7.,-1.,17.)+sd;float st=bx(r-vec3(0,.5,0),vec3(1.0,.5,2.4));U(d,st,3.);vec3 g=r-vec3(-.3,1.02,0);float gz=g.z,gx=g.x;rp(g.z,.52,-4.,4.);rp(g.x,.48,-1.,1.);U(d,max(ell(g-vec3(0,.05,0),vec3(.24,.17+.1*h11(k+floor(gz)),.24))-.02,-g.y),4.);
 vec3 a=r-vec3(-.3,3.0,0);a.xy*=rot(-.28);a.y+=.10*cos(a.z*2.6)*0.+.12*abs(sin(a.z*2.0));U(d,bx(a,vec3(1.8,.05,2.8))*.8,5.);U(d,min(cap(vec3(r.xy,abs(r.z)),vec3(-1.1,0,2.4),vec3(-1.1,2.45,2.4),.05,.05),cap(vec3(r.xy,abs(r.z)),vec3(.9,0,2.4),vec3(.9,3.05,2.4),.05,.05)),6.);
 /* a lantern at every stall, and strings of them overhead */
 r=s-vec3(5.2,2.45,0);rp(r.z,7.,-1.,17.);U(d,ell(r,vec3(.27,.34,.27))+.012*cos(r.y*40.),8.);
 r=p-vec3(0,0,3.5);k=rp(r.z,7.,-1.,15.);float yy=7.6-.9*cos(r.x*.15)+.035*r.x*r.x;float sag=yy;U(d,max((length(vec2(r.y-sag,r.z))-.03)*.8,abs(r.x)-11.),6.);float kx=r.x;kx=rp(r.x,2.1,-5.,5.);float cy0=7.6-.9*cos(kx*2.1*.15)+.035*kx*kx*4.41;float sz=.30+.22*h11(kx+k*7.);U(d,ell(r-vec3(0,cy0-sz-.15,0),vec3(sz,sz*(.8+.6*h11(kx*3.+k)),sz)),9.);return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.30,.22,.36),vec3(.05,.08,.22),smoothstep(0.,.5,d.y));vec2 q=d.xz/(d.y+.3);c+=vec3(.10,.09,.16)*smoothstep(.4,.7,fbm(q*2.));float s=h21(floor(d.xy*140.));c+=step(.996,s)*.35;return c;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float sd=p.x<0.?0.:50.;
 if(m<1.5){vec2 s=p.xz*1.3;s.x+=.5*mod(floor(s.y),2.);a=mix(vec3(.30,.26,.30),vec3(.46,.38,.36),h21(floor(s)));a*=.75+.25*smoothstep(0.,.12,min(fract(s.x),fract(s.y)));walk=step(abs(p.x),5.3)+step(abs(abs(p.x)-9.9),1.6);wet=.12*smoothstep(.45,.6,fbm(p.xz*.4));}
 else if(m<2.5){float k=floor(p.z/8.+.5)+sd;float c=h11(k+4.);a=c<.3?vec3(.44,.26,.24):c<.6?vec3(.30,.32,.42):vec3(.52,.42,.34);a*=.8+.3*fbm(p.zy);float z=p.z-floor(p.z/8.+.5)*8.;vec2 w=vec2(mod(z+4.,2.6)-1.3,mod(p.y,3.1)-1.6);float g=max(abs(w.x)-.72,abs(w.y)-.92);if(abs(n.x)>.7&&g<.1){a=vec3(.16,.09,.09);if(g<0.&&h21(vec2(floor((z+4.)/2.6)+k*9.,floor(p.y/3.1)))<.62)em=vec3(1.5,.82,.30)*(.55+.45*step(.06,min(abs(w.x),abs(fract(w.y*1.6)-.5))));}if(n.y>.6)a=vec3(.16,.17,.24);}
 else if(m<3.5)a=vec3(.42,.24,.16)*(.8+.4*vn(vec2(p.z*1.,p.y*12.)));
 else if(m<4.5){float k=h21(floor(vec2(p.z/.52,p.x/.48)*.34));a=k<.2?vec3(.86,.26,.14):k<.4?vec3(.95,.66,.18):k<.6?vec3(.42,.60,.22):k<.8?vec3(.62,.24,.42):vec3(.93,.84,.62);}
 else if(m<5.5){float k=floor(p.z/7.+.5)+sd;float c=h11(k+8.);vec3 b=c<.25?vec3(.80,.24,.18):c<.5?vec3(.20,.46,.48):c<.75?vec3(.90,.62,.20):vec3(.46,.24,.50);a=mix(b,vec3(.95,.88,.74),step(0.,sin(p.z*4.5))*step(.35,h11(k+3.)));em=a*.22;}
 else if(m<6.5)a=vec3(.12,.09,.10);else if(m<7.5){float k=floor(p.z/4.+.5)+sd;a=h11(k)<.5?vec3(.78,.20,.16):vec3(.90,.76,.42);{vec2 b=vec2(p.z-floor(p.z/4.+.5)*4.,fract((p.y-1.2*h11(k))*.9)-.5);a=mix(a,vec3(.12,.08,.10),step(abs(length(b*vec2(1.6,1.))-.27),.07)+step(max(abs(b.x)-.32,abs(b.y+.02)),.04)*step(.5,h11(k+9.)));}em=a*.35;}
 else if(m<8.5)em=vec3(2.6,1.5,.55);else{float c=h11(floor(p.x/2.1+.5)*3.+floor((p.z-3.5)/7.+.5)*5.);a=vec3(0);em=c<.35?vec3(2.4,.60,.30):c<.65?vec3(2.5,1.45,.50):c<.82?vec3(.60,1.5,1.35):vec3(2.2,.75,1.2);em*=.65+.35*abs(sin(atan(n.x,n.z)*5.));}}`}));
/* 4. what is left of a giant, in the desert */
PLACES.push(world({key:'desert',name:'The Sleeping King',eye:[3,11,-17],dir:[-.05,-.17,1],fl:1.05,sun:[.62,.52,-.50],sunC:[2.35,1.92,1.32],skyC:[.42,.52,.70],gndC:[.42,.32,.22],fogC:[.92,.80,.64],fogD:.0042,far:95,shC:[.55,.50,.60],
 pal:['#f3ead6','#f3ead6','#c5532f','#2c6e84','#e0a83e','#7b3f5e','#8c6a45','#dfc49a','#3f5a86'],crowd:260,troupe:['rug','pyramid','stars'],hero:[14,42],props:[1,2,8,9,10,14,16,17,18,21,23,24,27],hats:[1,4,5,13,13,16,17,19,8,24,15,10],hatty:.6,ein:{top:[.86,.80,.66]},rig:{far:420,shd:60},
 map:`float dune(vec2 p){float r=length(p-vec2(0,45.));return (fbm(p*.018+2.)*17.-8.)*smoothstep(38.,120.,r)+.35*sin(p.x*.2+2.*sin(p.y*.11))+1.8*abs(sin(p.x*.03+p.y*.02+fbm(p*.02)*4.))*smoothstep(30.,90.,r);}
float king(vec3 p){p.xy*=rot(-.20);p.xz*=rot(-.12);p.yz*=rot(.05);vec3 s=vec3(abs(p.x),p.yz);float d=ell(p,vec3(8.2,10.4,8.6));d=smin(d,ell(p-vec3(0,-6.,-1.6),vec3(6.,6.,5.6)),2.);d=smin(d,cap(s,vec3(.6,2.6,-8.1),vec3(5.8,2.2,-5.8),.95,.6),1.);d=smax(d,-ell(s-vec3(3.2,.8,-8.4),vec3(2.1,1.25,1.5)),.7);d=smin(d,ell(s-vec3(3.1,.55,-6.9),vec3(1.7,.85,.9)),.25);
 d=smin(d,cap(p,vec3(0,2.,-8.1),vec3(0,-2.,-10.),.75,1.25),.6);d=smin(d,ell(vec3(s.x,p.y+4.35,p.z+7.4),vec3(2.7,.42,1.4)),.35);d=smin(d,ell(vec3(s.x,p.y+5.35,p.z+7.1),vec3(2.2,.55,1.4)),.35);d=smin(d,ell(s-vec3(8.2,.2,.6),vec3(1.,2.6,1.7)),.4);
 float cr=max(abs(length(p.xz)-8.7)-.6,abs(p.y-6.6)-1.1);cr=min(cr,max(abs(length(p.xz)-8.9)-.45,max(5.-p.y,p.y-9.3-1.5*abs(sin(atan(p.x,p.z)*4.)))));d=min(d,cr);d+=.10*vn3(p*1.3)+.05*sin(p.y*3.)*step(p.y,-7.);return d*.8;}
float map(vec3 p){M=1.;float g=dune(p.xz),d=(p.y-g)*.75;float kd=length(p-vec3(9.,5.,50.))-22.;if(kd<1.)U(d,king(p-vec3(9.,5.,50.)),2.);else U(d,kd,2.);
 /* a hand reaching out of the sand */
 vec3 h=p-vec3(-19.,0,42.);if(length(h.xz)<14.&&p.y<24.){float f=smin(ell(h-vec3(0,3.,0),vec3(3.4,4.6,1.7)),cap(h,vec3(0,-4.,0),vec3(0,1.,0),2.2,2.2),1.);for(int i=0;i<4;i++){float x=-2.4+1.6*float(i);float L=i==0?9.:i==1?10.8:i==2?11.2:9.8;f=smin(f,limb3(h,vec3(x,6.,0),vec3(x*1.15,L-1.5,-.5),vec3(x*1.2,L+(i==3?-1.:.8),-2.1)),.4);}f=smin(f,limb3(h,vec3(2.6,2.,-.3),vec3(5.2,4.4,-1.2),vec3(5.4,6.8,-2.)),.5);U(d,(f+.08*vn3(p*1.4))*.85,2.);}else U(d,max(length(h.xz)-12.,p.y-23.)+1.5,2.);
 /* columns */
 vec3 r=p-vec3(-9.,0,24.);float kz=rp(r.z,9.,0.,6.);float sx=r.x;float kx=rp(r.x,17.,-1.,0.);float H=5.+7.*h11(kz*3.+kx+8.);r.xy*=rot((h11(kz+kx*5.)-.5)*.12);float c=max(cy(r-vec3(0,H*.5-1.,0),.95-.02*r.y,H*.5+1.)-.05*cos(atan(r.z,r.x)*12.),dot(r-vec3(0,H-.6,0),normalize(vec3(.3,1.,.2))));c=min(c,bx(r-vec3(0,.2,0),vec3(1.4,.5,1.4)));U(d,c*.85,3.);
 /* awnings */
 r=p-vec3(5.,0,9.);float kb=rp(r.z,10.,0.,3.),kc=rp(r.x,13.,-1.,1.);if(h11(kb*7.+kc+2.)<.62){r.xz-=vec2(h11(kb+kc)-.5,h11(kb*2.+kc)-.5)*4.;float gy=dune(p.xz-r.xz);r.y-=gy;float y=2.7+.10*r.x*sin(kb+kc*2.)-.18*cos(r.x*.9)*cos(r.z*.9);U(d,max(abs(r.y-y)-.04,max(abs(r.x),abs(r.z))-2.1)*.7,5.+.1*kb+.03*(kc+1.));vec3 q=vec3(abs(r.x),r.y,abs(r.z));U(d,cap(q,vec3(2.,-.5,2.),vec3(2.,2.9,2.),.06,.05),6.);}
 return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(1.05,.92,.72),vec3(.20,.50,.82),smoothstep(0.,.34,d.y));float s=max(dot(d,SUN),0.);c+=vec3(1.,.8,.5)*pow(s,14.)*.4;vec2 q=d.xz/(d.y+.2);return mix(c,vec3(1.,.96,.88),smoothstep(.55,.75,fbm(q*vec2(.6,2.2)))*.6*smoothstep(.02,.2,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){if(m<1.5){float r=sin(p.x*5.+p.z*2.4+fbm(p.xz*.5)*9.);a=mix(vec3(.86,.62,.36),vec3(.96,.80,.54),fbm(p.xz*.2))*(.96+.04*r);n=normalize(n+vec3(.06*r,0,.03*r));walk=1.;}
 else if(m<2.5){a=mix(vec3(.62,.46,.34),vec3(.84,.70,.52),fbm(p.xy*.4+p.z*.2))*(.86+.2*sin(p.y*2.+fbm(p.xz*.3)*4.)*.5+.1);a*=mix(1.,.65,smoothstep(.58,.70,fbm(p.xy*.9+p.zx*.3)));}
 else if(m<3.5)a=mix(vec3(.80,.66,.48),vec3(.92,.82,.64),vn3(p*1.5));else if(m<5.8){float c=fract(m*7.3);vec3 b=c<.3?vec3(.74,.22,.16):c<.6?vec3(.14,.40,.48):vec3(.88,.60,.18);a=mix(b,vec3(.95,.90,.78),step(0.,sin(p.x*3.4)));}else a=vec3(.40,.28,.18);}`.replace(/^/,`float limb3(vec3 p,vec3 a,vec3 b,vec3 c){return min(cap(p,a,b,.85,.75),cap(p,b,c,.75,.55));}
`)}));

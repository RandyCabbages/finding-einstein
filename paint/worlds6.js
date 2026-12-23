/* Six more places he isn't, so that no portrait gives its answer away for free. */
Object.assign(TROUPE,{
 lost:(p)=>{p(-1.0,0,{pose:'point',turn:-1.2});p(0,.1,{prop:3,hat:0});p(1.0,0,{pose:'point',turn:1.2});p(.1,1.3,{pose:'slump',turn:2.6})},
 gape:(p)=>{for(let i=0;i<5;i++)p(-2+i*1.0,(i%2)*.5,{turn:3.0+i*.08,pitch:-.12,kid:i%3==1?1:0,hL:[-.24,.90,.02],hR:i==2?[.30,1.75,.25]:[.24,.90,.02],exact:1})},
 tasting:(p)=>{for(let i=0;i<4;i++)p(-1.5+i*1.0,(i%2)*.3,{pose:i%2?'bow':'crouch',turn:3.1,prop:0,hL:[-.12,.72,.55],hR:[.12,.86,.55],exact:1})},
 swarm:(p)=>{for(let i=0;i<5;i++)p(-2.4+i*1.2,(i*7%3)*.4,{pose:'walk',turn:1.35,prop:0,hL:[-.34,1.88,.1+.1*(i%2)],hR:[.34,1.80,.05],skirt:0,exact:1})},
 moat:(p)=>{for(let i=0;i<5;i++){const a=i*1.257;p(Math.sin(a)*1.4,Math.cos(a)*1.4,{pose:i%2?'knees':'crouch',turn:a+3.14,kid:i%2,prop:i==0?10:0,hat:i==3?16:0})}},
 chord:(p)=>{for(let i=0;i<4;i++)p(-2.3+i*1.5,0,{pose:'jump',turn:.2-i*.15,skirt:0},[.9,.2,.9,.2][i])}});
PLACARDS.push(
 ['TRIED LEFT.','NOPE.','#dfe6cc','#2f4a26'],['HE WENT','OVER THE HEDGE','#e8dcc0','#4a2f20'],['ALSO','LOST','#cddccf','#2a3f3a'],
 ['OLD BONES.','NOT HIS.','#e6dcc6','#4a3524'],['65 MILLION','YEARS LATE','#cfd8cc','#24443a'],['DO NOT FEED.','DO NOT ASK.','#e0c8a4','#6a2c1c'],
 ['HE WANTED','PIE','#f6e2dc','#8a3346'],['CRUMBS,','NO CLUES','#efe6cc','#5a3a2a'],['HE SKIPPED','DESSERT','#dce6ea','#36506a'],
 ['BEES: 9,000.','ALBERTS: 0.','#f0d48c','#4a2a10'],['HE IS','ALLERGIC','#f4e4bc','#7a3c14'],['MIND YOUR','OWN BEESWAX','#e2bc6a','#3a2210'],
 ['TIDE TOOK','HIS SOCKS','#f2e6cc','#2c5a74'],['HE DOESN\'T','WEAR SOCKS','#d6e6e8','#7a3a2c'],['WRONG','SHORE','#ecd6ae','#2f4a5a'],
 ['HE BROUGHT','A VIOLIN','#e4dcea','#2e2648'],['OUT OF','TUNE','#f0e6d2','#5a2430'],['SHH.','NOT HERE.','#c4c8dc','#24264a']);
const side6=(home,o)=>SIDES.push(world({side:1,home,wordR:.12,near:[20,50],crowd:120,hatty:.5,...o}));
/* 1. a hedge maze from above: the words are planted in the middle */
side6(1,{key:'maze',name:'The Hedge Maze',eye:[0,23,-16],dir:[.0,-.40,1],fl:1.05,sun:[-.62,.62,-.34],sunC:[2.3,1.95,1.25],skyC:[.50,.62,.78],gndC:[.26,.30,.18],fogC:[.84,.88,.84],fogD:.0024,far:80,shC:[.52,.58,.66],near:[24,60],
 words:()=>stencil(['DEAD END'],1024,300,270),wordAt:[0,.1,46],signs:[40,41,42],
 pal:['#c8503c','#f2e6cc','#3c5f94','#e0ac40','#8a5a86','#5a3a2c','#d98a78','#2f5a58'],troupe:['lost'],props:[3,1,7,12,16,17,18,21,27,13,20],hats:[1,2,3,10,11,16,19,21],ein:{top:[.5,.5,.5]},rig:{far:330,shd:44,step:.72,n:220},
 map:`const float G=7.4;
bool open_(vec2 c){vec2 q=abs(c-vec2(0.,41.));return max(q.x-17.5,q.y-14.5)<0.||c.y>112.||c.y<2.;}
float edge(vec3 p,vec2 a,vec2 b,float s){if(h21(a*7.3+b*3.1+s)>.60||open_((a+b)*.5*G))return 1e3;vec2 m=(a+b)*.5*G,h=abs(b-a)*G*.5+.95;return bx(p-vec3(m.x,1.7,m.y),vec3(h.x,1.7,h.y)-.25)-.25;}
float map(vec3 p){M=1.;float d=p.y;vec2 g=p.xz/G,i=floor(g);
 if(p.y<7.){float e=min(min(edge(p,i,i+vec2(0,1),1.),edge(p,i+vec2(1,0),i+vec2(1,1),1.)),min(edge(p,i,i+vec2(1,0),2.),edge(p,i+vec2(0,1),i+vec2(1,1),2.)));
  vec2 c=floor(g+.5);vec3 q=p-vec3(c.x*G,0,c.y*G);if(!open_(c*G)){float k=h21(c+4.);e=min(e,bx(q-vec3(0,1.7,0),vec3(.9,1.7,.9))-.2);if(k<.32)e=min(e,length(q-vec3(0,4.6,0))-1.35);else if(k<.5)e=min(e,cn(q-vec3(0,3.6,0),1.2,.1,3.2));}
  U(d,min(e-.22*vn3(p*2.6)-.10*vn3(p*6.),2.6),2.);}else U(d,p.y-6.2,2.);
 /* a fountain at each end of the clearing */
 vec3 s=vec3(abs(p.x)-14.6,p.y,p.z-46.);if(length(s.xz)<6.){U(d,max(cy(s-vec3(0,.5,0),2.5,.5),-cy(s-vec3(0,.9,0),2.1,.5)),3.);U(d,cy(s-vec3(0,.35,0),2.2,.35),4.);U(d,cap(s,vec3(0),vec3(0,2.7,0),.34,.2),3.);U(d,max(ell(s-vec3(0,3.1,0),vec3(1.25,.55,1.25)),s.y-3.1),3.);}
 /* the big house */
 vec3 q=p-vec3(0,0,142.);if(q.z>-30.){float b=bx(q-vec3(0,9.,0),vec3(44.,9.,9.));b=min(b,bx(q-vec3(0,11.,-3.),vec3(10.,11.,9.)));U(d,b,5.);vec3 r=q-vec3(0,18.,0);U(d,max(dot(vec2(abs(r.z),r.y),vec2(.60,.80))-6.4,max(abs(r.x)-45.,-r.y)),6.);r=q-vec3(0,22.,-3.);U(d,max(dot(vec2(abs(r.x),r.y),vec2(.55,.83))-6.4,max(abs(r.z)-9.5,-r.y)),6.);r=vec3(abs(q.x)-28.,q.y-26.,q.z);U(d,bx(r,vec3(1.4,5.,1.4)),5.);}
 else U(d,-q.z-20.,5.);
 return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.96,.90,.78),vec3(.36,.60,.86),smoothstep(0.,.35,d.y));return mix(c,vec3(1.,.97,.92),smoothstep(.45,.65,fbm(d.xz/(d.y+.2)*1.1))*.8*smoothstep(.02,.12,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.7);
 if(m<1.5){a=mix(vec3(.80,.68,.48),vec3(.92,.82,.62),v)*(.86+.2*vn(p.xz*5.));walk=step(p.z,108.);if(p.z>111.)a=mix(vec3(.34,.50,.20),vec3(.56,.64,.28),v);
  vec2 u=(p.xz-vec2(0,46.))/vec2(23.,9.4)+.5;float o=max(abs(u.x-.5),abs(u.y-.5));if(o<.56){a=mix(vec3(.26,.44,.16),vec3(.44,.58,.22),vn(p.xz*3.));walk=0.;if(o>.53)a=vec3(.84,.80,.70);if(o<.5){float w=smoothstep(.35,.6,texture(TX,u).r);vec2 g=floor(p.xz*3.6);vec3 f=mix(vec3(.84,.24,.22),vec3(.96,.62,.58),h21(g));a=mix(a,f*(.7+.4*smoothstep(.5,.1,length(fract(p.xz*3.6)-.5))),w*.92);}}}
 else if(m<2.5){a=mix(vec3(.12,.30,.12),vec3(.38,.54,.18),vn3(p*1.9)*.6+vn3(p*5.)*.4);if(p.y>3.2)a*=1.12;}
 else if(m<3.5)a=vec3(.86,.82,.74);else if(m<4.5){a=vec3(.24,.46,.52);wet=.55;n=normalize(vec3((vn(p.xz*4.)-.5)*.10,1.,(vn(p.xz*4.+5.)-.5)*.10));}
 else if(m<5.5){a=vec3(.86,.70,.54);vec2 w=vec2(abs(fract(p.x/5.)-.5)*5.,abs(fract(p.y/7.2-.06)-.5)*7.2);if(abs(n.z)>.5){if(w.x<1.25&&w.y<2.2)a=vec3(.96,.93,.86);if(w.x<.95&&w.y<1.9)a=vec3(.28,.38,.48);}}else a=mix(vec3(.38,.36,.42),vec3(.52,.48,.52),step(.5,fract(p.y*1.3)));}`});
/* 2. a hall of bones: the words are on the banner */
side6(3,{key:'bones',name:'The Hall of Bones',eye:[0,9,-17],dir:[.0,.06,1],fl:.98,sun:[-.38,.80,-.40],sunC:[2.2,1.85,1.30],skyC:[.60,.66,.64],gndC:[.40,.32,.24],fogC:[.74,.78,.68],fogD:.0040,far:66,shC:[.52,.54,.58],
 words:()=>stencil(['EXTINCT'],1024,220,200),wordAt:[0,25.5,72],signs:[43,44,45],
 pal:['#b8442f','#e8dcc0','#2f5470','#d99a36','#6a4a72','#4a3328','#7a9a86','#d98a6a'],troupe:['gape'],props:[3,1,7,8,13,17,18,19,21,23,28,30],hats:[1,2,3,8,11,17,5,14],ein:{top:[.5,.5,.5]},rig:{far:210,shd:40,step:.72,n:220},
 map:`float rex(vec3 p){float d=1e3;vec3 a=vec3(-27.,2.5,5.);for(int i=1;i<9;i++){vec3 b=i==1?vec3(-21.,4.8,2.5):i==2?vec3(-14.5,8.4,.8):i==3?vec3(-7.,11.6,0.):i==4?vec3(1.,12.6,0.):i==5?vec3(7.5,12.4,0.):i==6?vec3(11.5,15.2,-1.):i==7?vec3(14.5,19.6,-2.2):vec3(18.6,22.4,-3.4);vec3 u=p-a,w=b-a;float h=clamp(dot(u,w)/dot(w,w),0.,1.);float L=length(w);float r=(i<3?.34:i<6?.72:.52)*(1.+.42*smoothstep(-.2,.7,sin((h*L+float(i))*5.2)));d=min(d,length(u-w*h)-r);a=b;}
 /* skull */
 vec3 h=p-vec3(20.2,22.6,-3.8);h.xz*=rot(.25);h.xy*=rot(.22);float s=smin(ell(h,vec3(1.9,1.25,1.05)),ell(h-vec3(2.1,-.35,0),vec3(1.8,.62,.72)),.5);s=smax(s,-ell(vec3(h.x-.35,h.y-.25,abs(h.z)-1.),vec3(.52,.46,.5)),.15);s=min(s,cap(h,vec3(.2,-1.2,0),vec3(3.4,-1.35,0),.34,.24));d=min(d,s);
 /* ribs */
 vec3 q=p;q.x-=.2;float k=rp(q.x,1.55,-5.,4.);float R=4.5-.055*(k+.5)*(k+.5)*2.;vec2 c=vec2(p.y-12.+R*.94,p.z);float rr=length(c*vec2(1.,1.32))-R;d=min(d,max(length(vec2(rr*.86,q.x))-.24,-(c.x+R*.62)));
 /* legs */
 vec3 l=vec3(p.xy,abs(p.z)-3.);d=min(d,min(cap(l,vec3(-6.,10.8,-1.),vec3(-4.4,6.,.3),.75,.55),cap(l,vec3(-4.4,6.,.3),vec3(-6.4,.9,.1),.55,.42)));d=min(d,min(cap(l,vec3(6.6,10.,-.6),vec3(5.2,5.4,.3),.62,.46),cap(l,vec3(5.2,5.4,.3),vec3(6.8,.9,.1),.46,.36)));d=min(d,min(ell(l-vec3(-5.8,.8,.1),vec3(1.3,.5,.8)),ell(l-vec3(7.3,.8,.1),vec3(1.2,.5,.7))));return min(d,max(ell(p-vec3(-6.4,10.9,0.),vec3(2.4,1.7,2.6)),-ell(p-vec3(-6.2,9.9,0.),vec3(1.4,1.6,3.4))));}
float map(vec3 p){M=1.;float d=p.y;vec3 s=vec3(abs(p.x),p.yz);U(d,35.-s.x,2.);U(d,78.-p.z,3.);
 vec3 q=s-vec3(29.,0,6.);rp(q.z,12.,0.,5.);U(d,min(cy(q-vec3(0,11.,0),1.15,11.),min(bx(q-vec3(0,.7,0),vec3(1.9,.7,1.9)),bx(q-vec3(0,22.,0),vec3(1.9,.7,1.9)))),4.);
 float R=length(vec2(p.x,p.y-14.)*vec2(.80,1.))-26.;q=p;rp(q.z,6.,0.,14.);U(d,max(abs(R)-.4,abs(q.z)-.35),5.);U(d,max(abs(length(vec2(p.x,p.y-14.)*vec2(.80,1.))-26.)-.3,min(abs(fract(p.x/7.)-.5)*7.-.15,9.)),5.);
 q=p-vec3(-2.,1.2,49.);float D=bx(q-vec3(0,12.,0),vec3(30.,13.,7.));if(D<1.)U(d,rex(q),6.);else U(d,D,6.);U(d,bx(p-vec3(-3.,.5,49.),vec3(17.,.5,6.4))-.1,7.);
 /* cases with eggs and shells along the sides */
 q=s-vec3(22.5,0,12.);float k=rp(q.z,12.,0.,4.);U(d,bx(q-vec3(0,.9,0),vec3(1.5,.9,2.6))-.05,8.);float e=min(ell(q-vec3(0,2.7,-1.1),vec3(.8,1.05,.8)),length(vec2(length(q.zy-vec2(1.2,2.8))-.62+.0,q.x))-.38);U(d,e,9.);
 /* the banner */
 q=p-vec3(0,25.5,72.);q.z-=.25*sin(p.x*.6)+.12*sin(p.y*1.3+p.x);U(d,bx(q,vec3(13.4,3.1,.08))*.8,10.);
 return d;}
vec3 sky(vec3 d){return mix(vec3(.94,.94,.86),vec3(.60,.80,.90),clamp(d.y,0.,1.))*1.1;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){
 if(m<1.5){vec2 g=vec2(p.x+p.z,p.x-p.z)*.24;float k=mod(floor(g.x)+floor(g.y),2.);a=mix(vec3(.88,.78,.62),vec3(.60,.36,.26),k)*(.86+.24*fbm(p.xz+floor(g)*3.));wet=.09;walk=step(abs(p.x),27.)*step(p.z,74.);}
 else if(m<3.5){a=p.y<7.?vec3(.36,.24,.17)*(.8+.3*vn(p.zy*vec2(3.,.3)+p.xy)):mix(vec3(.16,.38,.34),vec3(.24,.48,.42),fbm(p.zy*.4+p.xy*.4));if(abs(p.y-7.2)<.25)a=vec3(.84,.66,.32);if(m>2.5){float r=length(p.xy-vec2(0,16.));}
  vec2 w=m<2.5?vec2(abs(fract((p.z-6.)/12.)-.5)*12.,p.y-15.):vec2(abs(abs(p.x)-17.),p.y-15.);if(abs(w.x)<2.6&&w.y<4.&&length(vec2(w.x,max(w.y-1.,0.)))<2.7&&w.y>-5.){a=vec3(.80,.90,.90);em=vec3(.45,.48,.40);if(abs(w.x)<.12||abs(fract(w.y*.5)-.5)<.05){a=vec3(.30,.22,.16);em=vec3(0);}}}
 else if(m<4.5)a=vec3(.90,.82,.68)*(.84+.2*fbm(p.xy));else if(m<5.5)a=vec3(.34,.42,.38);
 else if(m<6.5)a=mix(vec3(.80,.68,.48),vec3(.98,.92,.76),vn3(p*1.4));else if(m<7.5)a=vec3(.30,.19,.14);else if(m<8.5)a=vec3(.44,.28,.18);else if(m<9.5)a=mix(vec3(.72,.66,.54),vec3(.92,.86,.72),vn3(p*3.));
 else{a=vec3(.72,.18,.15);if(abs(p.y-25.5)>2.7)a=vec3(.90,.72,.34);vec2 u=vec2(p.x/22.,(p.y-25.5)/4.7)+.5;if(max(abs(u.x-.5),abs(u.y-.5))<.5)a=mix(a,vec3(.97,.92,.78),smoothstep(.35,.6,texture(TX,u).r));}}`});
/* 3. a table laid for giants: the words are iced round the cake */
side6(5,{key:'cake',name:'The Tea Table',eye:[0,12,-16],dir:[.0,-.08,1],fl:1.0,sun:[-.58,.62,-.40],sunC:[2.2,1.85,1.40],skyC:[.62,.58,.66],gndC:[.46,.38,.38],fogC:[.96,.88,.82],fogD:.0034,far:70,shC:[.62,.56,.66],
 words:()=>stencil(['NOT A CRUMB'],1024,200,170),wordAt:[0,4.2,40.5],signs:[46,47,48],
 pal:['#3f6f8f','#c84a4a','#f4e8d0','#7a5a8c','#e0a040','#4a7a5a','#5a3a34','#d87a90'],troupe:['tasting'],props:[2,5,9,14,15,19,20,24,25,29,1,7],hats:[9,1,3,17,21,5,2,22],ein:{top:[.5,.5,.5]},rig:{far:260,shd:46,step:.74,n:210},
 map:`float drip(vec3 q,float r,float h){float a=atan(q.x,-q.z);float l=1.0+.9*vn(vec2(a*7.+20.,r))+.5*sin(a*19.);return max(length(q.xz)-r-.22,max(q.y-h-.25,h-l-q.y))-.12;}
float cup(vec3 q){float r=2.1+.55*smoothstep(0.,3.,q.y);float d=max(abs(length(q.xz)-r)-.14,abs(q.y-1.7)-1.6);d=min(d,length(vec2(length(q.xy-vec2(3.1,1.8))-.95,q.z))-.2);return min(d,max(abs(q.y-.12-.05*length(q.xz))-.12,length(q.xz)-4.2));}
float map(vec3 p){M=1.;float d=p.y-.10*fbm(p.xz*.25);
 vec3 q=p-vec3(0,0,50.);float D=cy(q-vec3(0,11.,0),11.,13.);if(D<1.){U(d,cy(q-vec3(0,.4,0),12.4,.35)-.1,2.);U(d,cy(q-vec3(0,4.2,0),9.4,3.4)-.2,3.);U(d,cy(q-vec3(0,10.4,0),6.6,2.8)-.2,4.);U(d,cy(q-vec3(0,15.6,0),3.9,2.4)-.2,5.);U(d,min(drip(q,9.5,7.8),min(drip(q,6.7,13.4),drip(q,4.,18.2))),6.);
  for(int i=0;i<3;i++){float R=i==0?8.7:i==1?5.9:0.,y=i==0?8.4:i==1?14.:18.6,N=i==0?14.:9.;if(i<2){float a=atan(q.z,q.x),k=floor(a*N/6.2832+.5)*6.2832/N;vec3 s=q-vec3(cos(k)*R,y,sin(k)*R);U(d,ell(s-vec3(0,.25,0),vec3(.62,.78,.62)),7.);}else for(int j=0;j<5;j++){float a=float(j)*1.257;vec3 s=q-vec3(cos(a)*2.4,y-.3,sin(a)*2.4);U(d,cy(s-vec3(0,1.4,0),.22,1.4),8.);U(d,ell(s-vec3(0,3.5,0),vec3(.26,.62,.26)),9.);}}}else U(d,D,3.);
 q=p-vec3(-21.,0,33.);if(length(q)<8.)U(d,cup(q),10.);else U(d,length(q)-6.5,10.);if(length(q.xz)<2.3)U(d,abs(p.y-2.6)-.05,11.);
 /* the teapot */
 q=p-vec3(24.,0,52.);D=length(q-vec3(0,5.,0))-11.;if(D<1.){float e=ell(q-vec3(0,5.,0),vec3(6.4,5.,6.4));e=smin(e,cap(q,vec3(-5.2,4.2,-1.),vec3(-9.2,8.8,-1.6),1.35,.62),.8);e=min(e,length(vec2(length((q-vec3(7.,5.4,0)).xy)-2.7,q.z))-.48);e=min(e,length(q-vec3(0,10.9,0))-.85);U(d,e,10.);}else U(d,D,10.);
 /* cupcakes, macaroons, a fallen strawberry, a spoon */
 for(int i=0;i<4;i++){vec3 c=i==0?vec3(17.,0,25.):i==1?vec3(-15.,0,54.):i==2?vec3(-31.,0,58.):vec3(33.,0,30.);q=p-c;if(length(q)<7.){float a=atan(q.z,q.x);U(d,max(length(q.xz)-1.7-.22*q.y-.10*sin(a*22.),abs(q.y-1.2)-1.2)*.8,12.);float y=q.y-2.4;U(d,max(length(q.xz)-2.5*(1.-y/3.6)-.32*sin(y*5.+a),max(-y,y-3.4))*.6,13.+float(i)*.1);U(d,length(q-vec3(0,5.9,0))-.55,7.);}else U(d,length(q)-5.6,12.);}
 for(int i=0;i<5;i++){vec3 c=i==0?vec3(-10.,0,19.):i==1?vec3(-12.6,0,21.):i==2?vec3(12.,0,60.):i==3?vec3(9.,0,17.):vec3(-27.,0,20.);q=p-c-vec3(0,1.1,0);if(i==1){q.y-=.6;q.xy*=rot(1.05);}float r=length(q.xz);U(d,min(cy(vec3(q.x,abs(q.y)-.72,q.z),1.45,.26)-.25,1e3),14.+float(i)*.1);U(d,cy(q,1.55,.30),6.);}
 q=p-vec3(3.,.3,14.);q.xz*=rot(1.2);U(d,min(ell(q-vec3(-5.,.1,0),vec3(1.9,.35,1.2)),cap(q,vec3(-3.4,.1,0),vec3(6.,.25,0),.2,.32)),15.);
 U(d,120.-p.z,16.);return d;}
vec3 sky(vec3 d){return vec3(.94,.84,.78);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=vn3(p*1.3);
 if(m<1.5){vec2 g=p.xz/5.2;a=mix(vec3(.93,.92,.88),vec3(.62,.76,.84),.5*step(.5,fract(g.x))+.5*step(.5,fract(g.y)));a*=.92+.12*vn(p.xz*7.);walk=step(p.z,92.);}
 else if(m<2.5)a=vec3(.96,.94,.90);
 else if(m<3.5){a=mix(vec3(.90,.62,.66),vec3(.97,.74,.76),v);vec2 q=p.xz-vec2(0,50.);float an=atan(q.x,-q.y);vec2 u=vec2(an*9.5/15.5,(p.y-4.0)/3.1)+.5;if(max(abs(u.x-.5),abs(u.y-.5))<.5)a=mix(a,vec3(.66,.14,.26),.85*smoothstep(.35,.6,texture(TX,u).r));if(p.y<1.5)a=mix(a,vec3(.98,.95,.90),step(.3,fract(an*7.)));}
 else if(m<4.5)a=mix(vec3(.70,.84,.76),vec3(.80,.92,.84),v);else if(m<5.5)a=mix(vec3(.96,.88,.62),vec3(.99,.94,.76),v);else if(m<6.5)a=vec3(.98,.95,.90);
 else if(m<7.5){a=mix(vec3(.74,.10,.12),vec3(.92,.24,.20),v);wet=.05;}else if(m<8.5)a=mix(vec3(.96,.94,.90),vec3(.36,.60,.80),step(.5,fract(p.y*.8+atan(p.x,p.z-50.)*.0+(p.x+p.z)*.5)));else if(m<9.5){a=vec3(1.,.8,.4);em=vec3(1.6,.95,.30);}
 else if(m<10.5){a=mix(vec3(.96,.95,.92),vec3(.28,.42,.68),smoothstep(.56,.60,vn3(p*.95))*step(1.,p.y)*step(p.y,9.));wet=.08;}else if(m<11.5){a=vec3(.50,.24,.10);wet=.3;}
 else if(m<12.5)a=mix(vec3(.90,.50,.44),vec3(.97,.86,.74),step(.5,fract(atan(p.z-25.,p.x-17.)*3.5)));else if(m<13.9){float k=floor((m-13.)*10.+.5);a=k<.5?vec3(.62,.38,.26):k<1.5?vec3(.80,.64,.86):k<2.5?vec3(.62,.82,.70):vec3(.98,.80,.52);}
 else if(m<14.9){float k=floor((m-14.)*10.+.5);a=k<.5?vec3(.62,.80,.52):k<1.5?vec3(.92,.58,.66):k<2.5?vec3(.96,.78,.40):k<3.5?vec3(.70,.60,.84):vec3(.58,.38,.28);a*=.9+.2*v;}
 else if(m<15.5){a=vec3(.70,.70,.74);wet=.25;}else{a=vec3(.90,.74,.68);a=mix(a,vec3(.96,.86,.78),step(.5,fract(p.x*.07)));vec2 w=vec2(abs(abs(p.x)-34.),p.y-34.);if(max(w.x-13.,abs(w.y)-17.)<0.){a=vec3(.76,.88,.94);em=vec3(.35,.38,.36);if(abs(w.x)<.7||abs(w.y)<.7||max(w.x-12.,abs(w.y)-16.)>0.){a=vec3(.98,.95,.90);em=vec3(0);}}}}`});
/* 4. in the beehive: the words are built in wax on the back wall */
side6(7,{key:'hive',name:'The Beehive',eye:[0,9,-15],dir:[.0,-.02,1],fl:1.0,sun:[.40,.66,-.44],sunC:[2.1,1.55,.80],skyC:[.80,.60,.36],gndC:[.48,.32,.14],fogC:[1.0,.76,.36],fogD:.0040,far:68,shC:[.62,.46,.40],
 words:()=>stencil(['BUZZ OFF'],1024,230,180),wordAt:[0,14.5,70],signs:[49,50,51],
 pal:['#f0e4c8','#4a3a5a','#c8482c','#3f6a78','#6a3a20','#e8b8a0','#5a7a4a','#2c2a34'],troupe:['swarm'],props:[7,9,10,12,15,17,18,19,11,24,1],hats:[15,14,16,1,5,13,18,24],ein:{top:[.5,.5,.5]},rig:{far:180,shd:36,step:.72,n:210},
 map:`vec4 hx(vec2 p){vec2 s=vec2(1.,1.7320508);vec2 a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);return vec4(.5-max(q.x,dot(q,s*.5)),g,h21(floor((p-g)*2.+.5)));}
float bee(vec3 p,float f){float d=ell(p-vec3(0,0,1.9),vec3(1.5,1.45,2.3));d=smin(d,length(p-vec3(0,.25,-.8))-1.25,.3);d=min(d,length(p-vec3(0,.05,-2.35))-.88);vec3 s=vec3(abs(p.x),p.yz);d=min(d,min(cap(s,vec3(.3,.8,-2.8),vec3(.8,1.7,-3.8),.09,.07),length(s-vec3(.8,1.7,-3.8))-.2));for(int i=0;i<3;i++){float z=-1.5+float(i)*.9;d=min(d,min(cap(s,vec3(.8,-.4,z),vec3(2.1,-.1,z-.3+.3*float(i)),.16,.13),cap(s,vec3(2.1,-.1,z-.3+.3*float(i)),vec3(2.5,-2.,z-.5+.5*float(i)),.13,.08)));}return d;}
float wing(vec3 p){vec3 s=vec3(abs(p.x),p.yz)-vec3(.5,1.3,-.4);s.xy*=rot(-.55);s.xz*=rot(-.62);return min(ell(s-vec3(2.1,0,0),vec3(2.2,.05,.85)),ell(s-vec3(1.4,-.1,1.),vec3(1.5,.05,.6)));}
float map(vec3 p){M=1.;vec4 h=hx(p.xz/4.6);float pool=step(h.w,.17)*step(9.,abs(p.x-2.)+p.z*.0+2.*step(40.,p.z));float d=p.y-.18*smoothstep(.10,.02,h.x)+pool*.7*smoothstep(.05,.09,h.x);d*=.8;if(pool>.5&&h.x>.03)U(d,p.y+.30,2.);
 float w=74.-p.z;vec4 g=hx(p.xy/4.2);bool in_=max(abs(p.x)-14.,abs(p.y-14.5)-4.6)<0.;float dep=in_?.35:(g.w<.42?.25:2.4);if(w<3.5)U(d,(w+dep*smoothstep(.045,.24,g.x))*.36,3.);else U(d,w-2.4,3.);
 float R=30.-abs(p.x)-2.2*sin(p.y*.09+1.);vec4 k=hx(vec2(p.z,p.y)/4.2);dep=k.w<.45?.25:2.2;if(R<3.5)U(d,(R+dep*smoothstep(.045,.24,k.x))*.34,4.);else U(d,R-2.2,4.);
 U(d,(33.-p.y+2.*sin(p.x*.3)*sin(p.z*.22))*.8,5.);
 /* honey running down */
 vec3 q=p;q.x+=1.;float i=rp(q.x,13.,-2.,2.);q.z-=30.+14.*h11(i+3.)+0.;float L=9.+9.*h11(i+8.);float y=33.-p.y;U(d,(length(q.xz)-.35-1.6*exp(-y*.35)-.6*smoothstep(L-2.6,L-.8,y)*smoothstep(L+.0,L-.8,y))*.6+max(0.,y-L)*.7,6.);
 /* bees: two on the floor, three in the air */
 for(int j=0;j<5;j++){vec3 c=j==0?vec3(-19.,2.2,30.):j==1?vec3(17.,2.2,45.):j==2?vec3(13.,17.,40.):j==3?vec3(-15.,20.,52.):vec3(3.,23.,58.);q=p-c;if(length(q)<7.){q.xz*=rot(j==0?2.3:j==1?-2.2:j==2?1.1:j==3?-1.0:.5);if(j>1)q.yz*=rot(.25);U(d,bee(q,0.),7.);U(d,wing(q),8.);if(M==7.&&q.z>.35)M=7.4;if(M==7.&&q.z<-1.9)M=7.8;}else U(d,length(q)-5.4,7.);}
 return d;}
vec3 sky(vec3 d){return vec3(1.,.74,.34);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=vn3(p*1.1);
 if(m<1.5){vec4 h=hx(p.xz/4.6);a=mix(vec3(.86,.58,.22),vec3(.97,.78,.42),h.w)*(.84+.26*v);if(h.x<.05)a=vec3(.98,.86,.56);walk=step(-.12,p.y)*step(abs(p.x),25.)*step(p.z,68.);}
 else if(m<2.5||(m>5.5&&m<6.5)){a=vec3(.90,.46,.06);em=vec3(.34,.13,.0);wet=.30;}
 else if(m<4.5){vec4 h=m<3.5?hx(p.xy/4.2):hx(vec2(p.z,p.y)/4.2);bool cap_=h.w<(m<3.5?.42:.45);a=h.x<.07?vec3(.97,.78,.40):cap_?mix(vec3(.80,.52,.22),vec3(.92,.68,.36),v):vec3(.52,.26,.07);if(h.x>.07&&!cap_&&fract(h.w*17.)<.6){a=vec3(.86,.42,.05);em=vec3(.42,.17,.01)*(.5+v);}
  if(m<3.5){vec2 u=vec2(p.x/25.,(p.y-14.5)/6.4)+.5;if(max(abs(p.x)-14.,abs(p.y-14.5)-4.6)<0.){a=mix(vec3(.80,.54,.24),vec3(.90,.66,.34),v);if(h.x<.07)a=vec3(.94,.76,.42);em=vec3(0);if(max(abs(u.x-.5),abs(u.y-.5))<.5)a=mix(a,vec3(.30,.10,.03),.95*smoothstep(.35,.6,texture(TX,u).r));}}}
 else if(m<5.5)a=mix(vec3(.62,.36,.12),vec3(.82,.54,.22),v);
 else if(m<7.2)a=mix(vec3(.80,.52,.14),vec3(.96,.74,.30),vn3(p*4.));else if(m<7.6)a=vec3(.95,.68,.14);else if(m<7.9)a=vec3(.16,.11,.09);else a=vec3(.90,.92,.92);
 if(m>7.3&&m<7.6){for(int j=0;j<5;j++){vec3 c=j==0?vec3(-19.,2.2,30.):j==1?vec3(17.,2.2,45.):j==2?vec3(13.,17.,40.):j==3?vec3(-15.,20.,52.):vec3(3.,23.,58.);vec3 q=p-c;if(length(q)<7.){q.xz*=rot(j==0?2.3:j==1?-2.2:j==2?1.1:j==3?-1.0:.5);if(j>1)q.yz*=rot(.25);if(fract(q.z*.72+.1)<.48)a=vec3(.17,.11,.08);}}}}`});
/* 5. a day at the sea: the words are drawn in wet sand */
side6(9,{key:'beach',name:'The Sandcastle',eye:[0,13,-16],dir:[.0,-.12,1],fl:1.0,sun:[-.52,.66,-.42],sunC:[2.3,1.95,1.35],skyC:[.48,.64,.82],gndC:[.46,.38,.28],fogC:[.86,.92,.94],fogD:.0022,far:70,shC:[.60,.58,.70],
 words:()=>stencil(['WASHED AWAY'],1024,190,160),wordAt:[-15,.0,36],signs:[52,53,54],
 pal:['#e2503c','#2f78a8','#f6d24a','#fbf0dc','#3fa08c','#f08a5a','#8a4f8a','#2f3f5f'],troupe:['moat'],props:[10,16,25,7,9,11,13,19,22,26,30,24],hats:[16,1,9,10,2,18,23,11],ein:{top:[.5,.5,.5]},rig:{far:420,shd:50,step:.72,n:220},
 map:`float shore(float x){return 66.+5.*sin(x*.05+.6)+2.*sin(x*.13);}
float gr(vec2 p){float k=smoothstep(12.,17.,length((p-vec2(-15.,36.))*vec2(.9,2.)));float h=.9*(fbm(p*.09)-.5)*k+.07*vn(p*1.6)*k;return h-1.6*smoothstep(-8.,10.,p.y-shore(p.x));}
float tower(vec3 q,float r,float h){float a=atan(q.z,q.x),l=length(q.xz);float d=max(l-r-.10*(h-q.y)*.35,abs(q.y-h*.5)-h*.5);float c=max(abs(l-r-.15)-.38,abs(q.y-h-.1)-.75);c=max(c,-max(abs(fract(a*1.2732)-.5)*l*.785-.36,h+.1-q.y));return min(d,c);}
float map(vec3 p){M=1.;float d=(p.y-gr(p.xz))*.9;float w=p.z-shore(p.x)+2.;if(p.z>56.)U(d,p.y+.62-.30*sin(p.z*.30+1.3*sin(p.x*.06)+fbm(p.xz*.06)*4.)*smoothstep(4.,26.,w)*smoothstep(260.,90.,p.z),2.);
 vec3 q=p-vec3(13.,-.3,45.);float D=bx(q-vec3(0,8.,0),vec3(14.,10.,11.));if(D<1.){float e=1e3;vec3 s=vec3(abs(q.x)-9.6,q.y,abs(q.z)-6.6);e=tower(s,2.3,7.);e=min(e,tower(q-vec3(0,0,1.),4.1,10.5));e=min(e,tower(q-vec3(-1.6,10.,1.6),1.7,4.6));e=min(e,tower(q-vec3(4.6,0,-2.6),1.6,8.4));
  float wl=min(max(abs(abs(q.z)-6.6)-.8,abs(q.x)-9.),max(abs(abs(q.x)-9.6)-.8,abs(q.z)-6.4));float cr=.7*step(.5,fract((abs(q.x)>9.?q.z:q.x)*.52));wl=max(wl,q.y-4.2-cr);wl=max(wl,-min(max(abs(q.x)-1.35,q.y-1.9),length(vec2(q.x,q.y-1.9))-1.35)-step(-5.,q.z)*9.);e=min(e,wl);e=min(e,max(length(q.xz*vec2(.75,1.))-10.+q.y*2.4,-q.y));U(d,(e-.10*vn3(p*2.))*.8,3.);
  U(d,cap(q,vec3(-1.6,14.,1.6),vec3(-1.6,19.,1.6),.10,.08),4.);U(d,bx(q-vec3(-.1,18.,1.6+.18*sin(q.x*2.6)),vec3(1.5,.85,.04))*.8,5.);}else U(d,D,3.);
 /* parasols, a bucket and spade, a ball, a starfish */
 for(int i=0;i<6;i++){vec3 c=i==0?vec3(-25.,0,24.):i==1?vec3(-31.,0,43.):i==2?vec3(30.,0,26.):i==3?vec3(-13.,0,55.):i==4?vec3(35.,0,50.):vec3(-42.,0,56.);q=p-c;if(length(q.xz)<6.){q.xy*=rot(.16*(h11(float(i))-.5)*2.);float a=atan(q.z,q.x);U(d,cap(q,vec3(0,-1.,0),vec3(0,6.4,0),.10,.08),4.);float s=length(q-vec3(0,2.6,0));U(d,max(abs(s-4.2)-.06,4.9-.18*abs(sin(a*4.))-q.y),6.+float(i)*.1);}else U(d,length(q.xz)-4.8,6.);}
 q=p-vec3(-4.,.4,21.);U(d,max(abs(length(q.xz)-1.35-.18*q.y)-.09,abs(q.y-1.1)-1.3),7.);U(d,length(vec2(length(q.xy-vec2(0,2.4))-1.6,q.z))-.08+max(0.,2.4-q.y),4.);
 q=p-vec3(22.,1.9,20.);U(d,length(q)-2.1,8.);
 /* a sailing boat */
 q=p-vec3(-34.,-.6,124.);if(length(q)<26.){U(d,max(ell(q-vec3(0,1.6,0),vec3(10.,3.6,3.2)),q.y-2.4),9.);U(d,cap(q,vec3(0,2.,0),vec3(0,20.,0),.25,.18),4.);U(d,max(max(abs(q.z)-.12,-q.x+.6),max(q.y-19.+q.x*1.9,3.6-q.y))*.6,10.);U(d,max(max(abs(q.z)-.12,q.x+.6),max(q.y-16.-q.x*1.9,3.6-q.y))*.6,10.);}else U(d,length(q)-23.,9.);
 return d;}
vec3 sky(vec3 d){vec3 c=mix(vec3(.88,.95,.96),vec3(.26,.56,.88),smoothstep(0.,.42,d.y));vec2 q=vec2(d.x/d.z*2.6,d.y*6.);float f=fbm(q*1.2+fbm(q)*.8);return mix(c,vec3(1.,.98,.94),smoothstep(.50,.62,f)*.95*smoothstep(.02,.10,d.y)*smoothstep(.6,.25,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.5);
 if(m<1.5){a=mix(vec3(.86,.70,.46),vec3(.98,.86,.62),v)*(.90+.14*vn(p.xz*6.));float w=p.z-shore(p.x);float wt=smoothstep(-9.,-3.,w+2.*vn(p.xz*.4));a=mix(a,vec3(.62,.50,.36),wt*.8);wet=.16*wt;walk=step(w,-5.);vec2 u=(p.xz-vec2(-15.,36.))/vec2(29.,7.6)+.5;u+=(vec2(vn(p.xz*1.8),vn(p.xz*1.8+5.))-.5)*.014;if(max(abs(u.x-.5),abs(u.y-.5))<.5)a*=1.-.40*smoothstep(.35,.6,texture(TX,u).r);}
 else if(m<2.5){float w=p.z-shore(p.x)+2.;float f=smoothstep(.55,.72,fbm(p.xz*vec2(.22,.5))+.36*exp(-abs(w-2.)*.35)+.16*sin(p.z*.30+1.3*sin(p.x*.06)+fbm(p.xz*.06)*4.)*smoothstep(90.,20.,w));a=mix(vec3(.30,.70,.70),vec3(.10,.38,.60),smoothstep(0.,70.,w));a=mix(a,vec3(.98,.98,.95),f*smoothstep(170.,40.,w));wet=.32*(1.-f);vec2 r=vec2(vn(p.xz*vec2(.8,2.)),vn(p.xz*vec2(.8,2.)+7.))-.5;n=normalize(n+vec3(r.x*.14,0.,r.y*.14));}
 else if(m<3.5){a=mix(vec3(.78,.58,.34),vec3(.94,.76,.50),vn3(p*1.2))*(.90+.14*vn3(p*7.));vec3 q=p-vec3(13.,-.3,45.);float an=atan(q.z-1.,q.x);if(length(q.xz-vec2(0,1.))<4.9&&q.y>4.5&&q.y<8.&&length(vec2((fract(an*1.273)-.5)*3.2,q.y-6.3)*vec2(1.6,1.))<.95)a*=.45;}
 else if(m<4.5)a=vec3(.86,.80,.68);else if(m<5.5)a=vec3(.88,.26,.20);
 else if(m<6.9){int i=int((m-6.)*10.+.5);vec3 c=i==0?vec3(-25.,0,24.):i==1?vec3(-31.,0,43.):i==2?vec3(30.,0,26.):i==3?vec3(-13.,0,55.):i==4?vec3(35.,0,50.):vec3(-42.,0,56.);vec3 k=i==0?vec3(.88,.28,.24):i==1?vec3(.24,.52,.72):i==2?vec3(.96,.72,.24):i==3?vec3(.30,.62,.50):i==4?vec3(.84,.44,.60):vec3(.94,.52,.26);a=mix(k,vec3(.98,.95,.88),step(0.,sin(atan(p.z-c.z,p.x-c.x)*4.)));}
 else if(m<7.5)a=mix(vec3(.26,.52,.78),vec3(.96,.78,.30),step(1.9,p.y));else if(m<8.5){vec3 q=p-vec3(22.,1.9,20.);q.xy*=rot(.5);float s=fract(atan(q.z,q.x)*.955);a=s<.33?vec3(.90,.28,.24):s<.66?vec3(.98,.95,.88):vec3(.26,.52,.80);if(abs(q.y)>1.85)a=vec3(.98,.95,.88);}
 else if(m<9.5)a=vec3(.70,.26,.20);else a=vec3(.98,.95,.88);}`});
/* 6. on the keys of a piano at night: the words are in gold where the maker's name should be */
side6(10,{key:'piano',name:'The Piano',eye:[0,12,-17],dir:[.0,-.05,1],fl:1.0,sun:[.44,.70,-.42],sunC:[2.2,1.70,1.10],skyC:[.34,.36,.56],gndC:[.30,.24,.26],fogC:[.20,.20,.36],fogD:.0032,far:58,shC:[.46,.42,.58],near:[14,40],
 words:()=>stencil(['WRONG NOTE'],1024,200,170),wordAt:[0,9.6,54],signs:[55,56,57],
 pal:['#d8483a','#f2e2c0','#3f78a0','#e6ae3c','#8a5a98','#4f8a70','#e08a9a','#c0c8d8'],troupe:['chord'],props:[4,5,6,8,13,18,19,21,23,28,31,7],hats:[3,11,8,17,22,6,12,5],ein:{top:[.5,.5,.5]},rig:{far:190,shd:44,step:.80,n:200},
 map:`const float KW=5.2;
float blk(float k){float o=mod(k,7.);return (o==2.||o==6.)?0.:1.;}
float map(vec3 p){M=1.;float d=1e3;vec3 q=p;float k=floor(p.x/KW);q.x=(fract(p.x/KW)-.5)*KW;float dn=.55*step(.86,h11(k+13.));U(d,bx(q-vec3(0,-1.6-dn,24.),vec3(KW*.5-.10,1.6,28.)-.12)-.12,1.);U(d,p.y+2.2,2.);
 float j=floor(p.x/KW+.5);q=p-vec3(j*KW,0,36.);if(blk(j)>.5)U(d,max(bx(q-vec3(0,1.,0),vec3(1.35,1.5,16.)-.2)-.2,dot(q-vec3(0,2.4,-14.6),normalize(vec3(0,.55,-1.)))),3.);else U(d,max(KW*.5-1.35,.3)+max(p.y-2.6,0.)*.0,3.);
 /* felt, the fall board, the music desk */
 U(d,bx(p-vec3(0,.6,53.2),vec3(90.,1.,.8)),4.);U(d,bx(p-vec3(0,8.5,56.),vec3(90.,9.5,1.6))-.2,5.);U(d,bx(p-vec3(0,18.6,60.),vec3(90.,.7,6.))-.15,5.);
 q=p-vec3(0,0,0);q=vec3(abs(p.x)-9.6,p.y-29.5,p.z-61.);q.yz*=rot(-.16);U(d,bx(q-vec3(0,0,.5+.012*q.x*q.x),vec3(9.3,10.4,.10))*.8,6.);U(d,bx(vec3(p.x,p.y-19.8,p.z-59.4),vec3(21.,.5,.8))-.1,7.);
 /* a lamp, a metronome, a cup of pencils */
 q=p-vec3(33.,19.2,60.);if(length(q-vec3(0,8.,0))<15.){U(d,min(cy(q-vec3(0,.4,0),3.,.4),cap(q,vec3(0),vec3(0,12.,0),.32,.32)),7.);U(d,max(abs(length(q.xz)-5.6+(q.y-10.)*.55)-.12,abs(q.y-13.)-3.2)*.8,8.);}else U(d,length(q-vec3(0,8.,0))-13.,8.);
 q=p-vec3(-32.,19.2,60.);if(length(q-vec3(0,6.,0))<12.){float r=3.4-q.y*.17;U(d,max(max(abs(q.x),abs(q.z))-r,abs(q.y-5.8)-5.8)*.9,9.);vec3 s=q-vec3(0,1.6,-3.5);s.xy*=rot(-.38);U(d,min(cap(s,vec3(0),vec3(0,9.6,0),.12,.10),bx(s-vec3(0,6.4,0),vec3(.62,.5,.3))),7.);}else U(d,length(q-vec3(0,6.,0))-10.,9.);
 U(d,96.-p.z,10.);return d;}
vec3 sky(vec3 d){return vec3(.12,.12,.24);}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=vn3(p*vec3(1.4,1.4,.25));
 if(m<1.5){a=mix(vec3(.92,.87,.76),vec3(1.,.96,.87),v);walk=step(-.9,p.y)*step(p.z,50.);wet=.10;if(n.y<.5)a*=.72;}
 else if(m<2.5)a=vec3(.12,.08,.08);else if(m<3.5){a=vec3(.10,.09,.13);wet=.13;}else if(m<4.5)a=vec3(.70,.14,.16);
 else if(m<5.5){a=mix(vec3(.17,.09,.08),vec3(.29,.15,.11),fbm(p.xy*vec2(.12,1.3)));wet=.12;vec2 u=vec2(p.x/27.,(p.y-9.6)/5.3)+.5;if(p.z<54.6&&max(abs(u.x-.5),abs(u.y-.5))<.5){float w=smoothstep(.35,.6,texture(TX,u).r);a=mix(a,vec3(.90,.68,.28),w*.92);wet*=1.-w;}if(p.z<54.6&&abs(abs(p.y-9.6)-5.)<.10&&abs(p.x)<44.)a=vec3(.80,.60,.26);}
 else if(m<6.5){a=vec3(.95,.91,.80);vec2 q=vec2(abs(p.x)-9.6,p.y-29.5);if(p.x<0.)q.x=-q.x;float y=q.y+8.6,s=fract(y/4.6)*4.6,L=floor(y/4.6);if(abs(q.x)<8.&&L>=0.&&L<4.){if(s<2.45&&abs(fract(s/.6+.5)-.5)*.6<.045)a=vec3(.20,.17,.20);float c=floor(q.x/1.15);float hh=h21(vec2(c+step(0.,p.x)*40.,L));if(hh>.25){vec2 e=vec2(q.x-(c+.5)*1.15,s-.3*floor(hh*9.));e.y+=e.x*-.3;if(length(e*vec2(.75,1.))<.26)a=vec3(.12,.10,.13);if(abs(e.x-.28)<.05&&e.y>0.&&e.y<1.7)a=vec3(.12,.10,.13);}}}
 else if(m<7.5)a=vec3(.82,.62,.28);else if(m<8.5){a=vec3(.30,.62,.46);em=vec3(.42,.62,.34)*(1.1-.10*abs(p.y-31.));}
 else if(m<9.5)a=mix(vec3(.44,.22,.12),vec3(.62,.34,.18),fbm(p.xy*vec2(.5,2.)));
 else{a=mix(vec3(.17,.20,.38),vec3(.22,.26,.46),step(.5,fract(p.x*.06)));vec2 w=vec2(abs(p.x+6.)-0.,p.y-62.);em=vec3(.30,.26,.14)*exp(-length(p.xy-vec2(33.,34.))*.055);}}`,
 lamps:`const float LAMPK=.4;vec3 lamps(vec3 p,vec3 n){vec3 l=vec3(33.,29.,54.)-p;float q=dot(l,l);return vec3(1.5,1.05,.50)*110.*(max(dot(n,l)/sqrt(q),0.)*.8+.2)/(140.+q);}`});

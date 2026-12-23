/* 5. a library with no ceiling to speak of */
PLACES.push(world({key:'library',name:'The Library',eye:[1.5,8.2,-13],dir:[-.04,-.17,1],fl:.92,sun:[.30,.62,-.62],sunC:[1.55,1.22,.78],skyC:[.42,.36,.30],gndC:[.30,.20,.13],fogC:[.86,.66,.40],fogD:.0062,far:64,shC:[.62,.54,.50],
 pal:['#6b2f2a','#2f4a3c','#c79a4a','#efe2c6','#3a4a68','#8d5a34','#7c7a4e','#a4503a','#c9b79a'],crowd:250,troupe:['lesson','ladder'],hero:[10,34],props:[3,3,3,8,9,13,21,17,30,23,24],propMax:4,hats:[5,8,11,21,22,4,2,3],hatty:.20,ein:{top:[.36,.25,.16]},rig:{far:130,shd:12,sn:26},
 lamps:`const float LAMPK=.35;vec3 lamps(vec3 p,vec3 n){vec3 r=p;r.z-=8.;r.z-=floor(r.z/10.+.5)*10.;vec3 l=vec3(0,2.,0)-r;float q=dot(l,l);return vec3(1.,.80,.42)*7.*(max(dot(n,l)/sqrt(q),0.)*.8+.2)/(3.+q)+vec3(1.,.78,.45)*.35*smoothstep(20.,60.,p.z);}`,
 map:`float map(vec3 p){M=1.;float d=p.y;vec3 s=vec3(abs(p.x),p.yz);float sd=p.x<0.?0.:40.;
 U(d,16.-s.x,2.);U(d,66.-p.z,3.);U(d,19.5-length(vec2(p.x,max(p.y-13.,0.)*1.15)),4.);
 /* two galleries with rails, and pillars holding them */
 for(int i=0;i<2;i++){float y=4.9+5.1*float(i);U(d,bx(s-vec3(14.,y,30.),vec3(2.7,.18,46.)),5.);vec3 r=s-vec3(11.4,y+1.05,0);U(d,bx(vec3(r.xy,0),vec3(.08,.05,1.)),6.);rp(r.z,.62,-30.,120.);U(d,cap(r,vec3(0,-1.,0),vec3(0,0,0),.055-.02*cos(r.y*12.),.04),6.);}
 vec3 r=s-vec3(11.6,0,3.);rp(r.z,7.,-3.,9.);float c=cy(r-vec3(0,5.,0),.34+.03*cos(atan(r.z,r.x)*8.),5.);c=min(c,bx(r-vec3(0,.3,0),vec3(.5,.3,.5)));c=min(c,bx(r-vec3(0,4.5,0),vec3(.5,.2,.5)));U(d,c,6.);
 /* pilasters between the bookcases */
 r=s-vec3(15.9,8.,-.5);rp(r.z,7.,-3.,10.);U(d,bx(r,vec3(.35,8.5,.35)),6.);
 /* freestanding cases */
 r=s-vec3(6.9,0,5.);rp(r.z,8.,-1.,6.);U(d,bx(r-vec3(0,1.35,0),vec3(1.9,1.35,.42)),7.);U(d,bx(r-vec3(0,2.76,0),vec3(2.05,.07,.55)),6.);
 /* tables with lamps down the middle */
 r=p-vec3(0,0,8.);rp(r.z,10.,-1.,4.);U(d,bx(r-vec3(0,.80,0),vec3(1.05,.05,2.9)),6.);U(d,bx(vec3(abs(r.x),r.y,abs(r.z))-vec3(.9,.4,2.7),vec3(.07,.4,.07)),6.);vec3 q=r;q.z=abs(q.z)-1.4;U(d,max(cap(q,vec3(0,.85,0),vec3(0,1.25,0),.03,.03),-1.),6.);U(d,max(abs(ell(q-vec3(0,1.24,0),vec3(.34,.20,.20)))-.015,1.24-q.y),8.);vec3 bk=q;bk.x=abs(bk.x)-.55;bk.xz*=rot(.4);U(d,bx(bk-vec3(0,.89,0),vec3(.20,.045,.27)),9.);
 /* ladders, a great stair, and a brass model of the planets */
 r=s-vec3(14.6,0,11.);rp(r.z,14.,0.,3.);r.y-=5.08;vec3 l=r;l.xy*=rot(-.16);U(d,max(min(bx(vec3(l.xy,abs(l.z)-.28)-vec3(0,2.2,0),vec3(.035,2.2,.035)),max(length(vec2(mod(l.y,.4)-.2,l.x))-.025,abs(l.z)-.28)),abs(l.y-2.2)-2.2),6.);
 r=p-vec3(0,0,50.);float st=max(max(dot(vec2(r.z,r.y),normalize(vec2(-.62,1.)))-.0,abs(r.x)-4.5),max(-r.z,r.z-8.2));st=max(st*.7,r.y-floor(clamp(r.z,0.,8.)/.5)*.31-.31);U(d,st*.6,5.);U(d,bx(r-vec3(0,2.4,11.5),vec3(11.6,2.6,3.4)),5.);
 r=p-vec3(0,14.4,22.);U(d,length(r)-1.1,10.);for(int i=0;i<4;i++){float f=float(i);vec3 k=r;k.xy*=rot(.3*f-.4);k.yz*=rot(.25*f);float R=2.2+1.05*f;U(d,length(vec2(length(k.xz)-R,k.y))-.045,10.);U(d,length(k-vec3(cos(f*2.2+1.)*R,0,sin(f*2.2+1.)*R))-(.26+.12*h11(f)),11.+f*.2);}U(d,cap(r,vec3(0,1.,0),vec3(0,9.,0),.04,.04),6.);return d;}
vec3 sky(vec3 d){return vec3(1.,.85,.6);}
vec3 books(vec2 u,float s){float row=floor(u.y/.46),y=fract(u.y/.46);float x=u.x*7.+h11(row+s)*9.;float i=floor(x);float h=h21(vec2(i,row+s*3.));vec3 c=h<.18?vec3(.52,.16,.12):h<.36?vec3(.16,.28,.24):h<.52?vec3(.60,.42,.18):h<.66?vec3(.18,.22,.36):h<.8?vec3(.70,.60,.44):vec3(.36,.18,.14);float top=.62+.28*fract(h*7.7);c*=smoothstep(.0,.16,min(fract(x),1.-fract(x)))*.6+.4;c=mix(c,vec3(.85,.66,.28),step(abs(y-.30),.025)*step(.5,fract(h*3.3)));c=y>top?vec3(.09,.05,.04):c;return y<.09?vec3(.40,.25,.14):c;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float sd=p.x<0.?0.:40.;
 if(m<1.5){vec2 c=floor(p.xz/1.5);a=mod(c.x+c.y,2.)<.5?vec3(.66,.52,.36):vec3(.40,.25,.17);a*=.9+.2*vn(p.xz*2.);if(abs(p.x)<2.7&&abs(p.x)>2.45)a=vec3(.70,.50,.20);if(abs(p.x)<2.45)a=vec3(.46,.12,.11)*(.8+.3*step(.5,fract(p.z*.5)));walk=1.;wet=.10*step(2.7,abs(p.x));}
 else if(m<2.5){a=books(vec2(p.z,p.y),sd);if(mod(p.y+.2,5.1)>4.7)a=vec3(.40,.25,.14);}
 else if(m<3.5){vec2 u=p.xy-vec2(0,14.);float r=length(u);a=books(vec2(p.x,p.y),7.);if(r<6.4){float an=atan(u.y,u.x);float bar=min(abs(fract(an*1.9099)-.5)*r*.6,min(abs(r-2.2),abs(r-4.4)));vec3 g=h21(vec2(floor(an*1.9099+.5),floor(r/2.2)))<.5?vec3(1.,.78,.36):vec3(.98,.55,.32);a=vec3(.2);em=mix(vec3(.25,.16,.1),g*1.9,smoothstep(.08,.14,bar))*step(r,6.1);}}
 else if(m<4.5){a=vec3(.62,.50,.36);a*=.8+.25*step(.12,abs(fract(p.z/7.)-.5))*step(.1,abs(fract(atan(p.x,p.y-13.)*2.5)-.5));}
 else if(m<5.5){a=vec3(.50,.33,.20)*(.85+.25*vn(p.xz*vec2(9.,1.)));if(n.y>.8)walk=1.;}
 else if(m<6.5)a=vec3(.36,.21,.13)*(.8+.4*vn3(p*vec3(3.,12.,3.)));
 else if(m<7.5)a=abs(n.z)>.6?books(vec2(p.x+floor(p.z/4.)*3.,p.y),p.z>0.?floor(p.z/4.):1.):vec3(.36,.21,.13);
 else if(m<8.5)em=vec3(.35,1.15,.55);else if(m<9.5)a=vec3(.93,.88,.74);else if(m<10.5)a=vec3(1.1,.78,.30);else a=fract(m*3.)<.5?vec3(.75,.30,.18):vec3(.25,.45,.55);}
`,post:`void post(inout vec3 c,vec3 d,float t){float s=smoothstep(.35,.0,abs(d.x*1.2+d.y*.5-.12));float r=vn(vec2((d.x+d.y*.4)*16.,1.))*smoothstep(-.3,.25,d.y);c+=vec3(.42,.28,.12)*r*r*s*.8;}`}));
/* 6. a ship that stopped */
PLACES.push(world({key:'ice',name:'The Frozen Sea',eye:[-2,7.5,-14],dir:[.06,-.10,1],fl:1.08,sun:[-.80,.24,.42],sunC:[2.1,1.22,.86],skyC:[.62,.60,.80],gndC:[.50,.50,.62],fogC:[.96,.76,.76],fogD:.0050,far:85,shC:[.60,.62,.82],
 pal:['#c23b3b','#27406b','#e8b04a','#6a8f8a','#7d3f64','#3b3a3f','#dd7c4c','#4d6a3f','#b7c6d6'],crowd:230,troupe:['conga','ball'],hero:[13,40],props:[1,8,11,12,13,14,17,19,20,22,27,29,30],hats:[4,5,5,9,13,15,18,24,2,3,7],hatty:.72,hatMax:5,ein:{top:[.22,.34,.52]},rig:{far:420,shd:55},
 map:`float hullf(vec3 p){float zz=p.z/15.;float w=4.6*(1.-pow(abs(zz),2.8));return max(max(abs(p.x)-w*smoothstep(-6.,2.4,p.y),abs(p.y-1.-.9*zz*zz*1.6)-3.6),abs(p.z)-15.)*.6;}
float map(vec3 p){M=1.;float d=p.y+.05*fbm(p.xz*.5)-smoothstep(.62,.8,fbm(p.xz*.09))*.5;
 vec3 r=p-vec3(13.,1.6,42.);r.xz*=rot(1.05);r.xy*=rot(.20);r.yz*=rot(.07);float bd=length(r-vec3(0,10.,0))-26.;if(bd<1.){float h=hullf(r);h=max(h,-(hullf((r-vec3(0,.9,0))*1.10)));U(d,h,2.);for(int i=0;i<3;i++){float z=-9.+float(i)*8.4,H=19.+5.*float(i==1);if(i==2){U(d,limb2(r,vec3(0,0,z),vec3(0,9.,z),vec3(5.5,5.5,z+1.)),3.);continue;}U(d,cap(r,vec3(0,0,z),vec3(0,H,z),.30,.13),3.);for(int j=0;j<3;j++){float y=H*(.38+.24*float(j));vec3 q=r-vec3(0,y,z);U(d,cap(vec3(abs(q.x),q.yz),vec3(0),vec3(5.2-1.2*float(j),0,0),.14,.08),3.);float f=float(i*3+j);if(f!=1.&&f!=5.)U(d,max(abs(q.z-.5*sin((q.y+3.)*.7)*.8)-.05,max(abs(q.x)-4.6+1.1*float(j)+.25*q.y,abs(q.y+1.9)-1.7-.3*sin(q.x*2.+f)))*.6,4.);}U(d,cap(vec3(abs(r.x),r.yz),vec3(4.,3.,z+1.6),vec3(0,H*.92,z),.04,.04),3.);}U(d,cap(r,vec3(0,4.2,13.),vec3(0,9.,23.),.22,.10),3.);U(d,bx(r-vec3(0,4.6,-11.),vec3(3.,1.5,3.)),2.);}else U(d,bd,2.);
 /* slabs shoved up out of the ice */
 vec2 c=floor(p.xz/11.);for(int i=0;i<4;i++){vec2 k=c+vec2(i&1,i>>1)*(step(.5,fract(p.xz/11.))*2.-1.);float h=h21(k+7.);vec2 o=(k+.5+(h22(k)-.5)*.5)*11.;float R=length(o-vec2(0,18.));if(h>.52||(R<13.)||abs(o.x)<4.&&o.y<40.)continue;vec3 q=p-vec3(o.x,0,o.y);float big=1.+smoothstep(50.,140.,o.y)*3.;q/=big;q.xz*=rot(h*40.);q.xy*=rot(.35+h);U(d,(bx(q-vec3(0,.4,0),vec3(1.9,.8+h*3.,.55+h))-.05-.1*vn3(q*2.))*big*.8,5.);}
 U(d,(p.y-(fbm(p.xz*.016+1.)*90.-26.)*smoothstep(170.,260.,p.z+abs(p.x)*.4)+3.)*.45,5.);
 /* fishing holes */
 vec3 f=p-vec3(-10.,.0,12.);rp(f.x,9.,0.,1.);rp(f.z,13.,0.,2.);U(d,length(vec2(length(f.xz)-.62,f.y))-.13,5.);U(d,max(length(f.xz)-.6,abs(f.y)-.06),6.);return d;}
vec3 sky(vec3 d){float s=max(dot(d,SUN),0.);vec3 c=mix(vec3(1.02,.74,.62),vec3(.60,.56,.80),smoothstep(0.,.26,d.y));c=mix(c,vec3(.30,.42,.70),smoothstep(.2,.7,d.y));c+=vec3(1.,.55,.25)*pow(s,8.)*.6+vec3(1.,.9,.7)*smoothstep(.9985,.9992,s)*1.5;vec2 q=d.xz/(d.y+.12);float n=fbm(q*vec2(.5,1.6)+2.);return mix(c,vec3(1.05,.72,.66),smoothstep(.48,.70,n)*.8*smoothstep(.01,.12,d.y));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.35);
 if(m<1.5){float cr=abs(fbm(p.xz*.32+4.)-.5),c2=abs(fbm(p.xz*.95)-.5);float snow=smoothstep(.50,.62,fbm(p.xz*.16+9.));a=mix(vec3(.50,.68,.78),vec3(.72,.86,.92),v);a=mix(a,vec3(.92,.97,1.),smoothstep(.018,.004,cr)+.6*smoothstep(.012,.003,c2));a=mix(a,vec3(.93,.93,.98),snow);wet=.42*(1.-snow);n=normalize(mix(n,vec3(0,1,0),.8*(1.-snow)));walk=1.;}
 else if(m<2.5){a=mix(vec3(.20,.13,.11),vec3(.44,.27,.18),vn(vec2(p.y*4.,p.x*.4+p.z*.4)));a=mix(a,vec3(.94,.94,1.),smoothstep(.55,.8,n.y));if(n.y>.85&&p.y>2.)walk=0.;}
 else if(m<3.5)a=mix(vec3(.27,.18,.15),vec3(.95,.95,1.),smoothstep(.5,.8,n.y));else if(m<4.5)a=vec3(.86,.78,.70)*(.85+.2*vn(p.xy*2.));
 else if(m<5.5){a=mix(vec3(.44,.66,.80),vec3(.94,.96,1.),smoothstep(.1,.7,n.y));a*=.88+.2*vn3(p*1.2);}else{a=vec3(.05,.13,.20);wet=.3;}}`.replace(/^/,`float limb2(vec3 p,vec3 a,vec3 b,vec3 c){return min(cap(p,a,b,.30,.24),cap(p,b,c,.22,.10));}\n`)}));
/* 7. a city whose streets are on the roofs */
PLACES.push(world({key:'roofs',name:'The Rooftops',eye:[-4,30,-18],dir:[.14,-.42,1],fl:1.12,sun:[-.78,.36,.20],sunC:[2.35,1.30,.72],skyC:[.46,.44,.68],gndC:[.36,.24,.26],fogC:[.92,.62,.54],fogD:.0058,far:95,shC:[.52,.46,.64],
 pal:['#e8dcc4','#b8412f','#2f5d7a','#e7a13a','#7c9a5a','#8a4b72','#3f3b46','#d98a6a','#5fa3a0'],crowd:300,troupe:['gym','paint','leap'],hero:[17,46],props:[1,2,4,5,7,9,10,13,14,16,19,23,24,25,30,26],hatty:.34,hats:[1,2,3,5,7,8,11,12,17,19,21,23],ein:{top:[.62,.20,.14]},rig:{far:330,shd:42,step:.72},
 map:`const float C=12.;float ht(vec2 k){float h=h21(k+2.);return 7.+floor(h*7.)*1.7+smoothstep(4.,12.,length(k-vec2(0,2.)))*h*14.;}
float map(vec3 p){M=1.;float d=p.y;vec2 c=floor(p.xz/C),sg=step(.5,fract(p.xz/C))*2.-1.;for(int i=0;i<4;i++){vec2 k=c+vec2(i&1,i>>1)*sg;float h=ht(k),kd=h21(k+31.);vec2 e=vec2(4.7,4.9)+.75*h22(k+5.);vec3 q=p-vec3((k.x+.5)*C,h,(k.y+.5)*C);float b=bx(q+vec3(0,h*.5,0),vec3(e.x,h*.5,e.y));if(b>14.){U(d,b*.9,2.);continue;}
  if(kd<.17){float g=max(dot(vec2(abs(q.x),q.y),vec2(.66,.75))-e.x*.66,abs(q.z)-e.y);U(d,min(b,max(g,-q.y-.1)),4.);U(d,bx(q-vec3(1.8,3.2,2.),vec3(.5,1.8,.4)),5.);}
  else if(kd<.26){U(d,b,2.);U(d,max(ell(q,vec3(4.3,5.2,4.3)),-q.y),6.);U(d,cap(q,vec3(0,5.,0),vec3(0,7.2,0),.12,.03),7.);}
  else{b=max(b,-bx(q-vec3(0,.5,0),vec3(e.x-.28,.95,e.y-.28)));U(d,b,2.);
   if(kd<.42){vec3 w=q-vec3(2.6,-.45,2.7);U(d,min(cy(w-vec3(0,2.6,0),1.15,1.1),cn(w-vec3(0,3.7,0),1.35,.05,.8)),7.);vec3 l=vec3(abs(w.x)-.75,w.y,abs(w.z)-.75);U(d,cap(l,vec3(0),vec3(0,1.6,0),.07,.07),7.);}
   else if(kd<.60){vec3 w=q-vec3(0,1.55,1.4);U(d,min(cap(vec3(abs(w.x),w.yz),vec3(3.8,-2.,0),vec3(3.8,.2,0),.06,.06),length(vec2(w.y-.02*w.x*w.x+.2,w.z))-.018),7.);float x=w.x;float kk=rp(x,.92,-3.,3.);U(d,bx(vec3(x,w.y+.62-.02*kk*kk*.8+.18*h11(kk),w.z+.07*sin(w.y*5.+kk)),vec3(.34,.42+.14*h11(kk+k.x),.015))*.7,8.+.1*mod(kk+3.,5.));}
   else if(kd<.74){U(d,bx(q-vec3(-2.4,.7,2.6),vec3(1.4,1.25,1.3)),9.);U(d,bx(q-vec3(-2.4,2.0,2.6),vec3(1.6,.09,1.5)),4.);U(d,bx(q-vec3(2.4,.2,2.8),vec3(.45,1.5,.45)),5.);}
   else if(kd<.88){vec3 w=q-vec3(0,-.25,2.6);rp(w.x,2.4,-1.,1.);U(d,bx(w,vec3(.95,.28,.7)),9.);U(d,ell(w-vec3(0,.42,0),vec3(.85,.42+.1*sin(w.x*9.),.6))-.08*vn3(w*6.),10.);}
   else U(d,bx(q-vec3(2.2,.3,2.2),vec3(.5,1.7,.5)),5.);}
  /* planks across the gap */
  if(h21(k+61.)<.8){float h2=ht(k+vec2(1,0));float dx=C;vec3 a=vec3(e.x-.2,-.0,-1.5),b2=vec3(C-e.x+.2,h2-h,-1.5);vec3 w=q;float x=clamp((w.x-a.x)/(b2.x-a.x),0.,1.);if(abs(h2-h)<3.6)U(d,bx(vec3(w.x-(a.x+b2.x)*.5,w.y-mix(a.y,b2.y,x)-.02,w.z+1.5),vec3((b2.x-a.x)*.5+.5,.06,.62))*.7,9.);}}
 return d;}
vec3 sky(vec3 d){float s=max(dot(d,SUN),0.);vec3 c=mix(vec3(1.08,.66,.44),vec3(.58,.46,.66),smoothstep(0.,.3,d.y));c+=vec3(1.,.5,.2)*pow(s,5.)*.5;return c;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){vec2 k=floor(p.xz/C);float h=ht(k),c=h21(k+13.);vec3 wall=c<.2?vec3(.86,.70,.52):c<.4?vec3(.72,.40,.30):c<.6?vec3(.90,.82,.70):c<.8?vec3(.62,.56,.56):vec3(.80,.56,.40);
 if(m<1.5)a=vec3(.24,.18,.24);
 else if(m<2.5){if(n.y>.8){a=mix(vec3(.62,.50,.44),vec3(.78,.64,.52),fbm(p.xz*.8));vec2 f=fract(p.xz*.9);a*=.88+.12*smoothstep(.0,.07,min(f.x,f.y));walk=1.;}else{a=wall*(.86+.22*fbm(vec2(p.x+p.z,p.y)*.8));float u=abs(n.x)>.5?p.z:p.x;vec2 w=vec2(mod(u,2.4)-1.2,mod(p.y-h,3.)-1.5);float g=max(abs(w.x)-.5,abs(w.y)-.8);if(p.y<h-1.&&g<.1){a=g>0.?vec3(.95,.88,.76):vec3(.18,.16,.24);if(g<0.&&h21(vec2(floor(u/2.4),floor((p.y-h)/3.))+k*9.)<.3)em=vec3(1.4,.85,.35);}}}
 else if(m<4.5){a=mix(vec3(.62,.26,.18),vec3(.80,.40,.26),h21(floor(vec2(p.x+p.z*0.+p.y,p.z)*2.6)));a*=.75+.25*step(.2,fract(p.y*2.6));}
 else if(m<5.5){a=mix(vec3(.56,.28,.22),vec3(.70,.40,.30),h21(floor(vec2((p.x+p.z)*2.,p.y*5.))));}
 else if(m<6.5)a=mix(vec3(.24,.52,.50),vec3(.44,.66,.58),fbm(p.xy));else if(m<7.5)a=vec3(.32,.24,.24);
 else if(m<8.8){float f=floor((m-8.)*10.+.5);a=f<1.?vec3(.94,.92,.88):f<2.?vec3(.78,.24,.20):f<3.?vec3(.30,.48,.66):f<4.?vec3(.95,.76,.36):vec3(.86,.80,.86);}
 else if(m<9.5)a=vec3(.56,.40,.28)*(.8+.4*vn3(p*vec3(6.,1.,1.)));else a=mix(vec3(.22,.38,.18),vec3(.56,.56,.22),vn3(p*4.));}`}));
/* 8. under the water, where the old town went */
PLACES.push(world({key:'deep',name:'The Drowned Town',eye:[2,8.5,-15],dir:[-.05,-.13,1],fl:1.02,sun:[.18,.95,-.22],sunC:[.95,1.45,1.30],skyC:[.16,.42,.48],gndC:[.12,.22,.26],fogC:[.10,.42,.50],fogD:.0165,far:70,shC:[.62,.74,.78],
 pal:['#f0a03c','#e5573c','#f3e3bb','#37a08f','#c95a8a','#f4c95d','#7b6bb0','#f08a72','#2f6f9c'],crowd:240,troupe:['ring','stack'],hero:[12,34],props:[1,4,5,7,10,12,16,17,20,21,22,25,30],hats:[14,14,14,3,6,10,12,16,18,24,7,1],hatty:.50,ein:{top:[.82,.40,.22]},rig:{far:150,shd:26,sn:34},
 map:`float map(vec3 p){M=1.;float d=(p.y-.9*(fbm(p.xz*.10)-.5)-.10*sin(p.z*1.6+sin(p.x*.8)*1.5)*.5)*.8;
 /* arcades either side */
 vec3 s=vec3(abs(p.x+.6),p.yz);float sd=p.x<-.6?0.:30.;vec3 r=s-vec3(12.5,0,4.);float k=rp(r.z,7.6,-2.,9.)+sd;r.xy*=rot((h11(k)-.5)*.10);float H=7.+3.5*h11(k+3.);float w=bx(r-vec3(0,H*.5,0),vec3(1.1,H*.5,3.86));float ar=max(max(abs(r.z)-2.7,r.y-3.2),-r.y-1.);ar=min(ar,length(r.zy-vec2(0,3.2))-2.7);w=max(w,-ar);w=max(w,-(ell(r-vec3(0,H+.6,2.8*(h11(k+7.)-.5)*2.),vec3(3.,2.4,2.4))));w=min(w,bx(r-vec3(0,min(H-2.,6.2),0),vec3(1.35,.16,3.86)));U(d,(w-.12*vn3(p*1.1))*.85,2.);
 /* the old bell-less tower and dome */
 vec3 q=p-vec3(-4.,0,52.);q.xy*=rot(.10);float tw=max(cy(q-vec3(0,7.,0),6.,7.),-cy(q-vec3(0,6.,0),5.2,9.));vec3 a=q;float an=atan(a.z,a.x);float R=length(a.xz);float ka=floor(an*1.2732+.5)/1.2732;a.xz*=rot(ka);a=vec3(R*cos(an-ka),q.y,R*sin(an-ka));tw=max(tw,-max(length(vec2(a.z,max(a.y-4.5,0.)))-1.5,-1.));tw=min(tw,max(abs(ell(q-vec3(0,14.,0),vec3(6.3,6.6,6.3)))-.35,14.-q.y));U(d,tw*.7,2.);
 /* a submarine somebody parked */
 q=p-vec3(14.,9.4,33.);q.xz*=rot(.9);q.xy*=rot(.06);float sb=ell(q,vec3(6.4,2.1,2.1));sb=min(sb,cy(q-vec3(.6,2.4,0),.95,1.));sb=min(sb,limb2(q,vec3(.6,3.,0),vec3(.6,5.,0),vec3(1.5,5.,0)));sb=min(sb,bx(q-vec3(-5.6,0,0),vec3(.9,1.9,.07)));sb=min(sb,bx(q-vec3(-5.6,0,0),vec3(.9,.07,1.9)));vec3 pw=vec3(q.x,q.y-.35,abs(q.z));rp(pw.x,1.7,-1.,2.);sb=min(sb,length(vec2(length(pw.xy)-.46,pw.z-1.95))-.09);U(d,sb*.8,3.);
 /* a whale going over */
 q=p-vec3(-13.,19.,38.);q.xz*=rot(-.55);q.y-=.05*q.x*q.x*.25;float wh=smin(ell(q,vec3(9.5,2.9,3.1)),ell(q-vec3(-9.,0.,0),vec3(6.,1.,1.1)),2.);wh=smin(wh,ell(vec3(q.x+15.,q.y,abs(q.z)-1.9),vec3(1.4,.25,2.2)),.6);wh=smin(wh,ell(vec3(q.x-3.,q.y+1.9,abs(q.z)-3.6),vec3(1.2,.3,2.4)),.5);U(d,wh*.7,4.);
 /* weed and coral */
 vec2 c=floor(p.xz/5.);vec2 h=h22(c+3.);vec3 g=p;g.xz-=(c+.5+(h-.5)*.5)*5.;float hh=h21(c+17.);float ax=abs((c.x+.5)*5.+.6);if(ax>6.&&hh<.55||hh<.10){if(hh<.26||hh<.10){float L=5.+9.*h.x;g.x+=.5*sin(p.y*.7+h.y*9.)*min(p.y*.3,1.);g.xz*=rot(p.y*.35+h.x*5.);float b=max(ell(vec3(abs(g.x)-.28,g.y*0.,g.z),vec3(.24,1.,.045)),g.y-L);U(d,b*.45,5.);}else{float b=1e3;for(int i=0;i<5;i++){float f=float(i)*1.257+h.x*6.;vec3 e=vec3(cos(f)*.9,1.2+1.*h11(f),sin(f)*.9);b=smin(b,cap(g,vec3(0,-.3,0),e,.30,.12),.2);b=min(b,length(g-e)-.24);}U(d,min(b*.8,2.),6.+.1*floor(h.y*3.));}}else U(d,1.6,1.);
 /* shoals */
 q=p-vec3(3.,8.,24.);float sh=ell(q,vec3(8.,3.,7.));if(sh<1.){q.y+=.5*sin(q.x*.6+q.z*.9);q.x+=.6*h11(floor(q.y/1.25)*3.+floor(q.z/1.25)*7.);vec3 i=floor(q/1.25),f=q-(i+.5)*1.25;f.xz*=rot(.5+.3*sin(i.z));float e=smin(ell(f,vec3(.34,.13,.07)),ell(f-vec3(-.36,0,0),vec3(.09,.15,.03)),.05);if(h21(i.xz+i.y*7.)<.45&&length((i+.5)*1.25/vec3(8.,3.,7.))<.9)U(d,e*.8,7.);else U(d,.45,1.);}else U(d,sh,1.);return d;}
vec3 sky(vec3 d){return mix(vec3(.10,.42,.50),vec3(.55,.95,.90),smoothstep(.0,.9,d.y+.25*vn(d.xz/(abs(d.y)+.1)*5.)*step(.2,d.y)));}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float ca=pow(1.-abs(vn(p.xz*.8+vn(p.xz*1.3)*1.2)*2.-1.),5.);
 if(m<1.5){a=mix(vec3(.66,.62,.44),vec3(.86,.80,.58),fbm(p.xz*.5));walk=1.;em=vec3(.32,.55,.42)*ca*.55*exp(-t*.02);}
 else if(m<2.5){a=mix(vec3(.56,.60,.52),vec3(.34,.50,.44),fbm(p.zy*.5));a=mix(a,vec3(.84,.44,.36),smoothstep(.62,.72,vn3(p*.8)));if(n.y>.5)a=mix(a,vec3(.28,.48,.26),.7);em=vec3(.2,.4,.32)*ca*.3*exp(-t*.02);}
 else if(m<3.5){a=vec3(.95,.70,.16);vec3 q=p-vec3(14.,9.4,33.);q.xz*=rot(.9);q.xy*=rot(.06);float x=q.x-floor(q.x/1.7+.5)*1.7;if(length(vec2(x,q.y-.35))<.40&&abs(q.z)>1.3){a=vec3(.1);em=vec3(1.7,1.2,.5);}if(abs(q.y+.9)<.12)a=vec3(.75,.22,.16);}
 else if(m<4.5)a=mix(vec3(.30,.38,.52),vec3(.86,.90,.86),smoothstep(-.1,-.5,n.y));else if(m<5.5)a=mix(vec3(.12,.34,.18),vec3(.52,.60,.20),smoothstep(0.,9.,p.y));
 else if(m<6.5){a=m<6.05?vec3(.94,.42,.36):m<6.15?vec3(.96,.70,.30):vec3(.72,.42,.72);}else a=mix(vec3(.98,.62,.20),vec3(.98,.92,.80),step(.0,sin(p.x*16.)));}`.replace(/^/,`float limb2(vec3 p,vec3 a,vec3 b,vec3 c){return min(cap(p,a,b,.16,.14),cap(p,b,c,.14,.14));}\n`),
 post:`void post(inout vec3 c,vec3 d,float t){float r=vn(vec2(d.x/(.75-d.y)*9.,2.))*vn(vec2(d.x/(.75-d.y)*21.,5.));c+=vec3(.25,.55,.48)*smoothstep(.22,.6,r)*smoothstep(-.35,.45,d.y)*.8;}`}));

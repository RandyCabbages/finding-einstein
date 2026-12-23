/* Zoom in anywhere else and there is still somewhere to go. These places are dealt out as you go: the lie of the land,
   what grows or stands on it, the hour, the weather and the colours all come from a seed, so it never runs out. */
const WILD_MAP=`uniform vec4 wA,wB,wC,wD;uniform vec3 g1,g2,c1,c2,c3,sh,sl,wc;
float land(vec2 p){float k=smoothstep(14.,60.,length((p-vec2(0.,14.))*vec2(1.,.62)));vec2 u=p*wA.z+wC.w;float n=vn(u)*.62+vn(u*2.3+7.)*.27+vn(u*5.1+3.)*.11;
 if(wA.x<.5)n=n*n*1.5;else if(wA.x<1.5){n=1.-abs(2.*n-1.);n*=n;}else if(wA.x<2.5){float s=n*6.;n=(floor(s)+smoothstep(.62,.95,fract(s)))/6.;}else if(wA.x<3.5)n=n*n*n*3.;else n*=.35;
 float far=smoothstep(60.,150.,length(p));return n*wA.y*k*(1.+1.6*far)-smoothstep(10.,34.,abs(p.x-14.*sin(p.y*.045)-wD.x)-8.)*0.+.12*vn(p*.8)-wD.y*smoothstep(9.,3.,abs(p.y-52.-7.*sin(p.x*.07+wC.w)))*step(-20.,wA.w);}
/* fourteen things, each about one unit tall; m is what it is made of */
float thing(vec3 q,float kf,float h,inout float m){int k=int(kf+.5);float d=1e3,e;m=3.;float a=atan(q.z,q.x),r=length(q.xz);
 if(k==0){for(int i=0;i<4;i++){float y=.16+.19*float(i),w=.30-.062*float(i);d=min(d,max((r-w*(1.-clamp((q.y-y)/.30,0.,1.))-.012*sin(a*9.+float(i)*2.))*.72,max(y-q.y,q.y-y-.30)));}e=cy(q-vec3(0,.10,0),.035,.12);if(e<d){d=e;m=5.;}}
 else if(k==1){d=length(q-vec3(0,.68,0))-.27;d=smin(d,length(q-vec3(.17,.55,.05))-.17,.08);d=smin(d,length(q-vec3(-.15,.58,-.07))-.18,.08)-.05*(vn3(q*11.+h*9.)-.5);e=cap(q,vec3(0),vec3(0,.55,0),.05,.035);if(e<d){d=e;m=5.;}}
 else if(k==2){vec3 s=q;s.xy*=rot((h-.5)*.5);vec2 o=abs(s.xz);float w=max(o.x*.866+o.y*.5,o.y);d=max(w-.15,(s.y-.95+w*1.7)*.5);s=q-vec3(.20,0,.06);s.xy*=rot(.45);o=abs(s.xz);w=max(o.x*.866+o.y*.5,o.y);e=max(w-.09,(s.y-.55+w*1.7)*.5);d=min(d,e);}
 else if(k==3){d=max(ell(q-vec3(0,.66,0),vec3(.36,.28,.36)),.63-q.y);e=cap(q,vec3(0),vec3(.02,.66,0),.085,.055);if(e<d){d=e;m=5.;}}
 else if(k==4){d=bx(q-vec3(0,.26,0),vec3(.27,.26,.21));e=max(dot(vec2(abs(q.z),q.y-.52),vec2(.75,.66))-.19,max(abs(q.x)-.31,.50-q.y));if(e<d){d=e;m=4.;}e=bx(q-vec3(.15,.72,.04),vec3(.035,.13,.035));if(e<d){d=e;m=5.;}}
 else if(k==5){d=cy(q-vec3(0,.36,0),.145+.02*step(.62,q.y),.36);e=cn(q-vec3(0,.71,0),.21,.005,.32);if(e<d){d=e;m=4.;}}
 else if(k==6){d=cap(q,vec3(0),vec3(0,.80,0),.105,.095);d=min(d,cap(q,vec3(0,.36,0),vec3(.24,.38,0),.055,.06));d=min(d,cap(q,vec3(.24,.38,0),vec3(.25,.62,0),.06,.055));d=min(d,cap(q,vec3(0,.48,0),vec3(-.22,.50,0),.05,.055));d=min(d,cap(q,vec3(-.22,.50,0),vec3(-.23,.70,0),.055,.05))+.010*sin(a*12.);}
 else if(k==7){float y=.95+.5*h;d=ell(q-vec3(0,y,0),vec3(.27,.32,.27));e=max(abs(r-.03-.25*clamp((q.y-y+.55)/.42,0.,1.))-.006,max(q.y-y+.13,y-.55-q.y));e=max(e,abs(sin(a*4.))*.2-.02);if(e<d){d=e;m=5.;}e=bx(q-vec3(0,y-.60,0),vec3(.075,.06,.075));if(e<d){d=e;m=5.;}}
 else if(k==8){vec2 s=vec2(length(q.xy-vec2(0,.30))-.42,q.z);d=max(length(s)-.10,-q.y);d=min(d,bx(vec3(abs(q.x)-.42,q.y-.15,q.z),vec3(.10,.16,.10)));}
 else if(k==9){vec3 s=q-vec3(0,.12,0);s.xz*=rot(h*3.);d=bx(s,vec3(.30,.115,.22));s=q-vec3(.02,.34,0);s.xz*=rot(h*7.+.5);e=bx(s,vec3(.24,.10,.19));if(e<d){d=e;m=4.;}s=q-vec3(-.02,.52,0);s.xz*=rot(h*11.);e=bx(s,vec3(.17,.075,.15));if(e<d){d=e;m=5.;}}
 else if(k==10){vec3 s=q-vec3(.05,.78,0);s.yz*=rot(-.6);float b=atan(s.z,s.x),l=length(s.xz);d=max(l-.20-.10*abs(cos(b*3.5)),abs(s.y-.35*l*l)-.022)*.6;e=ell(s-vec3(0,.03,0),vec3(.09,.05,.09));if(e<d){d=e;m=4.;}e=cap(q,vec3(0),vec3(.05,.76,0),.026,.02);e=min(e,ell(q-vec3(.12,.30,0),vec3(.13,.03,.05)));if(e<d){d=e;m=7.;}}
 else if(k==11){d=min(cap(q,vec3(0),vec3(0,.80,0),.045,.024),cy(q-vec3(0,.04,0),.11,.04));m=5.;e=length(q-vec3(0,.90,0))-.105;if(e<d){d=e;m=6.;}}
 else if(k==12){d=ell(q-vec3(0,.13,0),vec3(.31,.14,.26));e=ell(q-vec3(.03,.36,0),vec3(.21,.11,.19));if(e<d){d=e;m=4.;}d=min(d,ell(q-vec3(-.01,.54,.01),vec3(.14,.085,.13)));e=ell(q-vec3(.01,.68,0),vec3(.075,.06,.07));if(e<d){d=e;m=4.;}}
 else{float w=.20+.10*smoothstep(0.,.5,q.y);d=max(abs(r-w)-.022,abs(q.y-.32)-.25);d=min(d,length(vec2(length(q.xy-vec2(.36,.32))-.10,q.z))-.024);d=min(d,max(abs(q.y-.04-.12*r)-.018,r-.46));e=max(r-w,abs(q.y-.48)-.01);if(e<d){d=e;m=5.;}}
 return d;}
float map(vec3 p){M=1.;float far=.35+.022*max(p.z,0.);float g=land(p.xz),d=(p.y-g)*.62;if(wA.w>-20.)U(d,p.y-wA.w,2.);
 for(int i=min(0,int(p.x+999.));i<3;i++){float cs=i==0?wC.x:i==1?wC.x*1.7:200.,s=i==0?wC.z:i==1?wC.z*1.5:wB.w,kd=i==0?wB.x:i==1?wB.y:wB.z;vec2 sh2=vec2(.5+float(i)*.37,float(i)*.37);vec2 u=i<2?p.xz/cs+sh2:vec2(.5),c=floor(u);float h=h21(c+wC.w+float(i)*31.);vec2 o=i<2?(c+.5-sh2+(h22(c+wC.w)-.5)*.34)*cs:vec2(wD.z,wD.w);
  float dom=i<2?(.5-max(abs(fract(u.x)-.5),abs(fract(u.y)-.5)))*cs+far:1e3;dom=max(dom,p.y-wA.y*2.6-.2-s*1.75);bool no=i<2&&(h>(i==0?wC.y:wC.y*.45)||(abs(o.x)<9.+.24*o.y&&o.y<46.)||o.y<6.||abs(o.y-52.)<8.&&wA.w>-20.);if(no){d=min(d,max(dom,far));continue;}
  s*=i<2?.65+.7*fract(h*57.):1.;vec3 q=p-vec3(o.x,land(o)-.1*s*.3,o.y);float R=length(q-vec3(0,.6*s,0))-s*1.25;if(R>1.5){d=min(d,min(R,dom));continue;}q.xz*=rot(h*6.28*step(float(i),1.5)+.3);float m,e=thing(q/s,kd,h,m)*s*.85;if(e<dom)U(d,e,m+.1*float(i));else d=min(d,max(dom,far));}
 return d;}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(sl,sh,smoothstep(0.,.5,y));float cl=smoothstep(.72-wC.y*.0-.30*fract(wC.w*.37),.92,fbm(d.xz/(d.y+.16)*.9+wC.w)*1.35);c=mix(c,mix(sl,vec3(1.),.6),cl*.75*smoothstep(.02,.14,d.y));
 vec3 b=normalize(vec3(sin(wC.w*7.)*.55,.30+.14*sin(wC.w*3.),1.));float a=acos(clamp(dot(normalize(d),b),-1.,1.));int k=int(mod(wC.w*13.,4.));float R=k==0?.05:k==1?.10:.075;
 if(k<3){c=mix(c,mix(c3,vec3(1.,.96,.86),.72)*(.88+.16*vn(d.xy*40.)),smoothstep(R+.004,R-.004,a));if(k==1){vec3 u=normalize(cross(b,vec3(.3,1.,0.)));float x=dot(d,u),w=dot(d,cross(b,u));float e=length(vec2(x*.25,w));if(abs(e-.034)<.006&&(a>R||x*w<0.||w>0.))c=mix(c,c2,.8);}}
 float st=step(.9965,h21(floor(d.xy/d.z*190.)));c+=st*max(0.,.55-dot(sh,vec3(.4)))*1.6;return c;}
void mat(vec3 p,inout vec3 n,float m,float t,inout vec3 a,inout float walk,inout vec3 em,inout float wet){float v=fbm(p.xz*.35+wC.w),k=fract(m*1.0001)*10.;m=floor(m+.0001);vec3 A=k>1.5?c3:k>.5?c2:c1,B=k>1.5?c1:k>.5?c3:c2;
 if(m<1.5){a=mix(g1,g2,smoothstep(.3,.7,v+.25*(vn(p.xz*2.6)-.5)));a*=.90+.18*vn(p.xz*5.5);if(n.y<.72)a=mix(a,g2*.62,smoothstep(.72,.5,n.y));walk=step(p.z,85.)*step(.86,n.y);if(wA.w>-20.&&p.y<wA.w+.18)walk=0.;}
 else if(m<2.5){a=wc;wet=.40;vec2 r=vec2(vn(p.xz*vec2(.7,2.)),vn(p.xz*vec2(.7,2.)+7.))-.5;n=normalize(vec3(r.x*.12,1.,r.y*.12));}
 else if(m<3.5){a=A*(.78+.42*vn3(p*1.3));float s=int(wB.x+.5)==7||k>.5?sin(atan(p.z,p.x)*3.+p.y*1.2):0.;if(int(wB.x+.5)==4&&k<.5||int(wB.x+.5)==5&&k<.5){vec2 w=abs(fract(vec2(p.x+p.z,p.y)*.42)-.5);if(abs(n.y)<.4&&max(w.x*1.4,w.y)<.20){a=vec3(.98,.80,.42);em=vec3(.30,.20,.05);}}}
 else if(m<4.5)a=B*(.80+.36*vn3(p*1.7));else if(m<5.5)a=mix(vec3(.46,.32,.22),vec3(.86,.78,.64),step(.5,fract(wC.w*3.1)))*(.8+.35*vn3(p*3.));else if(m<6.5){a=vec3(1.,.86,.5);em=vec3(1.5,1.0,.42);}else a=mix(vec3(.20,.42,.20),g1,.25);}`;
const WILD_GLSL=RIG({far:300,shd:34,step:.80,n:170,sn:30,map:[DEF.lamps,DEF.fogc,DEF.post,WILD_MAP].join('\n')});
const HUE=(h,s,l)=>{const f=n=>{const k=(n+((h%1+1)%1)*12)%12;return l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)].map(v=>v**1.7)};
const THINGS=['Firs','Round Trees','Crystals','Mushrooms','Rooftops','Towers','Cactuses','Balloons','Arches','Boxes','Tall Flowers','Lamps','Stones','Teacups'];
const TINTS=[[.02,'Red'],[.08,'Copper'],[.14,'Golden'],[.24,'Lime'],[.42,'Green'],[.53,'Teal'],[.66,'Blue'],[.78,'Violet'],[.92,'Rose'],[1.01,'Red']];
const HOURS=[/* sun colour, sky light, ground light, sky top, sky low, haze */
 {n:'Morning',sun:[2.2,1.75,1.15],sky:[.50,.56,.70],hi:[.58,.55,.70],lo:[.09,.55,.86],y:.42},{n:'Noon',sun:[2.3,2.1,1.65],sky:[.52,.66,.84],hi:[.58,.62,.60],lo:[.54,.40,.88],y:.82},{n:'Evening',sun:[2.3,1.20,.62],sky:[.52,.44,.62],hi:[.74,.38,.52],lo:[.06,.80,.74],y:.30},
 {n:'Night',sun:[.72,.86,1.25],sky:[.26,.32,.56],hi:[.66,.50,.20],lo:[.62,.36,.42],y:.55},{n:'Grey',sun:[1.25,1.22,1.12],sky:[.62,.66,.70],hi:[.56,.12,.66],lo:[.10,.14,.84],y:.60}];
/* one place, dealt from a seed */
function wild(seed){const r=rng(seed*7919+13),pick=a=>a[r()*a.length|0],t=pick(HOURS),h0=r(),gh=pick([.10,.13,.22,.28,.33,.45,.58,.76,.95,.05]),night=t.n=='Night',gs=.22+r()*.36,gl=(night?.34:.52)+r()*.22;const ch=(gh+pick([.33,.42,.5,.58,.67,.14]))%1,k1=r()*14|0,k2=(k1+1+(r()*13|0))%14,k3=(k2+1+(r()*12|0))%14,wet=r()<.42,type=pick([0,0,1,2,3,3,4]),size=2.8+r()*4.6;
 const pal=[];for(let i=0;i<8;i++)pal.push('#'+HUE(i/8+h0*.12,.42+r()*.3,.34+r()*.42).map(v=>Math.round(255*Math.min(1,v**(1/1.6))).toString(16).padStart(2,'0')).join(''));
 const lo=HUE(t.lo[0]+(r()-.5)*.10,t.lo[1],t.lo[2]),hi=HUE(t.hi[0]+(r()-.5)*.16,t.hi[1],t.hi[2]),air=r();
 return{key:'wild',wild:true,side:1,glsl:WILD_GLSL,name:'The '+TINTS.find(a=>ch<a[0])[1]+' '+THINGS[k1],eye:[0,8.5+r()*5,-15],dir:[(r()-.5)*.08,-.10-r()*.09,1],fl:.96+r()*.14,sun:[(r()<.5?-1:1)*(.35+r()*.4),t.y,-.30-r()*.25],sunC:t.sun,skyC:t.sky,gndC:HUE(gh,.3,.40),fogC:lo.map((v,i)=>v*.8+hi[i]*.2),fogD:.0030+r()*.0040,far:64,shC:night?[.50,.52,.70]:[.58,.56,.66],pal,near:[14,40],crowd:46+(r()*40|0),hatty:.5,troupe:[pick(Object.keys(TROUPE).filter(k=>!['cake'].includes(k)))],ein:{top:[.5,.5,.5]},tile:140,
  air:air<.18?null:air<.34?[.10,-.30,.030,.34,0,'#ffffff','#e6f0fa']:air<.50?[.20,-.16,.045,.16,2,pal[2],pal[5]]:air<.66?[.04,.08,.024,.22,4,'#ffe08a','#8affd0']:air<.80?[.03,.24,.045,.16,3,'#ffffff','#d8f4f8']:[.10,.05,.016,.26,0,'#fff2d0','#ffffff'],
  uni:{wA:[type,2+r()*(type==3?16:7),.030+r()*.035,wet?-.55:-99],wB:[k1,k2,k3,16+r()*16],wC:[size*1.35+2.2+r()*3,.42+r()*.4,size,(seed*.6180339)%97+.31],wD:[0,wet?1.6:0,(r()<.5?-1:1)*(8+r()*24),72+r()*22],g1:HUE(gh,gs,gl),g2:HUE(gh+.05,gs+.1,gl-.13),c1:HUE(ch,.50+r()*.25,.46+r()*.16),c2:HUE(ch+pick([.08,.5,.92,.17]),.5,.62),c3:HUE(ch+pick([.33,.66,.12]),.45,.56),sh:hi,sl:lo,wc:HUE(.53+(r()-.5)*.16,.5,night?.22:.42)}}}

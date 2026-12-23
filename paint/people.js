/* One painter for every person in every world. Each person is a row of numbers: pose, clothes, hat, prop. */
const PERSON_GLSL=`uniform sampler2D D,SG;uniform vec2 S;uniform float X,Y,Z,FL,fogD,ONLY,HIDE;uniform vec3 RO,CF,CR,CU,SUN,sunC,skyC,gndC,fogC;flat in int id;in vec2 vq;layout(location=0) out vec4 o;
vec4 g(int k){return texelFetch(D,ivec2(k,id),0);}
vec3 pos,hL,hR,fL,fR,eL,eR,kL,kR,sL,sR,pel,chest,neck,topc,legc,skin,hairc,hatc,propc;float sc,turn,pitch,roll,hat,prop,hairT,lightv,pat,skirt,beard,wide,hyaw,hpitch,nose,smile,eyesT,seed,hero;
mat3 HM;vec3 HC;float HS;vec3 gh;
vec3 ik(vec3 a,inout vec3 b,float l1,float l2,vec3 pole){vec3 d=b-a;float L=length(d);float m=l1+l2-.004;if(L>m){d*=m/L;L=m;b=a+d;}L=max(L,.05);float x=clamp((l1*l1-l2*l2+L*L)/(2.*L),-l1,l1),y=sqrt(max(l1*l1-x*x,0.));vec3 n=d/L;pole=normalize(pole-n*dot(pole,n)+1e-4);return a+n*x+pole*y;}
void setup(){vec4 a=g(0);pos=a.xyz;sc=a.w;a=g(1);turn=a.x;pitch=a.y;roll=a.z;pel=vec3(0,a.w,0);a=g(2);hL=a.xyz;hat=a.w;a=g(3);hR=a.xyz;prop=a.w;a=g(4);fL=a.xyz;hairT=a.w;a=g(5);fR=a.xyz;lightv=a.w;a=g(6);topc=a.rgb;pat=a.w;a=g(7);legc=a.rgb;skirt=a.w;a=g(8);skin=a.rgb;beard=a.w;a=g(9);hairc=a.rgb;wide=a.w;a=g(10);hatc=a.rgb;hyaw=a.w;a=g(11);propc=a.rgb;hpitch=a.w;a=g(12);nose=a.x;smile=a.y;eyesT=a.z;seed=a.w;a=g(13);HS=a.x;hero=a.y;
 vec3 up=normalize(vec3(sin(roll),cos(roll)*cos(pitch),sin(pitch)));vec3 rt=normalize(cross(up,vec3(0,0,1.)));chest=pel+up*.44;neck=pel+up*.56;sL=chest-rt*.205*wide;sR=chest+rt*.205*wide;
 eL=ik(sL,hL,.29,.27,vec3(-.6,-.5,-.6));eR=ik(sR,hR,.29,.27,vec3(.6,-.5,-.6));
 vec3 a1=pel+vec3(-.09,-.02,0),a2=pel+vec3(.09,-.02,0);kL=ik(a1,fL,.45,.45,vec3(-.15,.1,1.));kR=ik(a2,fR,.45,.45,vec3(.15,.1,1.));
 HC=neck+up*.135+vec3(0,0,.03);float cy=cos(hyaw),sy=sin(hyaw),cp=cos(hpitch+pitch*.4),sp=sin(hpitch+pitch*.4);HM=mat3(cy,0,-sy,0,1,0,sy,0,cy)*mat3(1,0,0,0,cp,-sp,0,sp,cp);}
float cyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float bxx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float limb(vec3 p,vec3 a,vec3 b,vec3 c_,float r1,float r2,float r3){return min(cap(p,a,b,r1,r2),cap(p,b,c_,r2,r3));}
float tor(vec3 p,float R,float r){return length(vec2(length(p.xz)-R,p.y))-r;}
float cone(vec3 p,float r1,float r2,float h){float t=clamp(p.y/h,0.,1.);return max((length(p.xz)-mix(r1,r2,t))*.8,max(p.y-h,-p.y));}
float hatD(vec3 h){int k=int(hat+.5);float r=length(h.xz+vec2(0,.012));vec3 t=h-vec3(0,.075,-.012);
 if(k==1)return min(ell(t-vec3(0,.012,0),vec3(.27,.018,.27)),ell(t-vec3(0,.055,0),vec3(.118,.09,.122)));
 if(k==2)return min(ell(t-vec3(0,.035,-.01),vec3(.150,.052,.155)),ell(t-vec3(0,.008,.115),vec3(.085,.012,.07)));
 if(k==3)return min(cyl(t-vec3(0,.15,0),.112,.135),cyl(t-vec3(0,.012,0),.18,.010));
 if(k==4)return max(ell(h-vec3(0,.012,-.03),vec3(.142,.158,.150)),h.z-.05-.5*max(0.,h.y-.04));
 if(k==5)return min(max(ell(h-vec3(0,.05,-.015),vec3(.134,.155,.142)),.060-h.y),length(h-vec3(0,.225,-.015))-.036);
 if(k==6){float a=atan(h.x,h.z);return max(abs(r-.118)-.010,max(.075-h.y,h.y-.165-.045*abs(sin(a*3.5))));}
 if(k==7)return min(cone(t+vec3(0,.0,0)+vec3(0,0,.35*t.y*t.y*1.6),.135,.004,.40),tor(t,.135,.022));
 if(k==8)return min(max(ell(t-vec3(0,.02,0),vec3(.118,.125,.122)),-t.y),max(abs(t.y-.012-.9*t.x*t.x)-.009,r-.172));
 if(k==9)return min(cyl(t-vec3(0,.06,0),.115,.055),ell(t-vec3(0,.165,0),vec3(.165,.080,.165)));
 if(k==10){vec3 b=t-vec3(0,.02,0);return max(max(ell(b,vec3(.25,.20,.125)),-b.y-.02),b.y-.10+1.4*b.x*b.x);}
 if(k==11)return min(ell(t-vec3(.035,.045,0),vec3(.168,.045,.160)),length(t-vec3(.03,.095,0))-.014);
 if(k==12)return min(cone(t-vec3(0,.01,0),.115,.088,.15),cap(t,vec3(0,.16,0),vec3(.10,.10,.03),.006,.014));
 if(k==13)return smin(ell(t-vec3(0,.04,0),vec3(.155,.09,.155)),ell(t-vec3(0,.10,.0),vec3(.10,.07,.10)),.03)-.007*sin(t.y*90.+t.x*26.);
 if(k==14)return max(max(ell(h-vec3(0,.02,-.005),vec3(.140,.185,.155)),-h.y-.13),-max(abs(h.y-.012)-.012,.05-h.z));
 if(k==15)return max(abs(length((h-vec3(0,.02,-.03))*vec3(1,.95,.9))-.158-.35*max(0.,h.z-.02))-.008,h.z-.115);
 if(k==16)return max(abs(r+(t.y-.17)*1.75-.02)*.5-.007,max(-t.y+.0,t.y-.18));
 if(k==17)return min(cyl(t-vec3(0,.035,0),.120,.030),cyl(t-vec3(0,.075,0),.150,.014));
 if(k==18)return min(max(ell(t-vec3(0,.02,.01),vec3(.12,.11,.20)),-t.y),cap(t,vec3(.11,.03,.0),vec3(.13,.25,-.16),.014,.004));
 if(k==19)return min(ell(vec3(t.x,t.y-.012-1.7*t.x*t.x,t.z),vec3(.24,.014,.19)),max(ell(t-vec3(0,.05,0),vec3(.105,.105,.125)),-t.y));
 if(k==20)return min(min(cap(vec3(abs(t.x),t.yz),vec3(.05,.04,0),vec3(.085,.30,-.03),.030,.020),tor(t.xzy.xzy-vec3(0,.0,0),.12,.012)),9.);
 if(k==21){float a=atan(h.x,h.z);return length(vec3((fract(a*1.75)-.5)*.42*.45,h.y-.088,r-.128))-.034;}
 if(k==22){vec3 b=t-vec3(0,.10,0);b.xz*=rot(.785);return min(bxx(b,vec3(.155,.008,.155)),min(cyl(t-vec3(0,.05,0),.112,.045),cap(t,vec3(0,.11,0),vec3(.17,.03,.05),.005,.012)));}
 if(k==23)return min(cyl(t-vec3(0,.065,0),.128,.075),cap(t,vec3(.12,.05,0),vec3(.34,.07,0),.014,.018));
 if(k==24)return min(max(ell(t-vec3(0,0,0),vec3(.132,.145,.140)),-t.y),min(limb(vec3(abs(t.x),t.yz),vec3(.12,.04,0),vec3(.21,.08,0),vec3(.23,.21,0),.030,.022,.004),tor(t,.132,.016)));
 return 1e3;}
float wheelr(vec3 p,float R){return tor(p.yxz,R,.02);}
/* props: held in the right hand (hR), or in both */
float propD(vec3 q,out float m){m=9.;int k=int(prop+.5);if(k==0)return 1e3;vec3 r=q-hR,b=q-(hL+hR)*.5;float d=1e3,e;
 if(k==1){d=max(ell(r-vec3(0,-.26,0),vec3(.17,.12,.13)),r.y+.23);d=min(d,max(tor((r-vec3(0,-.20,0)).xzy,.15,.012),-r.y-.24));}
 else if(k==2){vec3 h=q-HC-vec3(0,.25,0);d=max(ell(h,vec3(.28,.15,.28)),h.y-.03);for(int i=0;i<5;i++){float a=float(i)*1.257;e=length(h-vec3(cos(a)*.13,.07+.04*sin(a*3.),sin(a)*.13))-.085;if(e<d){d=e;m=10.;}}}
 else if(k==3){vec3 h=b-vec3(0,.05,.05);h.yz*=rot(.7);h.y-=abs(h.x)*.25;d=bxx(h,vec3(.17,.012,.12));m=11.;}
 else if(k==4){vec3 h=q-(pel+vec3(.02,.17,.22));h.xy*=rot(-.5);d=smin(ell(h-vec3(-.12,0,0),vec3(.17,.15,.05)),ell(h-vec3(.06,0,0),vec3(.12,.115,.05)),.04);e=bxx(h-vec3(.36,0,.02),vec3(.24,.022,.014));if(e<d)d=e;e=length(h-vec3(-.02,0,.055))-.045;if(e<d){d=e;m=13.;}}
 else if(k==5){vec3 a=HC+HM*vec3(0,-.07,.15),c=a+HM*vec3(0,.03,.46);d=cap(q,a,c,.012,.02);vec3 n=normalize(c-a);float x=dot(q-c,n);float w=length(q-c-n*x);d=min(d,max(abs(w-.03-.10*smoothstep(-.12,.06,x))-.006,abs(x+.03)-.09));}
 else if(k==6){vec3 h=q-(pel+vec3(0,.10,.32));d=cyl(h,.20,.13);if(abs(h.y)>.11)m=11.;}
 else if(k==7){vec3 c=hR+vec3(.05,1.05,0);d=ell(q-c,vec3(.20,.24,.20));e=cap(q,hR,c-vec3(0,.24,0),.005,.005);if(e<d){d=e;m=13.;}}
 else if(k==8){vec3 h=q-sR-vec3(.05,.10,0);h.x=abs(h.x)-.11;d=bxx(h,vec3(.018,.03,1.15));h.z=mod(h.z,.26)-.13;e=max(cap(h,vec3(-.11,0,0),vec3(0),.016,.016),abs(q.z-sR.z)-1.1);d=min(d,e);}
 else if(k==9){vec3 a=hR+vec3(0,.55,-.05),c=vec3(hR.x+.05,.16,hR.z+.12);d=cap(q,a,c,.016,.016);vec3 h=q-c+vec3(0,.05,0);e=max((length(h.xz)-.06+h.y*.55),abs(h.y)-.11);if(e<d){d=e;m=10.;}}
 else if(k==10){d=max(abs(length(r.xz)-.10-.10*(r.y+.40))-.008,abs(r.y+.32)-.11);d=min(d,max(length(vec3(r.xz,r.y+.40).xzy)-.105,abs(r.y+.42)-.01));d=min(d,max(tor((r-vec3(0,-.20,0)).xzy,.11,.007),-r.y-.21));}
 else if(k==11){vec3 c=hR+vec3(.25,1.1,1.25);d=cap(q,hR-vec3(.05,.2,.2),c,.014,.006);e=cap(q,c,c-vec3(0,1.6,0),.004,.004);if(e<d){d=e;m=13.;}}
 else if(k==12){d=cap(q,hR-vec3(0,.5,0),hR+vec3(0,1.0,0),.013,.013);vec3 h=r-vec3(.33,.78,.05*sin(r.x*11.));e=bxx(h,vec3(.32,.19,.006));if(e<d){d=e;m=10.;}}
 else if(k==13){d=bxx(r-vec3(0,-.23,0),vec3(.055,.15,.23))-.02;d=min(d,tor((r-vec3(0,-.05,0)).yxz,.05,.010));}
 else if(k==14){for(int i=0;i<3;i++){float f=float(i)-1.;d=min(d,cap(b,vec3(-.34,.10+f*.05,.03+f*.05),vec3(.36,.18+f*.06,.03-f*.05),.045,.040));}}
 else if(k==15){vec3 h=b-vec3(0,.05,.03);d=cyl(h-vec3(0,.05,0),.20,.055);e=cyl(h-vec3(0,.16,0),.13,.055);if(e<d){d=e;m=10.;}e=cap(h,vec3(0,.2,0),vec3(0,.30,0),.012,.010);if(e<d){d=e;m=11.;}}
 else if(k==16){vec3 c=hR+vec3(-.05,.95,0);vec3 h=q-c;d=max(abs(ell(h+vec3(0,.34,0),vec3(.60,.34,.60)))-.010,-h.y-.34);e=cap(q,hR-vec3(0,.1,0),c,.011,.011);if(e<d){d=e;m=13.;}}
 else if(k==17){d=ell(q-(chest+vec3(.06,-.05,-.30)),vec3(.25,.31,.23))+.012*sin(q.y*28.+q.x*18.);d=smin(d,length(q-hR)-.06,.12);}
 else if(k==18){d=cap(q,hR+vec3(0,.42,0),hR-vec3(0,.52,-.10),.015,.015);e=bxx(q-hR+vec3(0,.62,-.12),vec3(.09,.13,.012));if(e<d){d=e;m=12.;}}
 else if(k==19){d=cyl(r-vec3(0,-.20,0),.07,.09);m=14.;e=min(cone(r-vec3(0,-.11,0),.10,.01,.08),cyl(r-vec3(0,-.30,0),.085,.014));if(e<d){d=e;m=12.;}}
 else if(k==20){vec3 h=b-vec3(0,.05,.04);d=smin(ell(h,vec3(.17,.12,.12)),cap(h,vec3(.13,.03,0),vec3(.19,.19,0),.05,.045),.05);d=smin(d,cap(h,vec3(-.13,.03,0),vec3(-.24,.16,0),.05,.02),.05);m=11.;e=min(cap(h,vec3(.17,.24,0),vec3(.21,.25,0),.018,.018),cap(h,vec3(.23,.19,0),vec3(.27,.18,0),.014,.004));if(e<d){d=e;m=15.;}}
 else if(k==21){vec3 n=normalize(vec3(0,.10,1.)),a=HC+HM*vec3(.045,.012,.13);n=HM*n;float x=dot(q-a,n);d=max(length(q-a-n*x)-.028-.010*step(.2,x)-.010*step(.4,x),abs(x-.30)-.30);m=12.;}
 else if(k==22){vec3 h=b-vec3(0,.06,.05);d=ell(h,vec3(.42,.12,.07));e=max(abs(h.z)-.012,max(abs(h.y)-.04-.45*(abs(h.x+.46)*.8),abs(h.x+.46)-.10));d=min(d,e);m=16.;}
 else if(k==23){vec3 h=b-vec3(0,.02,.05);d=bxx(h,vec3(.36,.28,.018));if(max(abs(h.x)-.30,abs(h.y)-.22)<0.)m=17.;}
 else if(k==24){vec3 h=r-vec3(0,.04,0);d=cyl(h,.23,.010);m=12.;for(int i=0;i<4;i++){float a=float(i)*1.57+.4;e=cyl(h-vec3(cos(a)*.13,.08,sin(a)*.13),.030,.065);if(e<d){d=e;m=10.;}}}
 else if(k==25){d=length(b-vec3(0,.02,.03))-.18;}
 else if(k==26){d=wheelr(q-vec3(.32,.46,.10),.44);}
 else if(k==27){vec3 h=q-sR-vec3(.04,.12,0);d=length(h.xy)-.10-.006*sin(atan(h.y,h.x)*6.+length(h.xy)*90.);d=max(d,abs(h.z)-.80);}
 else if(k==28){vec3 h=q-vec3(.0,.62,.36);h.yz*=rot(-.18);d=smin(ell(h-vec3(0,-.18,0),vec3(.27,.27,.09)),ell(h-vec3(0,.16,0),vec3(.20,.21,.09)),.05);e=bxx(h-vec3(0,.62,.05),vec3(.026,.38,.016));if(e<d){d=e;m=13.;}}
 else if(k==29){vec3 a=hL,c=hR;float x=clamp(dot(q-a,c-a)/dot(c-a,c-a),0.,1.);d=length(q-mix(a,c,x)+vec3(0,.35*x*(1.-x),0))-.014;}
 else if(k==30){vec3 h=b-vec3(0,.06,.04);d=smin(ell(h,vec3(.10,.12,.09)),length(h-vec3(0,.17,.01))-.085,.03);vec3 s=vec3(abs(h.x),h.yz);d=min(d,min(length(s-vec3(.06,.245,0))-.032,min(length(s-vec3(.10,.03,.05))-.04,length(s-vec3(.06,-.11,.06))-.05)));}
 else if(k==31){d=bxx(b-vec3(0,.02,.03),vec3(.29,.159,.010))-.004;m=19.;}
 return d;}
/* a hand: palm, four fingers and a thumb, open or closed round something */
float hnd(vec3 p,vec3 w,float side,float fist){vec3 s=normalize(cross(w,vec3(.05,.15,1.))),n=cross(s,w);vec3 l=vec3(dot(p,s)*side,dot(p,w),dot(p,n));float d=ell(l-vec3(0,.006,0),vec3(.037,.046,.023));
 float k=clamp(floor(l.x/.0185)+.5,-1.5,1.5);vec3 f=l-vec3(k*.0185,.036,0);vec3 a=vec3(k*.004,.030-.004*abs(k-.5),-.006),b=a+vec3(k*.002,.026-.005*abs(k-.5),-.010);if(fist>.5){a=vec3(0,.016,.012);b=vec3(0,-.008,.030);}
 d=smin(d,min(cap(f,vec3(0),a,.0108,.0098),cap(f,a,b,.0098,.0080)),.008);return smin(d,min(cap(l,vec3(-.026,-.008,.006),vec3(-.050,.024,.014),.0135,.0110),cap(l,vec3(-.050,.024,.014),fist>.5?vec3(-.022,.040,.030):vec3(-.054,.050,.012),.0110,.0085)),.010);}
float body(vec3 q,out float part){part=1.;vec3 t=q;
 float d=smin(cap(q,pel+vec3(0,.04,0),mix(pel,chest,.6),.155*wide,.150*wide),cap(q,sL*.55+chest*.45,sR*.55+chest*.45,.092,.092),.12);
 d=smin(d,min(limb(q,sL,eL,hL,.066,.055,.034),limb(q,sR,eR,hR,.066,.055,.034)),.045);
 float legs=min(limb(q,pel+vec3(-.09,-.02,0),kL,fL+vec3(0,.05,0),.098,.074,.052),limb(q,pel+vec3(.09,-.02,0),kR,fR+vec3(0,.05,0),.098,.074,.052));
 if(skirt>.5){float bot=skirt<1.5?.10:skirt<2.5?.46:.14,w=skirt<1.5?.38:skirt<2.5?.30:.27;vec3 md=(fL+fR)*.5;float u=clamp((q.y-bot)/max(pel.y-bot+.1,.1),0.,1.);vec2 c=mix(md.xz,pel.xz,smoothstep(0.,1.,u));float a=atan(q.z-c.y,q.x-c.x);float sk=length(q.xz-c)-mix(w+.028*sin(a*7.+seed*9.),.135*wide,u);sk=max(sk*.8,max(q.y-pel.y-.10,bot-q.y));legs=min(legs,sk);}
 if(legs<d){d=legs;part=2.;}
 float shoe=min(ell(q-fL-vec3(0,.045,.05),vec3(.052,.045,.115)),ell(q-fR-vec3(0,.045,.05),vec3(.052,.045,.115)));if(shoe<d){d=shoe;part=7.;}
 float hd=length(q-hL),hr2=length(q-hR);if(min(hd,hr2)<.15){bool lf=hd<hr2;vec3 H=lf?hL:hR;hd=hnd(q-H,normalize(H-(lf?eL:eR)),lf?-1.:1.,lf?step(2.5,prop):step(.5,prop));}else hd=min(hd,hr2)-.09;if(hd<d){d=hd;part=8.;}
 float pm,pr=propD(q,pm);if(pr<d){d=pr;part=pm;}
 vec3 h=transpose(HM)*(q-HC)/HS;gh=h;float v1=(fract(seed*17.3)-.5)*(1.-hero),v2=(fract(seed*29.7)-.5)*(1.-hero);float b0=length(h)-.42;if(b0*HS>d||float(id)==HIDE)return d;float hdS=1e3,hp=3.;
 hdS=smin(ell(h-vec3(0,.02,-.01),vec3(.108,.125,.125)),ell(h-vec3(0,-.055-.012*v2,.02),vec3(.078+.030*v1,.092+.022*v2,.085)),.06);
 hdS=smin(hdS,cap(h,vec3(0,.012,.112),vec3(0,-.028,.112+.030*nose),.010,.019*sqrt(nose)),.022);
 hdS=smin(hdS,ell(vec3(abs(h.x),h.yz)-vec3(.108,-.005,-.01),vec3(.016,.032,.022)),.01);hdS=min(hdS,cap(h,vec3(0,-.09,-.02),vec3(0,-.20,-.04),.055,.06));
 if(beard>.5){float m=ell(h-vec3(0,-.052+.35*h.x*h.x*-4.*.3,.112),vec3(.062+.012*hero,.020+.008*hero,.026));if(beard<3.5&&m<hdS){hdS=m;hp=6.;}
  if(beard>1.5){float L=beard<2.5?.075:beard<3.5?.17:.10;float bd=ell(h-vec3(0,-.075-L*.55,.050),vec3(.080,L,.066));bd=max(bd,h.y+.058);if(bd<hdS){hdS=bd;hp=6.;}}}
 int ht=int(hairT+.5);float hr=1e3;if(ht>0){
  if(ht==1){float an=atan(h.x,h.y),n=vn3(vec3(an*5.,h.z*16.,seed*9.))*.6+vn3(vec3(an*13.,h.z*30.,length(h)*14.))*.4;hr=ell(h-vec3(0,.045,-.045),vec3(.200,.160,.150))-(n-.42)*.10;hr=smax(hr,-ell(h-vec3(0,-.035,.115),vec3(.094,.128,.150)),.022);}
  else{float bk=h.z-.055+.9*max(0.,.045-h.y)-1.1*max(0.,h.y-.075);hr=max(ell(h-vec3(0,.030,-.018),vec3(.124,.132,.138)),bk);
   if(ht==3)hr=min(hr,length(h-vec3(0,.12,-.12))-.062);if(ht==4)hr=min(hr,ell(h-vec3(0,-.10,-.095),vec3(.118,.22,.06)));if(ht==5)hr=max(hr,h.y-.055);
   if(ht==6)hr=min(hr,cap(h,vec3(0,.06,-.13),vec3(0,-.20,-.19),.045,.02));if(ht==7){vec3 s=vec3(abs(h.x),h.yz);hr=min(hr,cap(s,vec3(.12,-.02,-.02),vec3(.15,-.20,.0),.034,.020));}
   if(ht==8)hr=min(hr,ell(h-vec3(0,.055,-.03),vec3(.185,.175,.170))+.012*vn3(h*50.)+max(0.,h.z-.03)*3.);if(ht==9)hr=min(max(hr,h.y-.05),max(abs(h.x)-.018,ell(h-vec3(0,.07,-.02),vec3(.12,.18,.16))));
   if(ht==10){vec3 s=vec3(abs(h.x),h.yz);hr=min(hr,length(s-vec3(.105,.125,-.03))-.055);}if(ht==11)hr=min(hr,ell(h-vec3(0,-.055,-.03),vec3(.150,.115,.13))+max(0.,h.z-.02)*3.);if(ht==12)hr=min(hr,ell(h-vec3(0,.20,-.03),vec3(.085,.12,.085))-.006*sin(h.y*110.));}}
 if(hr<hdS){hdS=hr;hp=5.;}float hh=hatD(h);if(hh<hdS){hdS=hh;hp=4.;}
 if(eyesT>1.5&&eyesT<2.5){vec3 s=vec3(abs(h.x),h.yz)-vec3(.044,.012,.128);float gl=length(vec2(length(s.xy)-.032,s.z))-.0045;gl=min(gl,cap(vec3(abs(h.x),h.yz),vec3(.076,.014,.125),vec3(.112,.016,.0),.004,.004));if(gl<hdS){hdS=gl;hp=18.;}}
 hdS*=HS;if(hdS<d){d=hdS;part=hp;}return d;}
/* creases: at the elbows and knees, round the waist, and hanging down a skirt */
float wool(vec3 q){float u=q.x,L=length(q-sL),R=length(q-sR);vec3 A=q.x<0.?sL:sR,B=q.x<0.?eL:eR,C=q.x<0.?hL:hR;float a=length(q-A-(B-A)*clamp(dot(q-A,B-A)/dot(B-A,B-A),0.,1.)),b=length(q-B-(C-B)*clamp(dot(q-B,C-B)/dot(C-B,C-B),0.,1.));if(min(a,b)<.074&&abs(q.x)>.13){vec3 d=a<b?B-A:C-B;u=dot(q-A,normalize(cross(d,vec3(0,0,1))));}return sin(u*230.+1.6*sin(q.y*15.)*.6);}
float fold(vec3 q,float P){float f=0.;if(P<1.5&&float(id)==HIDE)f+=.0011*wool(q);if(P<1.5){float e=min(length(q-eL),length(q-eR));f=.0075*exp(-e*11.)*sin(dot(q,vec3(38.,92.,30.))+seed*40.);float a=smoothstep(.24,.10,abs(q.y-pel.y-.10));f+=(vn3(vec3(q.x*11.+q.y*13.+seed*20.,q.y*10.,q.z*11.))-.5)*(.006+.012*a);}
 else if(skirt>.5)f=(vn(vec2(atan(q.z,q.x)*5.+seed*30.,q.y*1.3))-.5)*.034*smoothstep(1.02,.55,q.y);else{float e=min(length(q-kL),length(q-kR));f=.0058*exp(-e*9.)*sin(dot(q,vec3(24.,70.,20.))+seed*30.+5.*vn3(q*7.+seed*9.))+(vn3(q*vec3(16.,7.,16.)+seed*20.)-.5)*.008;}return f;}
vec3 stripes(vec3 c,vec3 q){float f=pat;if(f<.5)return c;if(f<1.5)return mix(c,vec3(.93,.88,.78),step(0.,sin(q.y*62.)));if(f<2.5)return c*(.70+.42*step(0.,sin(q.x*46.)*sin(q.y*46.)));if(f<3.5)return q.z>pel.z&&abs(q.x)<.075?vec3(.93,.90,.82):c;if(f<4.5)return q.z>.0&&abs(q.x)<.13&&q.y<chest.y-.1?vec3(.92,.89,.82):c;if(f<5.5)return mix(c,vec3(.94,.90,.80),smoothstep(.022,.016,length(fract(q.xy*vec2(9.,9.)+vec2(floor(q.y*9.)*.5,0.))-.5)*.11*.9));if(f<6.5)return mix(c,vec3(.95,.92,.84),smoothstep(.0,.012,abs(q.x)-.155*wide)+step(0.,q.z)*step(chest.y-.09,q.y)*step(abs(q.x),(q.y-chest.y+.09)*.55));if(f<7.5)return mix(c,vec3(.93,.88,.78),smoothstep(.02,.015,abs(q.y-chest.y+.16)));if(f<8.5)return mix(c,c*.45,step(0.,sin(q.x*70.)));return mix(c,vec3(.95,.78,.30),smoothstep(.014,.010,length(vec2(q.x,mod(q.y,.085)-.042)))*step(0.,q.z));}
void main(){if(ONLY>=0.&&float(id)!=ONLY)discard;setup();vec2 p2=(gl_FragCoord.xy-.5*S)/S.y/Z+vec2(X,Y);vec3 rd=normalize(CF*FL+CR*p2.x+CU*p2.y);
 mat2 T=rot(turn);vec3 ro=(RO-pos)/sc,r=rd;ro.xz*=T;r.xz*=T;vec3 cc=vec3(0,1.05,.1);float bb=dot(cc-ro,r),R2=dot(ro+r*bb-cc,ro+r*bb-cc),RR=1.75;if(R2>RR*RR)discard;float w=sqrt(RR*RR-R2),t=max(bb-w,.02),te=bb+w,d,part;float px=max(.0009,t*.55/(S.y*Z*FL));
 /* walking to the surface and then feeling out its slope share one loop, so body() is only compiled once */
 vec3 q=ro,h=vec3(0),n=vec3(0),v=vec3(0);float P=0.,e=0.;int st=0;bool miss=false;
 for(int i=min(0,id);i<101;i++){vec3 s=st==0?ro+r*t:q+v*e;d=body(s,part);if(st==0){if(d<px||t>te||i>94){miss=t>te||d>px*6.;if(miss)break;q=s;h=gh;P=part;e=max(.0022,px*.9);st=1;v=vec3(1,-1,-1);}else t+=d*.80;}else{n+=v*d;if(st>3)break;st++;v=st==2?vec3(-1,-1,1):st==3?vec3(-1,1,-1):vec3(1);}}
 if(miss)discard;n=normalize(n);
 vec3 al=topc;if(P<1.5){al=stripes(topc,q);float wy=dot(q-pel,normalize(chest-pel));if(wy<.035&&length(q-pel)<.25*wide&&skirt<2.5){al=wy>-.005?(abs(q.x-pel.x)<.022&&q.z>0.?vec3(.80,.66,.32):vec3(.16,.10,.08)):legc;}
  /* sleeves: long with a cuff, or rolled up; a collar; a row of buttons */
  bool lf=q.x<0.;vec3 A=lf?sL:sR,B=lf?eL:eR,C=lf?hL:hR;float uf=dot(q-B,C-B)/dot(C-B,C-B),da=cap(q,B,C,.055,.034),k=fract(seed*5.7);if(da<.012&&uf>-.3){if(k<.36){float ed=k<.18?-.05:.42;if(uf>ed)al=skin;else if(uf>ed-.12)al=mix(al,vec3(.95,.92,.85),.45);}else if(uf>.93)al=skin;else if(uf>.80)al=k<.7?al*.62:mix(al,vec3(.96,.94,.88),.75);}
  float ny=dot(q-neck,normalize(neck-pel)),nk=length((q-neck)-normalize(neck-pel)*ny),v=fract(seed*8.9);if(ny>-.10){if(v<.34){if(nk<.115&&ny>-.035-.3*max(0.,q.z))al=mix(al,vec3(.96,.94,.88),.85);}else if(v<.62){if(q.z>.02&&nk<.085+.02&&abs(q.x)<.075+ny*.62)al=skin;}else if(v<.80&&nk<.12&&ny>-.03)al=mix(propc,al,.25)*(.8+.3*step(0.,sin(ny*260.)));}
  if(v<.34&&q.z>.03&&pat<2.5&&wy>.05&&abs(q.x)<.012+.012*step(length(vec2(q.x,mod(q.y,.082)-.041)),.0125))al=length(vec2(q.x,mod(q.y,.082)-.041))<.0125?vec3(.93,.88,.74):al*.70;}else if(P<2.5){al=legc;if(skirt>2.5)al=stripes(topc,q)*.95;else if(skirt>.5){if(fract(seed*6.1)<.45)al=mix(al,vec3(.95,.92,.84),.8*smoothstep(.02,.0,abs(q.y-(skirt<1.5?.19:.55))-.018));else if(q.y<.17)al*=.66;if(fract(seed*4.3)<.22&&q.z>.05&&abs(q.x)<.13)al=vec3(.94,.92,.86);}else if(min(length(q-fL),length(q-fR))<.13)al*=.70;}
 else if(P<3.5){al=skin;vec2 f=vec2(abs(h.x),h.y);float old=step(.5,hairc.r)*step(.5,hairc.b);al*=.93;if(h.y<-.105)al*=.80;if(f.x>.100&&h.z<.03)al*=1.-.35*smoothstep(.022,.006,length(h.yz-vec2(-.004,-.008)));
  if(h.z>.03){al=mix(al,al*vec3(1.04,.66,.56),.50*smoothstep(.040,.008,length(f-vec2(.062,-.030)))+.45*smoothstep(.030,.008,length(h.xy-vec2(0,-.026))));
   al*=1.-.30*smoothstep(.020,.006,length((h.xy-vec2(0,-.050))*vec2(.8,1.6)));
   al*=1.-.28*smoothstep(.026,.010,length((f-vec2(.040,.026))*vec2(.8,1.5)));if(old>.5)al*=1.-.18*smoothstep(.0022,.0008,abs(fract((h.y-.066)*42.)-.5)/42.)*step(.070,h.y)*step(f.x,.055)-.20*smoothstep(.003,.001,abs(length(f-vec2(.042,.010))-.026))*step(h.y,.004);
   else if(fract(seed*41.)<.16)al*=1.-.25*step(.74,vn(h.xy*230.))*smoothstep(.055,.02,length(f-vec2(.050,-.022)));
   float lx=(fract(seed*7.3)-.5)*.011*sign(h.x);vec2 v=f-vec2(.042,.011);float up=.0128-9.*v.x*v.x,dn=-.0098+7.*v.x*v.x;
   if(eyesT<.5||eyesT>1.5){float in_=min(up-v.y,v.y-dn);al=mix(al,vec3(.90,.87,.80),smoothstep(-.001,.0015,in_));vec2 iv=v-vec2(lx,.001);float ir=length(iv);vec3 ic=fract(seed*23.)<.55?vec3(.20,.10,.05):fract(seed*23.)<.78?vec3(.14,.30,.44):vec3(.20,.32,.16);float ii=step(0.,in_);al=mix(al,ic,ii*smoothstep(.0104,.0088,ir));al=mix(al,vec3(.03,.02,.02),ii*smoothstep(.0056,.0042,ir));al=mix(al,vec3(1.3),ii*smoothstep(.0030,.0018,length(iv-vec2(.0030*sign(h.x),.0042))));al=mix(al,vec3(.10,.06,.05),smoothstep(.0030,.0012,abs(v.y-up))*step(abs(v.x),.029+.003*step(.5,skirt)));al*=1.-.30*smoothstep(.0022,.0008,abs(v.y-up-.0065))*step(abs(v.x),.022);}
   else al=mix(al,vec3(.12,.07,.06),smoothstep(.0036,.0016,abs(v.y+5.*v.x*v.x*sign(smile)))*step(abs(v.x),.024));
   float br=abs(h.y-.046+.25*(f.x-.042)*(fract(seed*3.7)-.5)*2.+4.*(f.x-.044)*(f.x-.044));al=mix(al,hairc*.62,smoothstep(.0072-.05*max(0.,f.x-.044),.0030,br)*step(.017,f.x)*step(f.x,.072));
   vec3 lip=mix(skin*vec3(.80,.42,.38),vec3(.62,.16,.17),.30+.35*step(.5,skirt));float mw=.032+.008*(fract(seed*19.)-.5);
   if(smile>7.){vec2 m=h.xy-vec2(0,-.080);float r=length(m*vec2(.72,1.+.4*step(0.,m.y)))-.019;al=mix(al,lip,smoothstep(.0050,.0030,r));al=mix(al,vec3(.24,.05,.06),smoothstep(.0010,-.0010,r));al=mix(al,vec3(.95,.92,.86),smoothstep(.0010,-.0010,r)*smoothstep(.006,.008,m.y));al=mix(al,vec3(.72,.28,.28),smoothstep(.0010,-.0010,r)*smoothstep(-.009,-.012,m.y));}
   else{float y=h.y+.077-smile*h.x*h.x,w=clamp(1.-f.x*f.x/mw/mw,0.,1.);al=mix(al,lip,.75*step(f.x,mw)*(smoothstep(.0015,-.0008,y-.0075*w*(1.-.5*smoothstep(.007,.0,f.x)))*step(-.0005,y)+smoothstep(-.0015,.0008,y+.0110*w)*step(y,.0005)));al=mix(al,vec3(.26,.08,.08),smoothstep(.0030,.0012,abs(y))*step(f.x,mw+.002));}}}
 else if(P<4.5){al=hatc;if(hat>20.5&&hat<21.5)al=mix(hatc,vec3(.98,.85,.35),step(.5,fract(atan(h.x,h.z)*.875)));if(hat==8.||hat==3.)al=mix(al,al.brg*.7,step(abs(h.y-.108),.018));if(hat==24.&&abs(h.x)>.145)al=vec3(.93,.88,.74);if(hat==13.)al*=.85+.2*sin(h.y*90.+h.x*26.);}
 else if(P<6.5)al=hairc*(.82+.30*vn3(vec3(atan(h.x,h.y)*26.,h.z*40.,length(h)*18.)));else if(P<7.5){al=mix(vec3(.20,.13,.10),legc.brg*.6,step(.7,fract(seed*5.1)));float sy=min(q.y-fL.y+step(.3,length(q-fL))*9.,q.y-fR.y+step(.3,length(q-fR))*9.);if(sy<.018)al=vec3(.10,.07,.06);else if(sy>.066)al*=1.5;}else if(P<8.5)al=skin;
 else if(P<9.5){al=propc;if(prop==1.||prop==2.)al=vec3(.66,.45,.22)*(.8+.35*step(0.,sin(q.y*110.)*sin(atan(q.z,q.x)*22.)));if(prop==16.)al=mix(propc,vec3(.95,.91,.82),step(0.,sin(atan(q.z-hR.z,q.x-hR.x+.05)*4.)));if(prop==25.)al=mix(propc,vec3(.95,.9,.8),step(0.,sin(q.y*34.)));if(prop==8.||prop==9.||prop==18.||prop==11.||prop==12.)al=vec3(.58,.40,.22);if(prop==14.)al=vec3(.83,.58,.27);if(prop==27.)al=mix(propc,vec3(.93,.80,.52),step(.62,fract(q.z*5.)));}
 else if(P<10.5){al=prop==2.?(fract(floor(q.x*9.)*.37+seed)>.5?vec3(.84,.26,.14):vec3(.93,.70,.22)):prop==9.?vec3(.84,.69,.33):propc.gbr;if(prop==12.)al=mix(propc,vec3(.95,.91,.82),step(0.,sin((q.x-hR.x)*19.)));}
 else if(P<11.5)al=vec3(.93,.90,.82);else if(P<12.5)al=vec3(.56,.58,.62);else if(P<13.5)al=vec3(.16,.12,.11);else if(P<14.5)al=vec3(2.6,1.9,.8);else if(P<15.5)al=vec3(.86,.30,.12);else if(P<16.5)al=mix(vec3(.50,.62,.70),vec3(.90,.88,.82),smoothstep(.02,-.05,q.y-(hL.y+hR.y)*.5-.06));else if(P<17.5)al=mix(vec3(.45,.65,.75),vec3(.85,.45,.25),smoothstep(-.02,.02,q.y-(hL.y+hR.y)*.5+.06*sin(q.x*14.)));else if(P<18.5)al=vec3(.12,.10,.10);else{vec2 u=(q.xy-(hL.xy+hR.xy)*.5-vec2(0,.02))/vec2(.58,.318)*vec2(-1.,1.)+.5;float k=g(13).w;al=vec3(.62,.50,.36);if(n.z>.5&&max(abs(u.x-.5),abs(u.y-.5))<.5){vec2 c=vec2(mod(k,8.),7.-floor(k/8.));al=pow(textureLod(SG,(c+clamp(u,.01,.99))/vec2(8.,8.),max(0.,log2(880.*px*1.6))).rgb,vec3(1.9));}}
 if(P<2.5&&px<.012){float e2=.004,f0=0.;vec3 G=vec3(0);for(int j=min(0,id);j<4;j++){vec3 v=j==1?vec3(1,0,0):j==2?vec3(0,1,0):j==3?vec3(0,0,1):vec3(0);float f=fold(q+v*e2,P);if(j==0)f0=f;else G+=v*(f-f0);}G/=e2;n=normalize(n-(G-n*dot(G,n))*.9);al*=clamp(1.+f0*16.,.72,1.16);}
 if(P<1.5&&float(id)==HIDE&&length(q-hL)>.10&&length(q-hR)>.10)al*=.80+.26*smoothstep(-.7,.5,wool(q));
 vec3 nw=n;nw.xz=T*n.xz;
 float oc=clamp(.55+q.y*.42,.55,1.);float df=max(dot(nw,SUN),0.);vec3 c=al*(sunC*df*lightv+mix(gndC,skyC,.5+.5*nw.y)*oc);float dist=t*sc;c=mix(c,fogC,1.-exp(-dist*fogD));c=c/(1.+c*.34)*1.16;
 o=vec4(pow(clamp(c,0.,1.),vec3(.4545*1.55)),.56+.10*fract(seed*13.7)+(P>2.5&&P<6.6?.02:0.));gl_FragDepth=1.-1./(1.+dist*.05);}`;
const QUAD_VS=`#version 300 es
precision highp float;precision highp int;uniform sampler2D D;uniform vec2 S;uniform float X,Y,Z,FL;uniform vec3 RO,CF,CR,CU;flat out int id;out vec2 vq;
void main(){id=gl_InstanceID;vec4 a=texelFetch(D,ivec2(0,id),0);vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vq=c;vec3 v=a.xyz+vec3(0,1.05*a.w,0)-RO;float z=dot(v,CF);if(z<.3){gl_Position=vec4(9,9,9,1);return;}vec2 p=vec2(dot(v,CR),dot(v,CU))/z*FL;float r=1.95*a.w/z*FL;p+=c*r;p=(p-vec2(X,Y))*Z;gl_Position=vec4(p.x*2.*S.y/S.x,p.y*2.,0,1);}`;
const SHADOW_VS=`#version 300 es
precision highp float;precision highp int;uniform sampler2D D;uniform vec2 S;uniform float X,Y,Z,FL;uniform vec3 RO,CF,CR,CU,SUN;flat out int id;out vec2 vq;out float dist;
void main(){id=gl_InstanceID;vec4 a=texelFetch(D,ivec2(0,id),0);vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1);vec2 s=-normalize(SUN.xz+1e-4);float L=min(1.75*length(SUN.xz)/max(SUN.y,.12),4.5);vec2 n=vec2(-s.y,s.x);vq=vec2((c.x*2.-1.)*.5,mix(-.5,L+.4,c.y));vec3 w=a.xyz+vec3(0,.035,0);w.xz+=(n*vq.x+s*vq.y)*a.w;vec3 v=w-RO;float z=dot(v,CF);dist=length(v);vq.y/=1.;if(z<.3){gl_Position=vec4(9,9,9,1);return;}vec2 p=(vec2(dot(v,CR),dot(v,CU))/z*FL-vec2(X,Y))*Z;gl_Position=vec4(vec2(p.x*2.*S.y/S.x,p.y*2.)*z,0,z);}`;
const SHADOW_FS=`#version 300 es
precision highp float;uniform sampler2D D;uniform vec3 SUN,shC;flat in int id;in vec2 vq;in float dist;out vec4 o;
void main(){float li=texelFetch(D,ivec2(5,id),0).w;if(texelFetch(D,ivec2(13,id),0).z>.5)discard;float L=min(1.75*length(SUN.xz)/max(SUN.y,.12),4.5);float u=clamp(vq.y/L,0.,1.);float w=mix(.17,.20,smoothstep(.0,.5,u))*(1.-smoothstep(.82,1.05,u)*.6);float s=smoothstep(w+.05,w-.05,abs(vq.x))*smoothstep(-.12,.02,vq.y)*smoothstep(L+.25,L-.05,vq.y)*li;float b=.55*smoothstep(.45,.05,length(vq*vec2(1.,1.2)));float k=clamp(max(s*.85,b*.8),0.,1.);o=vec4(mix(vec3(1),shC,k),1.);gl_FragDepth=1.-1./(1.+(dist-.12-dist*.004)*.05);}`;

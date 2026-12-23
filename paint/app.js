/* The endless zoom: painting, portrait, painting, portrait… each one sits inside the one before. */
{
const $=i=>document.getElementById(i),cv=$('view'),KEY='finding-einstein-2',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
let E,W=1,H=1,D=1,at=0,view={x:0,y:0,z:1},goal=null,playing=false,last=performance.now(),ringAt=null,hints=0,misses=0,hintsUsed=0,moving=0,failed=false,doneAll=false;
const ROOM=1.45,OPEN=1.2,N=PLACES.length*2-1,nodes=Array.from({length:N},(_,i)=>({i,world:i%2==0,n:i>>1,full:null,found:false,glow:0}));
const A=()=>W/H,cover=()=>Math.max(1,A()/ASPECT);
const inner=i=>{const k=nodes[i];if(i+1>=N)return null;if(k.world)return k.P?.hero?.q?{cx:k.P.hero.q[0]-0,cy:k.P.hero.q[1]-.095*k.S,s:k.S}:null;return k.P?.door||null};
/* ---------- painting jobs, a few tiles a frame ---------- */
function*makeFull(k){const w=Math.round(clamp(H*1.05,560,1050)*ASPECT),h=Math.round(w/ASPECT);
 if(!k.P)k.P=k.world?PLACES[k.n]:portrait(k.n);const P=k.P,sp=E.sceneProg(P);while(!E.ready(sp)||!E.warm())yield'wait';
 if(k.world&&!P.data){E.cam(P);const range=P.hero;E.probe(P);yield'tile';const c=new Crowd(P,E,k.n+1);for(const t of P.troupe)c.group(TROUPE[t],3.2,[range[0]*.9,range[1]*1.1]);yield'tile';c.fill(P.crowd);c.hide(range);c.done();P.map=null;yield'tile'}
 if(k.world)k.S=P.hero.size*1.72/.60;
 const o=E.target(w,h,'byte');yield*E.paint(P,{x:0,y:0,z:1},w,h,o,h/900);k.full=o;k.t=performance.now()}
/* The sharp picture is kept as tiles, like a map: each zoom level twice as fine as the last. What you have seen stays,
   and what you are about to see (around the screen, then one level deeper, then the way in) is painted ahead. */
const TS=512,PAD=24,LMAX=7,CAP=matchMedia('(pointer:coarse)').matches?96:280,tiles=new Map();let fg=null,bg=null,mouse=null,clock=0;
const rho=(k,L)=>k.full.h*2**L,lev=(k,z)=>clamp(Math.ceil(Math.log2(z*H/k.full.h/1.3)),0,LMAX);
function span(k,L,v,grow){const r=rho(k,L)/TS,hx=A()/2/v.z*grow,hy=.5/v.z*grow,mx=Math.ceil(ASPECT*r-.001)-1,my=Math.ceil(r-.001)-1,f=(q,o,m)=>clamp(Math.floor((q+o)*r),0,m);return[f(v.x-hx,ASPECT/2,mx),f(v.x+hx,ASPECT/2,mx),f(v.y-hy,.5,my),f(v.y+hy,.5,my)]}
/* first piece still missing from a view, nearest the middle; everything already there is marked as wanted */
function missing(k,L,v,grow=1){if(L<1||L>LMAX)return null;const[x0,x1,y0,y1]=span(k,L,v,grow),r=rho(k,L)/TS,cx=(v.x+ASPECT/2)*r-.5,cy=(v.y+.5)*r-.5;let m=null,bd=1e9;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=tiles.get(k.i+'/'+L+'/'+x+'/'+y);if(t){t.used=clock;continue}const d=Math.hypot(x-cx,y-cy);if(d<bd){bd=d;m={L,x,y}}}return m}
function urgent(k){const L=lev(k,view.z);return missing(k,L,view)||missing(k,L,view,1.7)}
function ahead(k){const z=view.z,L=lev(k,z),m=mouse||[W/2,H/2],qx=view.x+(m[0]-W/2)/H/z,qy=view.y-(m[1]-H/2)/H/z,deep=f=>({x:qx-(qx-view.x)/f,y:qy-(qy-view.y)/f,z:z*f});
 let t=missing(k,L+1,deep(2),1.15);if(t)return t;if(CAP<200)return null;
 const d=inner(k.i);if(d)for(let l=1;l<=LMAX;l++){const zz=rho(k,l)/H;if(zz*d.s>cover()*.9)break;if(t=missing(k,l,{x:d.cx,y:d.cy,z:zz},.8))return t}
 return missing(k,L+2,deep(4),1)||missing(k,L-1,{...view,z:z/2},1)}
function room(must){if(tiles.size<CAP)return true;let o=null,ok='';for(const[key,t]of tiles)if(!o||t.used<o.used){o=t;ok=key}if(!must&&clock-o.used<2000)return false;E.free(o);tiles.delete(ok);return true}
function*makeTile(k,t){const r=rho(k,t.L),w=TS+2*PAD,o=E.target(TS,TS,'byte');yield*E.paint(k.P,{x:(t.x+.5)*TS/r-ASPECT/2,y:(t.y+.5)*TS/r-.5,z:r/w},w,w,o,k.full.h/900,[t.x*TS-PAD,t.y*TS-PAD],PAD);Object.assign(o,{node:k.i,L:t.L,x:t.x,y:t.y,used:clock,show:0});tiles.set(k.i+'/'+t.L+'/'+t.x+'/'+t.y,o)}
function nextFull(){for(const i of[at+1,at+2,at-1]){const k=nodes[i];if(k&&!k.full){if(!k.P)k.P=k.world?PLACES[k.n]:portrait(k.n);if(E.ready(E.sceneProg(k.P))&&E.warm())return{g:makeFull(k),k}}}return null}
function work(ms){const t0=performance.now();try{for(;;){const k=nodes[at];
  if(!fg){if(!k.full){if(bg&&bg.k===k){fg=bg;bg=null}else fg={g:makeFull(k),k}}else{const t=urgent(k);if(t&&room(true))fg={g:makeTile(k,t)}}}
  let j=fg;if(!j){if(!bg&&moving<.05)bg=nextFull();if(bg&&moving<.05)j=bg;else{const t=ahead(k);if(!t||!room(false))break;j=fg={g:makeTile(k,t)}}}
  const r=j.g.next();if(r.done){if(j===fg)fg=null;else bg=null}else if(r.value=='wait')break;if(performance.now()-t0>ms)break}}catch(e){fail(e);return}
 for(const k of nodes)if(k.full&&Math.abs(k.i-at)>3){E.free(k.full);k.full=null}
 for(const[key,t]of tiles)if(Math.abs(t.node-at)>1){E.free(t);tiles.delete(key)}}
function fail(e){if(failed)return;failed=true;console.error(e);$('card').hidden=true;$('oops').hidden=false;$('why').textContent=/nogl|nofloat/.test(e.message)?"This browser can't run the painting engine. It needs WebGL 2, so try a recent Chrome, Edge, Firefox or Safari.":'The graphics chip gave up partway through a painting. Your place is saved.'}
/* ---------- moving between layers ---------- */
function bound(){const c=cover(),z=view.z,hx=Math.max(0,ASPECT/2-A()/2/z),hy=Math.max(0,.5-.5/z);view.x=clamp(view.x,-hx,hx);view.y=clamp(view.y,-hy,hy);if(at==0)view.z=Math.max(view.z,c)}
function hop(){for(let g=0;g<3;g++){const d=inner(at),k=nodes[at];
  if(d&&nodes[at+1].full){const c=view.z*d.s;if(c>=cover()*1.001&&(k.world?k.found:true)&&!(nodes[at].world&&PLACES[k.n].finale)){view={x:(view.x-d.cx)/d.s,y:(view.y-d.cy)/d.s,z:c};if(goal)goal={x:(goal.x-d.cx)/d.s,y:(goal.y-d.cy)/d.s,z:goal.z*d.s};at++;arrive();continue}}
  if(at>0&&view.z<cover()*.999){const u=inner(at-1);if(!u)return;view={x:u.cx+view.x*u.s,y:u.cy+view.y*u.s,z:view.z*u.s};if(goal)goal={x:u.cx+goal.x*u.s,y:u.cy+goal.y*u.s,z:goal.z*u.s};at--;hints=0;ringAt=null;stat();continue}return}}
let best=0;
function arrive(){hints=0;ringAt=null;stat();const k=nodes[at];if(at<=best)return;best=at;save();if(k.world){say(PLACES[k.n].finale?'The Opera. An Einstein lookalike contest, and the real one is in it.':PLACES[k.n].name+'. He is in here somewhere.',PLACES[k.n].finale?9000:4600);chime(3)}else say('There he is. Now find the speck that is really a painting.',4600)}
/* a pull toward the middle of whatever is opening up */
function settle(){const d=inner(at);if(!d||!nodes[at+1].full||(nodes[at].world&&!nodes[at].found))return;const c=view.z*d.s,w=ss(.22,1,c/cover());if(w<=0)return;const z=Math.max(c,cover()),hx=Math.max(0,ASPECT/2-A()/2/z),hy=Math.max(0,.5-.5/z),lx=clamp((view.x-d.cx)/d.s,-hx,hx),ly=clamp((view.y-d.cy)/d.s,-hy,hy);if(Math.hypot((view.x-d.cx)/d.s,(view.y-d.cy)/d.s)<1.4){view.x=mix(view.x,d.cx+lx*d.s,w);view.y=mix(view.y,d.cy+ly*d.s,w)}}
function zoomAt(px,py,f){const qx=view.x+(px-W/2)/H/view.z,qy=view.y-(py-H/2)/H/view.z;let z=view.z*f;const d=inner(at),shut=nodes[at].world&&(!nodes[at].found||PLACES[nodes[at].n].finale);const top=shut||!d?(d?Math.min(60,.9/d.s*.62):60):1e9;z=Math.min(z,Math.max(top,view.z));if(d&&!shut&&!nodes[at+1].full)z=Math.min(z,Math.max(.5/d.s,view.z));f=z/view.z;view.z=z;view.x=qx-(qx-view.x)/f;view.y=qy-(qy-view.y)/f;goal=null;step()}
function step(){moving=1;settle();hop();bound()}
function fly(x,y,z){goal={x,y,z}}
function glide(dt){if(!goal)return;const r=goal.z/view.z,t=1-Math.exp(-dt*(calm?30:4.5)),l=Math.log(r);if(Math.abs(l)<.004&&Math.hypot(goal.x-view.x,goal.y-view.y)*view.z<.004){view={...goal};goal=null;step();return}
 const d=nodes[at+1]?.full||!inner(at)||goal.z*inner(at).s<.9;let v=clamp(l*t,-dt*1.7,dt*1.7);if(!d&&view.z*inner(at).s>.5)v=0;const nz=view.z*Math.exp(v),k=Math.abs(l)<1e-6?t:1-(1/nz-1/goal.z)/(1/view.z-1/goal.z);const g=goal;view.x=mix(view.x,g.x,clamp(k,t*.6,1));view.y=mix(view.y,g.y,clamp(k,t*.6,1));view.z=nz;step()}
/* ---------- drawing ---------- */
const rect=(cx,cy,w,h,v=view)=>[W/2+(cx-w/2-v.x)*v.z*H,H/2+(cy-h/2-v.y)*v.z*H,w*v.z*H,h*v.z*H];
function draw(dt=0){const g=E.g,k=nodes[at];g.bindFramebuffer(g.FRAMEBUFFER,null);g.disable(g.SCISSOR_TEST);g.clearColor(.95,.92,.85,1);g.clear(g.COLOR_BUFFER_BIT);if(!k.full)return;
 E.blit(k.full.tex,rect(0,0,ASPECT,1));
 /* a finer level only appears once all of it is ready, so the picture sharpens in one go instead of in patches */
 const L=lev(k,view.z),la=k.la??=Array(LMAX+1).fill(0),full=!missing(k,L,view);if(k.lw!==L){k.lw=L;k.lt=clock}const go=full||clock-k.lt>1200,list=[];
 for(let l=1;l<=LMAX;l++){if(l==L&&go)la[l]=Math.min(1,la[l]+dt*(calm?99:5));else if(l>L&&(full||l>L+2))la[l]=Math.max(0,la[l]-dt*5);if(la[l]<.01)continue;
  const[x0,x1,y0,y1]=span(k,l,view,1),r=rho(k,l),q=TS/r;if((x1-x0)*(y1-y0)>400){la[l]=0;continue}for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=tiles.get(k.i+'/'+l+'/'+x+'/'+y);if(!t)continue;t.used=clock;if(!t.show)t.show=la[l]<.3?clock-999:clock;list.push([t.tex,rect((x+.5)*q-ASPECT/2,(y+.5)*q-.5,q,q),la[l]*clamp((clock-t.show)/220,0,1)])}}
 E.tiles(list);
 let d=inner(at),n=nodes[at+1],v=view;if(d&&n.full&&!(k.world&&PLACES[k.n].finale)){const c=v.z*d.s,cc=cover();if(k.world){if(k.glow>.01)E.blit(n.full.tex,rect(d.cx,d.cy,ASPECT*d.s,d.s),k.glow*ss(.10,.34,c),mix(.36,2.6,ss(.38*cc,1*cc,c)))}else E.blit(n.full.tex,rect(d.cx,d.cy,ASPECT*d.s,d.s),1,mix(.46,2.6,ss(.45*cc,1*cc,c)))}}
/* ---------- the game ---------- */
let sayT=0;function say(t,ms=2600){$('say').textContent=t;$('say').classList.remove('off');clearTimeout(sayT);sayT=setTimeout(()=>$('say').classList.add('off'),ms)}
function stat(){const k=nodes[at];$('stat').textContent=k.world?`${k.n+1} of ${PLACES.length}. ${PLACES[k.n].name}`:`${k.n+1} of ${PLACES.length}. Find the speck`}
function found(){const k=nodes[at],P=PLACES[k.n];if(k.found)return dive();k.found=true;save();chime(5);if(P.finale){finish();return}say('Found him!',1800);dive()}
function dive(){const d=inner(at);if(!nodes[at+1].full)say('Hold on, still painting that one.',5000);fly(d.cx,d.cy,cover()*(nodes[at].world?1.02:OPEN)/d.s)}
function finish(){doneAll=true;save();const h=PLACES[nodes[at].n].hero.q;fly(h[0],h[1]-.02,9);setTimeout(()=>{$('score').textContent=`${misses} wrong ${misses==1?'person':'people'} accused, ${hintsUsed} ${hintsUsed==1?'hint':'hints'} used.`;$('end').hidden=false;$('bar').hidden=true;$('again').focus()},3200)}
function click(px,py){if(!playing||goal)return;const k=nodes[at],qx=view.x+(px-W/2)/H/view.z,qy=view.y-(py-H/2)/H/view.z,near=(m)=>fly(qx,qy,view.z*m);
 if(!k.full)return;const d=inner(at);
 if(k.world){const P=k.P,hit=P.people.filter(p=>p.q&&Math.abs(qx-p.q[0])<p.h*.30&&Math.abs(qy-p.q[1])<p.h).sort((a,b)=>a.z-b.z);const h=hit.find(p=>p.hero)||hit[0];
  if(!h){if(view.z<5)near(1.9);return}
  if(h.h*2*view.z*H<46*D){near(2.6);return}
  if(h.hero)return found();if(k.found)return;misses++;note(150,0,.25,'sine',.06);save();
  say(h.white?'Right hair. No mustache.':h.tash?'Right mustache. Wrong hair.':'Not him.',1700);return}
 const r=Math.hypot(qx-d.cx,qy-d.cy);if(r<Math.max(d.s*.5,16*D/H/view.z)){say('In you go.',1500);return dive()}
 const f=k.P.flecks;for(let i=0;i<f.length;i+=4)if(Math.hypot(qx-f[i],qy-f[i+1])<Math.max(f[i+2]*1.3,14*D/H/view.z)&&view.z>1.6){say(['Just a crumb.','A bit of jam.','Ink.','Something green. Best not to ask.','Mustard.'][f[i+3]],1600);return}
 if(view.z<40)near(2.2)}
function hint(){const d=inner(at),k=nodes[at];if(!k.full||!playing)return;let c,s;if(k.world){const q=k.P.hero.q;c=q}else c=[d.cx,d.cy];
 if(k.found&&k.world&&!k.P.finale)return dive();hints++;hintsUsed++;save();const j=rng(at*7+hints),R=k.world?[.30,.11,.045]:[.13,.05,.02],r=Math.min(R[Math.min(hints,3)-1],A()*.40),a=j()*6.28;ringAt={x:c[0]+Math.cos(a)*r*.55,y:c[1]+Math.sin(a)*r*.55,r,t:performance.now()};say(hints<3?'Somewhere in the ring. Ask again for a smaller one.':'Right there.',3000);const vx=A()/2/view.z,vy=.5/view.z;if(Math.abs(ringAt.x-view.x)+r>vx||Math.abs(ringAt.y-view.y)+r>vy)fly(ringAt.x,ringAt.y,Math.max(cover(),Math.min(view.z,.42/r,A()*.46/r)))}
function save(){try{localStorage.setItem(KEY,JSON.stringify({best,found:nodes.filter(k=>k.found).map(k=>k.i),misses,hintsUsed}))}catch{}}
function start(i=0){playing=true;$('card').hidden=$('end').hidden=true;$('bar').hidden=false;cv.classList.add('on');cv.focus({preventScroll:true});stat()}
/* ---------- sound ---------- */
let ac=null,sound=true,nextN=0,beat=0;
function audio(){const C=window.AudioContext||window.webkitAudioContext;if(ac||!C)return;try{ac=new C()}catch{ac=null}}
function note(f,t,d,type='triangle',v=.05){if(!ac||!sound)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.0004,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.05)}
const chime=n=>{for(let i=0;i<n;i++)note(392*2**([0,4,7,12,16][i]/12),i*.09,.9,'triangle',.06)};
const TUNES=[[0,2,4,7,9],[0,3,5,7,10],[0,1,5,7,8],[0,1,4,5,8],[0,4,5,7,11],[0,2,3,7,9],[0,2,5,7,10],[0,2,6,7,11],[0,4,7,9,10],[0,3,6,7,10],[0,2,4,6,9],[0,3,7,8,11]];
function music(){if(!ac||!sound||!playing||document.hidden||ac.state!='running')return;if(ac.currentTime<nextN)return;const n=nodes[at].n,s=TUNES[n],r=rng(n*99+beat),root=130.8*2**([0,-3,2,-5,3,5,-1,-7,1,-4,4,-2][n]/12),slow=[.42,.55,.36,.6,.7,.62,.48,.85,.34,.66,.5,.58][n];if(beat%8==0)note(root/2,0,slow*7,'sine',.05);if(r()<.72)note(root*2**((s[r()*5|0]+(r()<.35?12:0))/12)*(nodes[at].world?1:2),0,slow*3.2,n%3?'triangle':'sine',.022);beat++;nextN=ac.currentTime+slow}
/* ---------- hands ---------- */
const pts=new Map();let drag=0,pin=0;const P2=e=>[e.clientX*D,e.clientY*D];
cv.onpointerdown=e=>{audio();if(!playing)return;try{cv.setPointerCapture(e.pointerId)}catch{}pts.set(e.pointerId,P2(e));if(pts.size==1)drag=0;else drag=99;pin=0};
cv.onpointermove=e=>{if(e.pointerType!='touch')mouse=P2(e);const a=pts.get(e.pointerId);if(!a||!playing)return;const b=P2(e);if(pts.size==1){drag+=Math.hypot(b[0]-a[0],b[1]-a[1])/D;if(drag>5){if(goal)goal=null;/* zoomed right out there is no room to slide, so a drag eases in to make some, keeping hold of the spot you grabbed */
   const gx=view.x+(a[0]-W/2)/H/view.z,gy=view.y-(a[1]-H/2)/H/view.z,room=cover()*ROOM;if(view.z<room)view.z=Math.min(room,view.z*Math.exp(Math.hypot(b[0]-a[0],b[1]-a[1])/D/260));
   view.x=gx-(b[0]-W/2)/H/view.z;view.y=gy+(b[1]-H/2)/H/view.z;bound();moving=1}pts.set(e.pointerId,b)}
 else{pts.set(e.pointerId,b);const[p,q]=[...pts.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]),m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(pin)zoomAt(m[0],m[1],clamp(d/pin,.7,1.4));pin=d}};
cv.onpointerup=e=>{const had=pts.delete(e.pointerId);pin=0;if(had&&!pts.size&&drag<=5){const p=P2(e);click(p[0],p[1])}};cv.onpointercancel=e=>{pts.delete(e.pointerId);pin=0};
cv.addEventListener('wheel',e=>{e.preventDefault();if(!playing)return;audio();const d=e.deltaY*(e.deltaMode==1?18:e.deltaMode==2?300:1);const p=P2(e);zoomAt(p[0],p[1],Math.exp(-clamp(d,-160,160)*(e.ctrlKey?.009:.0022)))},{passive:false});
const zb=f=>{audio();if(!playing)return;const d=inner(at);const z=view.z*f;if(f<1&&at>0&&z<cover()){zoomAt(W/2,H/2,.75);return}fly(view.x,view.y,d&&nodes[at].world&&!nodes[at].found?Math.min(z,Math.max(view.z,.55/d.s)):z)};
$('in').onclick=()=>zb(1.8);$('out').onclick=()=>zb(1/1.8);$('hint').onclick=()=>{audio();hint()};
$('snd').onclick=()=>{audio();sound=!sound;$('snd').textContent=sound?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',sound)};
addEventListener('keydown',e=>{if(!playing||e.ctrlKey||e.metaKey||e.altKey)return;const s=.12/view.z,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,s],ArrowDown:[0,-s]}[e.key];if(m){goal=null;view.z=Math.max(view.z,cover()*ROOM);view.x+=m[0];view.y+=m[1];bound();moving=1;e.preventDefault()}else if(e.key=='+'||e.key=='=')zb(1.5);else if(e.key=='-')zb(1/1.5);else if(e.key=='h')hint()});
$('go').onclick=()=>{audio();reset();start();say(PLACES[0].name+'. Find him.',3600)};
$('again').onclick=()=>{reset();start();say(PLACES[0].name+'. Find him, again.',3600)};$('more').onclick=()=>{$('end').hidden=true;$('bar').hidden=false};
function reset(){for(const k of nodes){k.found=false;k.glow=0}at=0;best=0;view={x:0,y:0,z:cover()*OPEN};goal=null;hints=misses=hintsUsed=0;ringAt=null;doneAll=false;save()}
/* ---------- each frame ---------- */
function size(){const r=Math.min(devicePixelRatio||1,1.6),k=Math.min(1,2600/(innerWidth*r));D=r*k;const w=Math.max(2,Math.round(innerWidth*D)),h=Math.max(2,Math.round(innerHeight*D));if(w==W&&h==H)return;W=w;H=h;cv.width=w;cv.height=h;fg=bg=null;bound();if(view.z<cover())view.z=cover();moving=1}
let shown=false;
function frame(t){if(failed)return;requestAnimationFrame(frame);const dt=Math.min(.12,(t-last)/1000);last=t;size();glide(dt);if(!goal&&!pts.size)moving=Math.max(0,moving-dt*4);clock=t;const k=nodes[at];for(const n of nodes)if(n.found)n.glow=Math.min(1,n.glow+dt*2);
 work(moving>.1?8:13);if(failed)return;draw(dt);
 if(!shown&&k.full&&k.full){shown=true;$('go').disabled=false;$('go').textContent='Start looking';cv.classList.add('on')}
 const c=$('ring').firstElementChild;if(ringAt&&t-ringAt.t<9000){c.setAttribute('cx',(W/2+(ringAt.x-view.x)*view.z*H)/D);c.setAttribute('cy',(H/2-(ringAt.y-view.y)*view.z*H)/D);c.setAttribute('r',ringAt.r*view.z*H/D)}else c.setAttribute('r',0);music()}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail(new Error('lost'))});
try{E=new Painter(cv)}catch(e){fail(e)}
if(E){let s=null;try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
 if(s&&s.best>0){$('resume').hidden=false;$('resume').onclick=()=>{audio();for(const i of s.found||[])if(nodes[i])nodes[i].found=true;misses=s.misses|0;hintsUsed=s.hintsUsed|0;best=clamp(s.best|0,0,N-1);resumeAt(best)}}
 size();requestAnimationFrame(frame)}
/* layers above need their positions before you can zoom back out of a resumed place */
function resumeAt(i){at=i;view={x:0,y:0,z:cover()*(nodes[i].world?OPEN:1.02)};goal=null;start();say('Welcome back.',5000)}
}

/* One portrait per place: same man, different clothes, light, mood, and a different spot to look at. */
/* on: where the next painting hides, in head coordinates. acc: 1 pipe, 2 spectacles, 3 daisy, 4 bow tie */
const SITTINGS=[
 {on:[.88,-.02,.10],s:.0060,spots:[[-.168,.151,.4,1.3],[.10,.035,1.2,2.8],[.012,-.264,1.4,2.8],[.13,.262,.5,2.8],[-.095,-.022,1.3,2.6]],yaw:-.42,roll:.06,gz:[-.012,.004],lid:.095,sm:-.6,pat:0,acc:0,sun:[-.62,.55,.62],key:[2.05,1.66,1.18],bg:['#6b8f78','#e0c27a']},
 {on:[-.24,-.47,.90],more:[[.05,1.12,.28]],s:.010,yaw:.34,roll:-.05,gz:[.03,.02],lid:.105,sm:.2,pat:0,acc:1,sun:[.70,.50,.52],key:[1.55,1.60,1.50],bg:['#30474c','#9db1a4']},
 {on:[.24,.05,.76],more:[[.05,-.90,.62],[-.92,.42,.22]],s:.009,yaw:-.18,roll:.10,gz:[-.03,-.012],lid:.09,sm:-1.2,pat:3,acc:0,sun:[.45,-.15,.88],key:[2.1,1.22,.62],bg:['#2a2348','#8d4a5e']},
 {on:[.22,.50,.70],more:[[-.42,-1.62,.52]],s:.009,yaw:.22,roll:.02,gz:[.0,.03],lid:.07,sm:-.3,pat:0,acc:0,sun:[.40,.85,.35],key:[2.4,2.0,1.45],bg:['#d9a765','#7fb0c4']},
 {on:[.29,.225,.92],more:[[-.42,-1.62,.52],[.05,1.12,.28]],s:.008,yaw:-.30,roll:-.04,gz:[.01,-.035],lid:.085,sm:.3,pat:2,acc:2,sun:[-.75,.35,.55],key:[2.1,1.5,.85],bg:['#4b2c1c','#b98645']},
 {on:[.05,1.12,.28],more:[[.24,.05,.76]],s:.008,yaw:.40,roll:.12,gz:[-.02,.02],lid:.105,sm:-1.4,pat:1,acc:0,sun:[-.85,.20,.48],key:[2.1,1.30,1.05],bg:['#7f8cc0','#f2b7a6']},
 {on:[.03,-.25,1.06],more:[[.88,-.02,.10],[-.10,-.92,.60]],s:.007,yaw:-.52,roll:.03,gz:[-.035,.0],lid:.08,sm:-.5,pat:0,acc:3,sun:[-.80,.30,.50],key:[2.4,1.32,.78],bg:['#8a4a5c','#f0a05c']},
 {on:[-.42,-1.62,.52],more:[[-.265,.29,.86]],s:.007,yaw:.14,roll:-.10,gz:[.0,.035],lid:.11,sm:.4,pat:1,acc:0,sun:[.10,.92,.38],key:[1.1,1.9,1.7],bg:['#0f4c58','#5fc0b0']},
 {on:[.05,-.90,.62],more:[[-.265,.29,.86],[.88,.30,.16]],s:.006,yaw:-.36,roll:.08,gz:[-.02,.012],lid:.085,sm:-.2,pat:3,acc:4,sun:[-.55,.60,.58],key:[2.0,1.75,1.35],bg:['#6e6257','#d8c9a6']},
 {on:[-.92,.42,.22],more:[[.05,-.90,.62]],s:.006,yaw:.48,roll:.0,gz:[.025,.01],lid:.095,sm:-1.0,pat:2,acc:1,sun:[.60,.60,.52],key:[1.9,1.85,1.10],bg:['#2f5a44','#b9cc7c']},
 {on:[-.265,.29,.86],more:[[.88,-.02,.10]],s:.0055,yaw:-.10,roll:-.14,gz:[.0,.04],lid:.115,sm:-1.6,pat:1,acc:3,sun:[-.50,.68,.53],key:[2.2,1.95,1.6],bg:['#5f9ad0','#f3e3b8']}];
const localToView=(g,s)=>{let[x,y,z]=g,a=s.yaw,c=Math.cos(a),n=Math.sin(a);[x,z]=[c*x+n*z,-n*x+c*z];a=s.roll;c=Math.cos(a);n=Math.sin(a);[x,y]=[c*x+n*y,-n*x+c*y];const k=2.15/(7.6-z);return[x*k,(y+.42)*k]};
function portrait(i){const s=SITTINGS[i],c=localToView(s.on,s),sz=Math.min(s.s,.0060),spots=s.spots||[[...c,.7+i*.9,2.6],...(s.more||[]).map((g,j)=>[...localToView(g,s),1.9+i+j*1.3,2.5])];
 return{portrait:true,host:PLACES[i],who:i,key:'at'+i,tile:96,doors:spots.map(([cx,cy,ang,thin])=>({cx,cy,s:sz,ang,thin})),uni:0}}
function sitter(P,i){if(P.sit)return P.sit;const s=SITTINGS[i]||SITTINGS[8],C=P.cam,H=P.hero,L=.25+.75*H.light;return P.sit={RT:[s.roll,s.yaw],GZ:s.gz,LID:s.lid,SM:s.sm,PAT:s.pat,ACC:s.acc,SUN:V.norm([V.dot(C.SUN,C.CR),V.dot(C.SUN,C.CU),-V.dot(C.SUN,C.CF)]),KEY:V.mul(P.sunC,L),SKY:P.skyC,GND:P.gndC,FOG:P.fogC,TC:H.top}}

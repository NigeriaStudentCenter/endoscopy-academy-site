// All 3D equipment is drawn from simple shapes. It is generic on purpose and is not a copy of any maker's product.
import * as T from '../vendor/three.module.min.js';
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:o.r??.55,metalness:o.m??.08,transparent:!!o.a,opacity:o.a??1,emissive:o.e??0,emissiveIntensity:o.ei??1,side:o.s??T.FrontSide});
const box=(w,h,d,m,x=0,y=0,z=0)=>{const k=new T.Mesh(new T.BoxGeometry(w,h,d),m);k.position.set(x,y,z);return k};
const cyl=(a,b,h,m,x=0,y=0,z=0,s=28)=>{const k=new T.Mesh(new T.CylinderGeometry(a,b,h,s),m);k.position.set(x,y,z);return k};
const sph=(r,m,x=0,y=0,z=0)=>{const k=new T.Mesh(new T.SphereGeometry(r,24,18),m);k.position.set(x,y,z);return k};
const tube=(pts,r,m,seg=90)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),seg,r,14,false),m);
const G=(name,...k)=>{const g=new T.Group();g.name=name;k.forEach(x=>g.add(x));g.userData.part=name;return g};
const at=(g,x,y,z)=>{g.position.set(x,y,z);return g};
const W=M(0xf4efec),GR=M(0xb9b0ba),DK=M(0x2c2630),BK=M(0x141217,{r:.35}),CO=M(0x9b5cff),BL=M(0x3f7fd6),SC=()=>M(0x13252b,{e:0x7a2a22,ei:.7}),ST=M(0xc9ced4,{m:.75,r:.28}),GL=M(0xd9eef5,{a:.28,r:.05}),RD=M(0xc8323f),YE=M(0xf3bd3e),GN=M(0x4aa578),PK=M(0xc4a5ff);
const unit=(name,w,h,d,led=0x67e0a0)=>G(name,box(w,h,d,W),box(w*.96,h*.78,.02,M(0xddd3da),0,0,d/2),box(.05,.05,.03,M(led,{e:led}),w*.4,0,d/2+.01),cyl(.05,.05,.04,DK,-w*.36,0,d/2+.02).rotateX(Math.PI/2),box(w*.3,h*.35,.02,BK,0,0,d/2+.01));
const B={
tower(){const g=new T.Group();
 g.add(G('_frame',box(.07,3.9,.07,GR,-.85,1.95,-.45),box(.07,3.9,.07,GR,.85,1.95,-.45),box(1.8,.08,1.1,GR,0,.2,0),...[-.75,.75].flatMap(x=>[-.4,.4].map(z=>sph(.11,DK,x,.08,z))),...[.95,1.65,2.35].map(y=>box(1.75,.05,1,GR,0,y,0))));
 g.add(at(G('Monitor',box(2,1.2,.12,BK),box(1.86,1.06,.02,M(0x3a0d12,{e:0xe06a55,ei:.55}),0,0,.07),new T.Mesh(new T.TorusGeometry(.3,.13,14,40),M(0xf09a86,{e:0xb0402f,ei:.5})).translateZ(.06),box(.12,.5,.1,GR,0,-.7,-.08)),0,4.15,-.3));
 g.add(at(unit('Video processor',1.6,.34,.85),0,2.56,0),at(unit('Light source',1.6,.34,.85,0xffd977),0,1.86,0),at(unit('CO2 insufflator',.76,.34,.8),-.42,2.93,0),at(unit('Image recorder',.76,.3,.8,0x66b6ff),.42,2.91,0));
 g.add(at(G('Keyboard',box(1.4,.05,.4,W),...Array.from({length:30},(_,i)=>box(.09,.03,.07,GR,-.58+(i%10)*.128,.035,-.1+((i/10)|0)*.1))),0,1.4,.72));
 g.add(at(unit('Electrosurgical unit',1.5,.42,.85,0x66b6ff),0,1.2,0));
 g.add(at(G('Water pump',box(.5,.4,.5,W),cyl(.13,.13,.42,GL,.0,.38,0),cyl(.125,.125,.25,M(0x7cc4e8,{a:.6}),0,.32,0)),-.5,.45,.1));
 g.add(at(G('Suction unit',cyl(.22,.2,.6,GL),cyl(.2,.19,.25,M(0xe9a08e,{a:.7}),0,-.15,0),cyl(.24,.24,.06,BL,0,.32,0),cyl(.02,.02,.3,DK,.1,.45,0)),.45,.55,.1));
 g.add(at(G('Endoscope holder',box(.05,.05,.7,ST,0,0,.2),box(.16,.4,.16,BK,0,-.1,.5),tube([[0,-.3,.5],[.1,-1.2,.55],[.35,-1.9,.5],[.1,-2.3,.45],[-.12,-1.7,.5],[-.05,-1.1,.52]],.035,BK)),1.02,3.1,-.1));
 g.position.y=-2.4;return g},
scope(){const g=new T.Group();
 g.add(at(G('Control section',box(.42,1.25,.4,BK),box(.36,.35,.36,DK,0,.75,0)),-1.6,1,0));
 const w=(r,z,m)=>{const k=G('',cyl(r,r,.07,m),...Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return cyl(.06,.06,.08,m,Math.cos(a)*r,0,Math.sin(a)*r)}));k.rotation.x=Math.PI/2;k.position.z=z;return k};
 const wh=G('Angulation wheels',w(.3,.3,GR),w(.21,.43,DK));g.add(at(wh,-1.6,1.15,0));
 g.add(at(G('Suction valve',cyl(.07,.07,.2,RD).rotateZ(Math.PI/2)),-1.3,1.5,0),at(G('Air and water valve',cyl(.07,.07,.2,BL).rotateZ(Math.PI/2)),-1.3,1.25,0));
 g.add(at(G('Biopsy port',cyl(.07,.1,.35,YE).rotateZ(-.8)),-1.28,.42,0));
 g.add(G('Insertion tube',tube([[-1.6,.4,0],[-1.65,-.5,0],[-1.1,-1.5,.1],[0,-1.75,.2],[1.1,-1.35,.1],[1.55,-.5,0],[1.35,.35,0]],.075,M(0x1b1a20,{r:.3}),140)));
 g.add(G('Bending section',tube([[1.35,.35,0],[1.15,.8,0],[.8,1.02,.02],[.45,1,.04]],.078,M(0x35323d,{r:.5}))));
 g.add(at(G('Distal tip',cyl(.1,.085,.24,DK).rotateZ(Math.PI/2),sph(.045,M(0x9fd8ff,{e:0x9fd8ff}),-.12,.03,.03),sph(.03,M(0xffffff,{e:0xfff1c0}),-.12,-.04,.04)),.33,1,.05));
 g.add(G('Universal cord',tube([[-1.6,1.75,0],[-1.3,2.35,-.1],[-.4,2.5,-.2],[.8,2.2,-.3],[1.7,1.9,-.3]],.085,M(0x222028,{r:.35}))));
 g.add(at(G('Connector',box(.6,.42,.42,GR),cyl(.06,.06,.4,ST,.45,.06,0).rotateZ(Math.PI/2),cyl(.1,.1,.2,DK,.38,-.1,.05).rotateZ(Math.PI/2)),1.95,1.88,-.3));
 g.position.y=-.35;return g},
duod(){const g=new T.Group();
 g.add(G('Insertion tube end',cyl(.55,.55,1.4,BK,0,-1.5,0,40)));
 const body=new T.Mesh(new T.CylinderGeometry(.6,.6,1.9,40,1,false,Math.PI*.18,Math.PI*1.64),ST);body.material=M(0xc9ced4,{m:.6,r:.3,s:T.DoubleSide});g.add(G('Distal end housing',body,cyl(.6,.6,.16,ST,0,1,0,40)));
 g.add(at(G('Camera lens',cyl(.12,.12,.1,M(0x6db7ee,{e:0x2a6fb0})).rotateX(Math.PI/2),cyl(.16,.16,.06,DK).rotateX(Math.PI/2)),-.2,.45,.5));
 g.add(at(G('Light guide',cyl(.1,.1,.1,M(0xfff6d5,{e:0xffe9a0})).rotateX(Math.PI/2)),-.2,.1,.5));
 g.add(at(G('Air and water nozzle',box(.12,.07,.12,GR)),-.2,.72,.5));
 g.add(at(G('Elevator',(()=>{const k=box(.24,.55,.1,CO);k.rotation.x=.55;return k})()),.2,.1,.35));
 g.add(at(G('Elevator recess',box(.36,1,.04,M(0x5a3030)),box(.05,1,.3,DK,-.2,0,.12),box(.05,1,.3,DK,.2,0,.12)),.2,.15,.05));
 g.add(G('Channel opening',at(cyl(.13,.13,.12,BK),.2,-.45,.3)));
 g.add(G('Accessory (catheter)',tube([[.2,-.5,.3],[.2,0,.42],[.2,.3,.75],[.2,.45,1.4]],.045,YE)));
 g.rotation.y=.35;return g},
ewd(){const g=new T.Group();
 g.add(G('Machine body',box(2.4,1.5,1.5,W,0,-.6,0),box(2.4,.7,.35,W,0,.5,-.58)));
 g.add(at(G('Control screen',box(.8,.42,.05,BK),box(.7,.32,.02,M(0x1f4f7a,{e:0x3f8fd6}),0,0,.03)),-.6,.55,-.38));
 g.add(at(G('Printer and record',box(.4,.3,.08,GR),box(.26,.35,.01,M(0xffffff),0,-.16,.06)),.35,.55,-.38));
 g.add(at(G('Basin',box(2,.12,1.05,ST),box(1.8,.1,.88,M(0x8fd0ee,{a:.7}),0,.04,0)),0,.17,.15));
 g.add(at(G('Clear lid',(()=>{const k=box(2.05,.05,1.1,GL,0,.35,-.4);k.rotation.x=-.75;return k})()),0,.25,0));
 g.add(at(G('Channel connectors',...[-.3,-.1,.1,.3].map((x,i)=>cyl(.04,.04,.18,[RD,BL,YE,GN][i],x,0,0)),box(.8,.05,.14,DK,0,-.1,0)),.45,.34,-.25));
 g.add(at(G('Endoscope in load',tube([[-.7,0,0],[-.2,0,.33],[.4,0,.25],[.55,0,-.05],[.05,0,-.22],[-.45,0,-.08],[-.1,0,.12],[.25,0,.08]],.045,BK)),-.1,.3,.2));
 g.add(at(G('Chemical drawer',box(1,.6,.04,M(0xe7dde4)),box(.3,.05,.06,DK,0,.2,.03)),-.55,-.85,.77),at(G('Water filters',box(1,.6,.04,M(0xe7dde4)),cyl(.1,.1,.42,BL,-.15,0,.06),cyl(.1,.1,.42,BL,.15,0,.06)),.55,-.85,.77));
 return g},
cabinet(){const g=new T.Group();
 g.add(G('Cabinet body',box(2,.12,.9,W,0,1.9,0),box(2,.12,.9,W,0,-1.9,0),box(.1,3.8,.9,W,-1,0,0),box(.1,3.8,.9,W,1,0,0),box(2,3.8,.06,M(0xe9e2e8),0,0,-.45)));
 g.add(at(G('Glass door',box(1.9,3.6,.04,GL)),0,0,.47));
 g.add(at(G('Status panel',box(1.1,.22,.05,BK),box(.9,.14,.02,M(0x1d6b49,{e:0x39c586}),0,0,.03)),0,1.9,.46));
 [-.55,0,.55].forEach((x,i)=>g.add(G('Hanging endoscope',box(.13,.32,.13,BK,x,1.2,0),tube([[x,1,0],[x-.05,0,0],[x,-1.35,0]],.035,BK))));
 g.add(at(G('Air connections',...[-.55,0,.55].map(x=>cyl(.03,.03,.3,BL,x,0,0)),box(1.6,.05,.05,ST,0,.17,0)),0,1.55,0));
 g.add(at(G('Lock',box(.08,.25,.08,DK)),.88,0,.52));return g},
monitor(){const g=new T.Group();
 g.add(G('Display',box(2.6,1.8,.3,W),box(2.4,1.6,.02,BK,0,0,.16)));
 [['Heart rate',GN,.55],['Blood pressure',RD,.2],['Oxygen saturation',BL,-.15],['Respiration and CO2',YE,-.5]].forEach(([n,m,y])=>{const p=[];for(let i=0;i<=40;i++){const x=-1.1+i*.036;p.push([x,y+(n==='Heart rate'?(i%10===5?.2:i%10===6?-.08:0):n[0]==='R'?((i%14)<8?.13:0):Math.sin(i*.8)*.07),.19])}
  g.add(G(n,tube(p,.014,M(m.color.getHex(),{e:m.color.getHex()}),160),box(.4,.2,.01,M(m.color.getHex(),{e:m.color.getHex(),ei:.6}),.85,y,.18)))});
 g.add(at(G('Alarm light',box(.5,.1,.15,M(0xff5544,{e:0xaa2211}))),0,.98,0));
 g.add(G('Cable ports',...[-.4,-.13,.13,.4].map(y=>cyl(.07,.07,.1,DK,-1.33,y,0).rotateZ(Math.PI/2))));
 g.add(G('Stand',cyl(.07,.07,1.3,ST,0,-1.5,-.1),cyl(.6,.65,.08,GR,0,-2.15,-.1)));g.position.y=.4;return g},
trolley(){const g=new T.Group();
 g.add(G('_frame',box(1.7,2.4,1.1,RD),...[-.7,.7].flatMap(x=>[-.4,.4].map(z=>sph(.12,DK,x,-1.3,z)))));
 [['Airway drawer',.75],['Breathing drawer',.25],['Circulation drawer',-.25],['Drugs drawer',-.75]].forEach(([n,y],i)=>g.add(at(G(n,box(1.55,.42,.06,W),box(.5,.05,.08,DK,0,.08,.04),box(.4,.12,.02,[BL,GN,CO,YE][i],-.5,-.1,.04)),0,y,.57)));
 g.add(at(G('Defibrillator',box(.8,.55,.6,YE),box(.4,.28,.02,BK,-.1,.05,.31),sph(.05,RD,.28,.05,.31)),-.35,1.48,0));
 g.add(at(G('Suction',cyl(.17,.15,.5,GL),cyl(.18,.18,.05,BL,0,.27,0)),.5,1.47,.15));
 g.add(at(G('Oxygen cylinder',cyl(.17,.17,1.6,M(0xf2f2f2)),sph(.17,M(0xffffff),0,.8,0),cyl(.05,.05,.2,ST,0,1,0)),1.08,-.2,0));
 g.add(at(G('Seal and checklist',box(.5,.65,.03,M(0xffffff)),box(.3,.03,.02,DK,0,.18,.02),box(.3,.03,.02,DK,0,.05,.02)),-.9,.3,.1).rotateY(-Math.PI/2));g.position.y=-.2;return g},
esu(){const g=new T.Group();g.add(G('Generator',box(2.4,1,1.3,W,0,.3,0)),at(G('Settings screen',box(1.1,.6,.03,BK),box(1,.5,.02,M(0x203a5c,{e:0x3a6fae}),0,0,.02)),-.4,.35,.66),at(G('Instrument sockets',...[0,.3,.6].map(x=>cyl(.09,.09,.08,x?BL:YE,x,0,0).rotateX(Math.PI/2))),.45,.1,.68),at(G('Return electrode socket',cyl(.12,.12,.08,GN).rotateX(Math.PI/2)),.6,.5,.68));
 g.add(at(G('Foot pedal',box(1,.12,.6,DK),box(.42,.12,.45,YE,-.24,.1,0),box(.42,.12,.45,BL,.24,.1,0)),-.6,-1.1,.9));
 g.add(at(G('Return electrode',box(.8,.03,1,M(0xd7dce2)),box(.35,.035,.9,ST,-.19,.01,0),box(.35,.035,.9,ST,.19,.01,0)),1,-1.1,.8));
 g.add(at(G('Argon gas cylinder',cyl(.22,.22,1.7,M(0x355e4b)),sph(.22,M(0x355e4b),0,.85,0),cyl(.06,.06,.2,ST,0,1.1,0)),-1.6,-.3,0));return g},
pump(){const g=new T.Group();g.add(at(G('CO2 insufflator',box(1.3,.6,1,W),box(.5,.25,.02,BK,-.2,0,.51),cyl(.06,.06,.1,YE,.4,0,.52).rotateX(Math.PI/2)),-1,.5,0),at(G('CO2 cylinder',cyl(.22,.22,1.8,M(0x8b8f96)),sph(.22,M(0x8b8f96),0,.9,0)),-1.95,-.1,0));
 g.add(at(G('Water pump',box(1,.6,.9,W),cyl(.22,.22,.1,DK,0,0,.48).rotateX(Math.PI/2)),.7,.5,0),at(G('Sterile water bottle',cyl(.25,.25,.8,GL),cyl(.24,.24,.55,M(0x7cc4e8,{a:.6}),0,-.1,0),cyl(.1,.1,.12,BL,0,.45,0)),1.6,.5,0),at(G('Water foot pedal',box(.5,.12,.5,DK),box(.35,.08,.35,BL,0,.08,0)),.6,-.8,.6),G('Tubing',tube([[1.6,.95,0],[1.4,1.4,.2],[.8,1.2,.4],[.7,.6,.5]],.03,GL)));return g},
transport(){const g=new T.Group();g.add(G('Trolley',box(2.4,.08,1.2,ST,0,-.2,0),box(2.4,.08,1.2,ST,0,-1.1,0),...[-1.1,1.1].flatMap(x=>[-.5,.5].map(z=>cyl(.04,.04,1.6,ST,x,-.6,z))),...[-1.1,1.1].flatMap(x=>[-.5,.5].map(z=>sph(.1,DK,x,-1.45,z)))));
 g.add(at(G('Used-scope tray',box(1.05,.3,1,RD),box(.95,.04,.9,M(0x3a1015),0,.15,0)),-.58,0,0),at(G('Rigid lid, marked used',box(1.07,.05,1.02,M(0xe06a6f)),box(.5,.02,.25,YE,0,.03,0)),-.58,.42,0));
 g.add(at(G('Ready-scope tray',box(1.05,.3,1,GN),box(.95,.04,.9,M(0xe8f7ee),0,.15,0)),.58,-.95,0),at(G('Release label',box(.35,.02,.22,M(0xffffff))),.58,-.76,.3));
 g.add(at(G('Used endoscope',tube([[-.3,0,.2],[0,0,.32],[.3,0,.1],[.1,0,-.25],[-.25,0,-.15],[-.05,0,.05]],.035,BK)),-.58,.2,0));return g},
department(){const g=new T.Group();g.userData.rooms={};
 const rooms=[['Reception',-4.5,2.6,2.6,2,0xe3c8ff],['Waiting area',-4.5,.2,2.6,2.3,0xd3c4ff],['Admission room',-1.7,2.6,2.4,2,0xf0c6fa],['Assessment room',-1.7,.2,2.4,2.3,0xdbb5f2],['Procedure room',1.4,1.75,3.2,3.7,0xa981f5],['Recovery room',-3.1,-2.4,5.4,2.3,0xe4dcff],['Decontamination area',4.8,2.6,2.8,2,0xaab0ff],['Equipment storage',4.8,.2,2.8,2.3,0xc8a9ee],['Medicines area',.9,-2.4,1.9,2.3,0xd9a6ec],['Emergency trolley',2.75,-2.4,1.3,2.3,0xc96fdc],["Manager's office",4.95,-2.4,2.5,2.3,0xcfc3f2]];
 g.add(box(13,.15,8.3,M(0x45248a),0,-.15,.05));
 rooms.forEach(([n,x,z,w,d,c])=>{z=-z;const r=G(n,box(w-.08,.08,d-.08,M(c)));const wall=M(0xf7f2ff),h=.75;r.add(box(w-.08,h,.07,wall,0,h/2,-d/2+.05),box(.07,h,d-.08,wall,-w/2+.05,h/2,0));at(r,x,0,z);
  const bed=(X,Z)=>{r.add(box(.55,.22,1.15,W,X,.32,Z),box(.5,.1,.3,PK,X,.46,Z-.38),box(.05,.25,.05,GR,X-.2,.12,Z+.4),box(.05,.25,.05,GR,X+.2,.12,Z+.4))};const per=(X,Z,c2)=>{r.add(cyl(.09,.14,.42,M(c2),X,.3,Z,14),sph(.1,M(0x8a5a44),X,.62,Z))};
  if(n==='Reception'){r.add(box(1.4,.4,.4,CO,0,.25,.2),box(.3,.22,.04,BK,.2,.56,.2));per(0,-.35,0x6d28d9)}
  if(n==='Waiting area'){[-.7,-.2,.3,.8].forEach(X=>r.add(box(.36,.1,.36,BL,X,.25,-.5),box(.36,.35,.06,BL,X,.45,-.68)));per(-.2,-.45,0xf3bd3e);per(.8,-.45,0x4aa578)}
  if(n==='Admission room'){bed(.4,0);per(-.4,.1,0x6d28d9)}
  if(n==='Assessment room'){r.add(box(.9,.06,.5,W,.1,.42,0),box(.06,.4,.06,GR,-.25,.2,0),box(.06,.4,.06,GR,.45,.2,0));per(-.6,.1,0x6d28d9);per(.6,-.5,0xc8323f)}
  if(n==='Procedure room'){bed(-.3,.2);r.add(box(.5,1.1,.4,GR,.9,.6,-.6),box(.65,.42,.06,M(0x3a0d12,{e:0xe06a55}),.9,1.35,-.5),box(.3,.8,.3,W,-1.1,.45,-1.1));per(.4,.35,0x4aa578);per(-.95,-.1,0x6d28d9)}
  if(n==='Recovery room'){[-1.8,-.6,.6,1.8].forEach(X=>{bed(X,-.1);r.add(box(.03,.7,1.5,M(0xb7d3ee,{a:.7}),X+.6,.4,-.2))});per(-1.2,.6,0x6d28d9)}
  if(n==='Decontamination area'){r.add(box(.7,.6,.6,W,-.8,.35,-.5),box(.55,.04,.45,M(0x7cc4e8),-.8,.66,-.5),box(.7,.7,.6,GR,.1,.4,-.5),box(.02,.75,1.6,RD,.6,.4,0),box(.5,1,.4,GL,1,.55,-.6));per(-.5,.25,0xf3bd3e)}
  if(n==='Equipment storage'){[-.8,0,.8].forEach(X=>r.add(box(.6,1,.4,GL,X,.55,-.8),box(.05,.7,.05,BK,X,.55,-.8)))}
  if(n==='Medicines area'){r.add(box(1.2,.9,.4,W,0,.5,-.85),box(.5,.3,.03,GN,-.3,.65,-.64),box(.5,.3,.03,YE,.3,.65,-.64))}
  if(n==='Emergency trolley'){r.add(box(.55,.7,.4,RD,0,.45,0),box(.3,.2,.25,YE,0,.9,0),cyl(.08,.08,.7,W,.36,.45,0))}
  if(n==="Manager's office"){r.add(box(1.1,.06,.5,M(0x8a5a44),0,.45,0),box(.4,.28,.03,BK,0,.65,-.1),box(.5,.8,.25,M(0xd8c3b5),.8,.45,-.85));per(0,-.5,0x45248a)}
  g.add(r)});
 return g}
};
window.Scene3D=function(host,kind,opt={}){
 host.classList.add('stage');const cv=document.createElement('canvas');host.append(cv);let R;
 try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){cv.remove();host.insertAdjacentHTML('beforeend','<p style="padding:20px">3D is not available in this browser. Use the list instead.</p>');return{parts:[],dispose(){},focus(){},pin(){},dead:true}}
 R.setPixelRatio(Math.min(devicePixelRatio,2));const sc=new T.Scene();sc.add(new T.HemisphereLight(0xf6f0ff,0x402080,2.1));const l=new T.DirectionalLight(0xffffff,2.2);l.position.set(4,8,6);sc.add(l);const l2=new T.DirectionalLight(0xc9a6ff,.9);l2.position.set(-6,3,-4);sc.add(l2);
 const g=B[kind]();sc.add(g);const dep=kind==='department';const cam=new T.PerspectiveCamera(dep?30:36,1,.1,100);
 let th=opt.th??(dep?.0:.45),ph=opt.ph??(dep?.86:.18),rad=opt.r??(dep?17.5:({tower:9,ewd:5.8,duod:5.6,scope:7.4,pump:6.6,transport:5.6,trolley:6.8,esu:6.6,cabinet:7.6}[kind]||7.4)),drag=null,moved=0,hover=null,vis=true,raf,dirty=true;
 const parts=[...new Set(g.children.filter(c=>c.userData.part&&c.userData.part[0]!=='_').map(c=>c.userData.part))];const byName=n=>g.children.filter(c=>c.userData.part===n);
 g.traverse(o=>{if(o.isMesh)o.material=o.material.clone()});
 const glow=(n,on)=>byName(n).forEach(c=>c.traverse(o=>{if(o.isMesh){o.userData.e??=o.material.emissive.getHex();o.userData.i??=o.material.emissiveIntensity;o.material.emissive.setHex(on?0x9b5cff:o.userData.e);o.material.emissiveIntensity=on?.55:o.userData.i}}));
 const pins={};let sel=null;const api={parts,dispose(){cancelAnimationFrame(raf);ro.disconnect();io.disconnect();removeEventListener('pointermove',mv);removeEventListener('pointerup',up);R.dispose();g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})},
  focus(n){if(sel)glow(sel,false);sel=n;if(n)glow(n,true);Object.entries(pins).forEach(([k,p])=>p.classList.toggle('on',k===n));dirty=true},
  pin(n,text){const b=document.createElement('button');b.className='pin';b.textContent=text||n;b.onclick=()=>opt.pick&&opt.pick(n);host.append(b);pins[n]=b;dirty=true},clearPins(){for(const k in pins){pins[k].remove();delete pins[k]}},turn(d){th+=d;dirty=true},zoom(f){rad=Math.max(3,Math.min(26,rad*f));dirty=true}};
 const ray=new T.Raycaster(),v=new T.Vector2();const hit=e=>{const b=cv.getBoundingClientRect();v.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(v,cam);const h=ray.intersectObjects(g.children,true).map(x=>{let o=x.object;while(o&&!(o.userData.part&&o.parent===g))o=o.parent;return o?.userData.part}).filter(Boolean).find(n=>n[0]!=='_'&&!/^(Glass door|Clear lid)$/.test(n)||false);return h};
 cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];moved=0};const mv=e=>{if(!drag){return}const dx=e.clientX-drag[0],dy=e.clientY-drag[1];moved+=Math.abs(dx)+Math.abs(dy);th-=dx*.008;if(e.pointerType==='mouse')ph=Math.max(-.3,Math.min(1.35,ph+dy*.006));if(dep){th=Math.max(-.9,Math.min(.9,th));ph=Math.max(.4,ph)}drag=[e.clientX,e.clientY];dirty=true},up=e=>{if(drag&&moved<8&&e.target===cv){const n=hit(e);if(n&&opt.pick)opt.pick(n)}drag=null};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>drag=null);
 cv.onpointermove=e=>{if(drag)return;const n=hit(e);cv.style.cursor=n?'pointer':'grab'};
 if(!opt.noWheel)cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();api.zoom(1+e.deltaY*.001)},{passive:false});
 const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true};const ro=new ResizeObserver(size);ro.observe(host);const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(host);size();
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;const p=new T.Vector3(),bb=new T.Box3();
 const draw=()=>{raf=requestAnimationFrame(draw);if(!vis)return;if(opt.spin&&!drag&&!still){th+=.0025;dirty=true}if(!dirty)return;dirty=false;
  const k=rad*Math.max(1,(dep?1.62:1.05)/cam.aspect);cam.position.set(Math.sin(th)*Math.cos(ph)*k,Math.sin(ph)*k,Math.cos(th)*Math.cos(ph)*k);cam.lookAt(0,dep?-.3:0,0);R.render(sc,cam);
  for(const n in pins){bb.makeEmpty();byName(n).slice(0,1).forEach(c=>bb.expandByObject(c));bb.getCenter(p);if(dep)p.y=1.05;p.project(cam);pins[n].style.left=(p.x+1)/2*100+'%';pins[n].style.top=(1-p.y)/2*100+'%'}};draw();
 return api};
window.Scene3D.kinds=Object.keys(B);dispatchEvent(new Event('scene3d'));

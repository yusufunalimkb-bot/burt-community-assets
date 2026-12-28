/* BÜRT RACE — BÜRT Tank tracked heavy vehicle model.
 * Original fictional game asset; capped decorative barrel only, no weapon operation.
 * API: BurtTankModel.createCar(THREE, scene, paintColor)
 * Front faces +Z. update(state,input,dt) matches BurtRaceStage1's vehicle renderer.
 */
(function(root){'use strict';
function createCar(T,scene,paintColor){
 if(!T||!scene)throw new Error('BurtTankModel requires THREE and scene.');
 var group=new T.Group();group.name='BÜRT TANK / tracked heavy';scene.add(group);
 var unit=new T.Group();unit.name='TankHull';group.add(unit);
 var bodyColor=Number.isFinite(Number(paintColor))?Number(paintColor):0x1c5bb9;
 function mat(c,m,r,e,ei){return new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e||0,emissiveIntensity:ei||0});}
 var blue=mat(bodyColor,.72,.28),blue2=mat(0x2891da,.66,.24),blueDark=mat(0x0d2a53,.72,.30),dark=mat(0x131b25,.66,.38),trackMat=mat(0x2b3641,.68,.58),rubber=mat(0x0a0d12,.05,.9),steel=mat(0x8ba4b8,.88,.25),cyan=mat(0x41e0f6,.42,.22,0x0b7895,1.1),white=mat(0xdcf6ff,.08,.18,0x8ce8ff,1.5),red=mat(0xff3848,.1,.22,0x9f1020,1.1),orange=mat(0xff8e2c,.38,.32,0x6b2400,.35);
 var glass=new T.MeshPhysicalMaterial({color:0x2a5473,metalness:.5,roughness:.15,transparent:true,opacity:.82,clearcoat:.9});
 function box(p,n,w,h,d,x,y,z,m,rx,ry,rz){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.name=n;o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=o.receiveShadow=true;p.add(o);return o;}
 function cyl(p,n,r,l,x,y,z,m,axis){var o=new T.Mesh(new T.CylinderGeometry(r,r,l,32),m);o.name=n;o.position.set(x,y,z);if(axis==='x')o.rotation.z=Math.PI/2;else if(axis==='z')o.rotation.x=Math.PI/2;o.castShadow=o.receiveShadow=true;p.add(o);return o;}
 function prism(p,n,pts,y0,y1,m){var sh=new T.Shape();pts.forEach(function(v,i){if(!i)sh.moveTo(v[0],-v[1]);else sh.lineTo(v[0],-v[1]);});sh.closePath();var g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.045,bevelThickness:.04,curveSegments:1});g.rotateX(-Math.PI/2);var o=new T.Mesh(g,m);o.name=n;o.position.y=y0;o.castShadow=o.receiveShadow=true;p.add(o);return o;}
 box(unit,'Lower armored chassis',2.72,.50,4.58,0,.79,0,dark);
 prism(unit,'Main cobalt hull',[[-1.15,-2.25],[1.15,-2.25],[1.38,-1.78],[1.38,1.72],[1.12,2.20],[-1.12,2.20],[-1.38,1.72],[-1.38,-1.78]],.78,1.72,blue);
 prism(unit,'Angled front armor',[[-1.22,1.42],[1.22,1.42],[1.10,2.16],[.78,2.34],[-.78,2.34],[-1.10,2.16]],1.18,1.78,blue2);
 box(unit,'Front chin',2.78,.28,.30,0,.70,2.24,dark);box(unit,'Front cyan trim',1.85,.075,.10,0,.84,2.42,cyan);
 for(var s=-1;s<=1;s+=2){
  box(unit,'Front corner guard '+s,.25,.42,.46,s*1.25,.72,2.16,blueDark);box(unit,'Headlamp '+s,.48,.14,.07,s*.82,1.08,2.30,white);box(unit,'Front marker '+s,.12,.10,.06,s*1.21,.99,2.26,cyan);
  box(unit,'Upper track fender '+s,.36,.20,3.15,s*1.43,1.57,0,blue);box(unit,'Fender edge '+s,.08,.10,3.12,s*1.63,1.55,0,cyan);box(unit,'Lower skirt '+s,.15,.28,3.45,s*1.51,.63,0,blueDark);
  box(unit,'Side signature light '+s,.045,.055,2.5,s*1.655,1.12,-.08,cyan);box(unit,'Rear side lamp '+s,.07,.12,.34,s*1.50,.93,-2.22,red);
  for(var q=0;q<7;q++)cyl(unit,'Armor bolt '+s+' '+q,.045,.035,s*1.65,1.52,-1.42+q*.473,steel,'x');
 }
 function trackPath(){var a=[],yc=.72,r=.67,straight=1.62,steps=20;for(var i=0;i<=steps;i++){var t=-Math.PI/2+Math.PI*i/steps;a.push([yc+r*Math.cos(t),straight+r*Math.sin(t)]);}for(var j=0;j<=steps;j++){var u=Math.PI/2+Math.PI*j/steps;a.push([yc+r*Math.cos(u),-straight+r*Math.sin(u)]);}return a;}
 var path=trackPath(),rollerGroups=[];
 for(var side=-1;side<=1;side+=2){
  var x=side*1.42,w=.48,pos=[],ind=[];path.forEach(function(p){pos.push(x-w/2,p[0],p[1],x+w/2,p[0],p[1]);});
  for(var k=0;k<path.length;k++){var j=(k+1)%path.length,a=k*2,b=a+1,c=j*2+1,d=j*2;ind.push(a,d,c,a,c,b);}
  var bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.setIndex(ind);bg.computeVertexNormals();var belt=new T.Mesh(bg,rubber);belt.name='Track belt '+side;unit.add(belt);
  var shoes=new T.InstancedMesh(new T.BoxGeometry(w*.95,.105,.19),trackMat,38),dummy=new T.Object3D();shoes.name='Segmented tread pads '+side;shoes.castShadow=shoes.receiveShadow=true;
  for(var n=0;n<38;n++){var ix=Math.floor(n*path.length/38),p=path[ix],z=path[(ix+1)%path.length];dummy.position.set(x,p[0],p[1]);dummy.rotation.set(Math.atan2(z[0]-p[0],z[1]-p[1]),0,0);dummy.updateMatrix();shoes.setMatrixAt(n,dummy.matrix);}unit.add(shoes);shoes.instanceMatrix.needsUpdate=true;
  var rollers=[];for(var ri=0;ri<5;ri++){var zz=-1.48+ri*.74,rr=ri===0||ri===4?.43:.39;rollers.push(cyl(unit,'Road roller '+side+' '+ri,rr,.38,x,.72,zz,dark,'x'));cyl(unit,'Roller steel face '+side+' '+ri,rr*.68,.405,x+side*.012,.72,zz,steel,'x');cyl(unit,'Roller cobalt hub '+side+' '+ri,rr*.25,.43,x+side*.025,.72,zz,blue2,'x');cyl(unit,'Roller cyan cap '+side+' '+ri,rr*.11,.45,x+side*.04,.72,zz,cyan,'x');}
  cyl(unit,'Front idler '+side,.53,.40,x,.72,1.62,blueDark,'x');cyl(unit,'Rear drive wheel '+side,.55,.40,x,.72,-1.62,blueDark,'x');cyl(unit,'Drive hub '+side,.28,.43,x+side*.025,.72,-1.62,cyan,'x');
  for(var ur=0;ur<3;ur++)cyl(unit,'Upper track roller '+side+' '+ur,.16,.34,x,1.20,-.95+ur*.95,steel,'x');
  rollerGroups.push(rollers);
 }
 var turret=new T.Group();turret.name='Rotating decorative turret';turret.position.set(0,1.82,-.20);unit.add(turret);
 cyl(turret,'Turret rotation ring',.94,.18,0,0,0,steel,'y');cyl(turret,'Turret gasket',.88,.12,0,.08,0,dark,'y');
 prism(turret,'Turret armor',[[-.86,-1.05],[.86,-1.05],[1.04,-.78],[1.04,.56],[.77,.98],[-.77,.98],[-1.04,.56],[-1.04,-.78]],.14,.76,blue);
 prism(turret,'Turret roof armor',[[-.72,-.84],[.72,-.84],[.84,-.62],[.84,.48],[.62,.78],[-.62,.78],[-.84,.48],[-.84,-.62]],.73,.88,blue2);
 box(turret,'Roof inset',1.10,.045,.78,0,.91,-.10,blueDark);
 // Solid-ended decorative silhouette only; no internal mechanics or firing function.
 cyl(turret,'Capped cosmetic front barrel',.205,1.65,0,.53,1.15,blueDark,'z');cyl(turret,'Barrel collar',.29,.20,0,.53,.44,steel,'z');cyl(turret,'Solid barrel cap',.22,.10,0,.53,2.00,blue2,'z');
 for(var bs=-1;bs<=1;bs+=2)box(turret,'Barrel cyan accent '+bs,.045,.045,1.30,bs*.155,.66,1.22,cyan);
 cyl(turret,'Hatch ring',.27,.09,0,.97,-.48,steel,'y');cyl(turret,'Hatch center',.21,.07,0,1.04,-.48,blueDark,'y');
 for(var ts=-1;ts<=1;ts+=2){box(turret,'Turret cheek '+ts,.15,.31,.78,ts*.98,.40,-.12,blueDark);box(turret,'Turret accent '+ts,.055,.08,.60,ts*1.065,.47,-.12,cyan);box(turret,'Roof sensor '+ts,.24,.16,.28,ts*.58,1,-.58,dark);box(turret,'Sensor glass '+ts,.14,.07,.12,ts*.58,1.09,-.58,cyan);box(turret,'Rear turret armor '+ts,.20,.20,.42,ts*.82,.55,-.75,blue);}
 function brandTex(word){var c=document.createElement('canvas');c.width=1024;c.height=320;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,320);g.addColorStop(0,'#0b1b2d');g.addColorStop(1,'#122d45');x.fillStyle=g;x.fillRect(0,0,1024,320);x.lineWidth=10;x.strokeStyle='#45d8f2';x.beginPath();x.roundRect(12,12,1000,296,34);x.stroke();x.lineWidth=3;x.strokeStyle='#286eaa';x.beginPath();x.roundRect(28,28,968,264,24);x.stroke();x.font='900 164px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e8f9ff';x.shadowColor='#2aa6db';x.shadowBlur=18;x.fillText(word,512,163);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}
 function brand(side,word){box(unit,'Brand plate '+word,.045,.40,1.42,side*1.68,1.30,-.05,dark);var p=new T.Mesh(new T.PlaneGeometry(1.24,.30),new T.MeshBasicMaterial({map:brandTex(word),transparent:true,side:T.DoubleSide}));p.name='Side branding '+word;p.position.set(side*1.707,1.30,-.05);p.rotation.y=side*Math.PI/2;unit.add(p);}
 brand(-1,'BÜRT');brand(1,'TANK');
 box(unit,'Rear deck',2.35,.24,.40,0,1.40,-2.19,blueDark);box(unit,'Rear lightbar',1.80,.09,.07,0,1.19,-2.34,red);
 for(var us=-1;us<=1;us+=2)box(unit,'Underbody glow '+us,.035,.05,2.5,us*1.26,.43,0,cyan);
 var shadow=new T.Mesh(new T.CircleGeometry(1.92,40),new T.MeshBasicMaterial({color:0x07111b,transparent:true,opacity:.30,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.025;group.add(shadow);
 group.scale.set(.82,.90,.90);
 return {group:group,turret:turret,tracks:rollerGroups,wheelSpin:0,update:function(state,input,dt){group.position.set(state.x,.06,state.z);group.rotation.y=state.yaw;this.wheelSpin+=(state.forwardSpeed||0)*dt/.56;rollerGroups.forEach(function(row){row.forEach(function(w){w.rotation.x=this.wheelSpin;},this);});if(input&&Number.isFinite(input.turretYaw))turret.rotation.y=input.turretYaw;shadow.material.opacity=state.drifting?.36:.28;},dispose:function(){group.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(function(m){m.dispose();});else o.material.dispose();}});if(group.parent)group.parent.remove(group);}};
}
root.BurtTankModel=Object.freeze({createCar:createCar});if(typeof module!=='undefined'&&module.exports)module.exports=root.BurtTankModel;
})(typeof window!=='undefined'?window:globalThis);

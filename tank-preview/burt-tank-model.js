/* BÜRT RACE — Tank heavy-class racing vehicle model
 * Drop-in Three.js vehicle factory compatible with BurtRaceStage1's update contract.
 * Front faces +Z. No weapons or combat functionality; this is an armored race car.
 * Usage: BurtTankModel.createCar(THREE, scene, 0x195bb1)
 */
(function (root) {
  'use strict';
  function createCar(T, scene, paintColor) {
    if (!T || !scene) throw new Error('BurtTankModel requires THREE and a scene.');
    var group = new T.Group(); group.name = 'BÜRT Tank — Heavy Class'; scene.add(group);
    var body = new T.Group(); body.name = 'TankBody'; group.add(body);
    var paintHex = Number.isFinite(Number(paintColor)) ? Number(paintColor) : 0x195bb1;
    var paint = new T.MeshStandardMaterial({ color: paintHex, metalness: 0.72, roughness: 0.27 });
    var blue = new T.MeshStandardMaterial({ color: 0x34a4e0, metalness: 0.65, roughness: 0.23, emissive: 0x062c45, emissiveIntensity: 0.25 });
    var dark = new T.MeshStandardMaterial({ color: 0x111923, metalness: 0.62, roughness: 0.35 });
    var glass = new T.MeshPhysicalMaterial({ color: 0x315f79, metalness: 0.35, roughness: 0.12, transparent: true, opacity: 0.86, clearcoat: 0.8, clearcoatRoughness: 0.08 });
    var rubber = new T.MeshStandardMaterial({ color: 0x0d1116, roughness: 0.94, metalness: 0.02 });
    var rim = new T.MeshStandardMaterial({ color: 0x9cb8cd, metalness: 0.88, roughness: 0.24 });
    var cyan = new T.MeshStandardMaterial({ color: 0x4fe0f5, emissive: 0x087b9a, emissiveIntensity: 1.4, metalness: 0.35, roughness: 0.24 });
    var head = new T.MeshStandardMaterial({ color: 0xdcf8ff, emissive: 0x8ce8ff, emissiveIntensity: 1.8, roughness: 0.18 });
    var tail = new T.MeshStandardMaterial({ color: 0xff3448, emissive: 0xa31324, emissiveIntensity: 1.2, roughness: 0.2 });
    var orange = new T.MeshStandardMaterial({ color: 0xff9534, emissive: 0x6b2400, emissiveIntensity: 0.4, metalness: 0.45, roughness: 0.3 });
    function addBox(parent,name,w,h,d,x,y,z,material,rx,ry,rz) {
      var mesh = new T.Mesh(new T.BoxGeometry(w,h,d),material); mesh.name=name; mesh.position.set(x,y,z);
      mesh.rotation.set(rx||0,ry||0,rz||0); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
    }
    addBox(body,'Underslung chassis',2.42,.34,4.36,0,.50,0,dark);
    addBox(body,'Armored lower sill',2.56,.39,3.85,0,.78,0,dark);
    addBox(body,'Main blue armored shell',2.42,.66,3.95,0,1,0,paint);
    addBox(body,'Front sloped deck',1.96,.25,1.36,0,1.30,1.52,paint,-.10,0,0);
    addBox(body,'Hood center spine',.34,.055,1.18,0,1.445,1.48,blue);
    for(var side=-1;side<=1;side+=2){
      addBox(body,'Side armor '+side,.18,.43,2.95,side*1.27,.94,-.02,blue);
      addBox(body,'Lower side guard '+side,.23,.22,3.42,side*1.31,.61,-.03,dark);
      addBox(body,'Cyan side pinstripe '+side,.035,.045,2.34,side*1.39,1.04,-.06,cyan);
      addBox(body,'Side inset '+side,.03,.19,.84,side*1.405,1.12,-.12,dark);
      for(var vent=0;vent<4;vent++) addBox(body,'Side vent '+side+'-'+vent,.035,.045,.12,side*1.41,1.31,-.80+vent*.19,dark);
    }
    addBox(body,'Nose armor cap',1.82,.16,.66,0,1.34,1.91,paint);
    addBox(body,'Front bumper core',2.62,.26,.23,0,.64,2.18,dark);
    addBox(body,'Front bumper highlight',1.66,.10,.11,0,.77,2.30,blue);
    addBox(body,'Front splitter',2.48,.065,.42,0,.43,2.13,dark);
    for(var hs=-1;hs<=1;hs+=2){
      addBox(body,'Headlight '+hs,.56,.11,.07,hs*.68,1.09,2.15,head);
      addBox(body,'Corner running light '+hs,.10,.08,.06,hs*1.04,.91,2.11,cyan);
      addBox(body,'Bumper end cap '+hs,.22,.33,.30,hs*1.25,.67,2.15,orange);
      addBox(body,'Hood vent '+hs,.24,.025,.44,hs*.58,1.455,1.55,dark,0,0,hs*.1);
    }
    addBox(body,'Cockpit lower frame',1.62,.58,1.92,0,1.43,-.20,dark);
    addBox(body,'Smoked canopy',1.48,.54,1.70,0,1.56,-.20,glass);
    addBox(body,'Roof armor panel',1.68,.16,1.42,0,1.83,-.12,paint);
    addBox(body,'Roof center insert',.50,.035,.94,0,1.925,-.16,dark);
    addBox(body,'Roof cyan lightbar',1.28,.075,.15,0,1.94,.45,cyan);
    for(var rs=-1;rs<=1;rs+=2){
      addBox(body,'Side window '+rs,.035,.36,.82,rs*.83,1.56,-.15,glass,.04,0,rs*.04);
      addBox(body,'Window divider '+rs,.075,.43,.07,rs*.85,1.55,-.16,dark);
      addBox(body,'Roof marker '+rs,.22,.08,.13,rs*.67,1.94,-.76,orange);
    }
    addBox(body,'Rear deck',2.10,.16,.56,0,1.12,-1.70,paint);
    addBox(body,'Rear diffuser',2.42,.22,.28,0,.49,-2.06,dark);
    addBox(body,'Rear lightbar',1.72,.095,.075,0,.98,-2.15,tail);
    addBox(body,'Rear wing support',1.45,.10,.22,0,1.53,-1.76,dark);
    addBox(body,'Rear wing',2.18,.12,.50,0,1.63,-1.83,blue);
    function makeWheel(x,z,isFront,label){
      var pivot=new T.Group();pivot.name='WheelPivot_'+label;pivot.position.set(x,.62,z);body.add(pivot);
      var spin=new T.Group();pivot.add(spin);
      var tire=new T.Mesh(new T.CylinderGeometry(.57,.57,.49,32),rubber);tire.rotation.z=Math.PI/2;tire.castShadow=true;tire.receiveShadow=true;spin.add(tire);
      for(var k=0;k<18;k++){var a=2*Math.PI*k/18;var lug=new T.Mesh(new T.BoxGeometry(.47,.115,.17),dark);lug.position.set(0,.588*Math.cos(a),.588*Math.sin(a));lug.rotation.x=a;lug.castShadow=true;spin.add(lug);}
      var rimFace=new T.Mesh(new T.CylinderGeometry(.405,.405,.095,32),rim);rimFace.rotation.z=Math.PI/2;rimFace.position.x=x<0?-.255:.255;spin.add(rimFace);
      var inset=new T.Mesh(new T.CylinderGeometry(.315,.315,.105,28),dark);inset.rotation.z=Math.PI/2;inset.position.x=x<0?-.31:.31;spin.add(inset);
      var hub=new T.Mesh(new T.CylinderGeometry(.145,.145,.12,24),blue);hub.rotation.z=Math.PI/2;hub.position.x=x<0?-.37:.37;spin.add(hub);
      var center=new T.Mesh(new T.CylinderGeometry(.072,.072,.13,20),rim);center.rotation.z=Math.PI/2;center.position.x=x<0?-.43:.43;spin.add(center);
      for(var sp=0;sp<5;sp++){var angle=2*Math.PI*sp/5;var spoke=new T.Mesh(new T.BoxGeometry(.045,.34,.07),rim);spoke.position.set(x<0?-.34:.34,.245*Math.cos(angle),.245*Math.sin(angle));spoke.rotation.x=angle;spin.add(spoke);}
      var pts=[];for(var n=0;n<=18;n++){var theta=-Math.PI/2+Math.PI*n/18;pts.push(new T.Vector3(x+(x<0?-.17:.17),.62+.72*Math.cos(theta),z+.72*Math.sin(theta));}
      var archCurve=new T.CatmullRomCurve3(pts);body.add(new T.Mesh(new T.TubeGeometry(archCurve,24,.075,7,false),dark));
      var caliper=new T.Mesh(new T.BoxGeometry(.11,.24,.12),cyan);caliper.position.set(x+(x<0?-.15:.15),.73,z+.30);body.add(caliper);
      return {pivot:pivot,spin:spin,front:isFront,label:label};
    }
    var wheels=[makeWheel(-1.34,1.34,true,'LF'),makeWheel(1.34,1.34,true,'RF'),makeWheel(-1.34,-1.34,false,'LR'),makeWheel(1.34,-1.34,false,'RR')];
    var shadow=new T.Mesh(new T.CircleGeometry(1.7,32),new T.MeshBasicMaterial({color:0x07111b,transparent:true,opacity:.28,depthWrite:false}));
    shadow.rotation.x=-Math.PI/2;shadow.position.y=.035;group.add(shadow);group.scale.set(.78,.95,.95);
    return {group:group,wheels:wheels,wheelSpin:0,update:function(state,input,dt){group.position.set(state.x,.06,state.z);group.rotation.y=state.yaw;this.wheelSpin+=state.forwardSpeed*dt/.57;wheels.forEach(function(w){w.spin.rotation.x=this.wheelSpin;w.pivot.rotation.y=w.front?(input.steer||0)*.34:0;},this);shadow.material.opacity=state.drifting?.35:.26;},dispose:function(){group.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(function(m){m.dispose();});else o.material.dispose();}});if(group.parent)group.parent.remove(group);}};
  }
  root.BurtTankModel=Object.freeze({createCar:createCar});
  if(typeof module!=='undefined'&&module.exports)module.exports=root.BurtTankModel;
})(typeof window!=='undefined'?window:globalThis);

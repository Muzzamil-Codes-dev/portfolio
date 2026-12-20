import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function makeAgent(kind: number) {
  const root = new T.Group(), head = new T.Group();
  const shell = new T.MeshStandardMaterial({color:0xf1f2f4, roughness:.36, metalness:.18});
  const graphite = new T.MeshStandardMaterial({color:0x424752, metalness:.6});
  const glass = new T.MeshStandardMaterial({color:0x101218, roughness:.19, metalness:.35});
  const gold = new T.MeshStandardMaterial({color:0xffbd18, emissive:0x764000});
  const led = new T.MeshBasicMaterial({color:0xffdb58});
  function part(parent:T.Group, material:T.Material, x:number,y:number,z:number,w:number,h:number,d:number,r=.09) {
    const mesh = new T.Mesh(new RoundedBoxGeometry(w,h,d,2,r),material);
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  function disc(parent:T.Group,m:T.Material,x:number,y:number,z:number,r:number,depth:number){
    const mesh=new T.Mesh(new T.CylinderGeometry(r,r,depth,40),m);
    mesh.rotation.x=Math.PI/2;
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  const heavy=kind===1, scout=kind===2;
  root.add(head);
  head.position.y=1.36;
  part(root,graphite,0,.76,0,.44,.48,.42);
  part(root,glass,0,-.44,0,.86,.68,.57,.2);
  part(root,graphite,0,.2,-.43,1,1.16,.55,.18);
  part(root,shell,0,.23,0,heavy?1.58:1.25,1.13,.88,.32);
  part(root,graphite,0,-.16,.43,.56,.085,.06);
  if(kind!==3)part(root,gold,0,.33,.445,.34,.12,.05);
  for(const side of [-1,1]){
    const s=side;
    const x=s*(heavy?.48:.37);
    part(root,graphite,x,-1.12,0,.35,1.22,.39).rotation.z=s*.13;
    part(root,shell,x,-.87,0,.46,.57,.52,.16).rotation.z=s*.14;
    disc(root,glass,x,-1.18,.21,.14,.1);
    part(root,shell,x+s*.06,-1.55,0,heavy?.62:.43,.65,.57,.14);
    part(root,heavy?gold:graphite,x+s*.06,-1.72,0,heavy?.63:.44,.08,.58);
    part(root,glass,x+s*.08,-2,.1,heavy?.72:.54,.21,.89);
    part(root,shell,x+s*.08,-1.91,.13,heavy?.7:.52,.25,.82);
    const arm=new T.Group();
    arm.position.set(s*(heavy?1:.82),.54,0);
    arm.rotation.z=s*(scout?.42:.22);
    root.add(arm);
    part(arm,graphite,0,-.52,0,.29,1.18,.34);
    part(arm,heavy?gold:shell,0,-.08,0,heavy?.65:.45,.55,.61,.19);
    const elbow=new T.Group();
    arm.add(elbow);
    elbow.position.y=-.72;
    elbow.rotation.x=kind===0?-1.15:heavy&&s===1?-1.65:-.28;
    elbow.rotation.z=-s*(kind===0?.83:.27);
    part(elbow,shell,0,-.32,0,heavy?.6:.42,.66,.53,.16);
    part(elbow,graphite,0,-.66,0,.34,.22,.37);
    for(const f of [-1,1]) part(elbow,glass,f*.11,-.84,0,.15,.26,.26);
    part(head,graphite,s*.77,0,0,.25,.52,.54,.12);
    if(scout || (heavy && s===-1)){
      part(head,graphite,s*.67,.52,0,.07,.82,.08).rotation.z=-s*.24;
      part(head,gold,s*.76,.92,0,.13,.16,.14);
    }
  }
  part(head,shell,0,0,0,heavy?1.42:1.67,heavy?.91:1.19,1.16,heavy?.18:.42);
  part(head,glass,0,0,.41,heavy?1.33:1.57,heavy?.58:.86,.53,.26);
  if(kind===3){
    part(head,gold,0,.49,0,1.74,.36,1.28,.18);
    part(head,gold,0,.36,.12,1.94,.095,1.56);
    part(head,gold,0,.64,0,.19,.17,1.1);
    for(const side of [-1,1]){
      disc(head,graphite,side*.31,-.06,.68,.255,.1);
      disc(head,glass,side*.31,-.06,.74,.205,.06);
      disc(head,led,side*.31,-.06,.78,.098,.04);
      part(root,graphite,side*.38,.3,.426,.12,.72,.06);
    }
    for(let j=0;j<3;j++)part(root,gold,(j-1)*.15,.15+j*.05,.49,.09,.12+j*.1,.05);
  } else if(scout){
    for(const s of [-1,1]){
      disc(head,graphite,s*.36,0,.66,.34,.21);
      disc(head,gold,s*.36,0,.78,.265,.05);
      disc(head,glass,s*.36,0,.82,.225,.06);
      disc(head,led,s*.36,0,.86,.095,.04);
    }
  } else if(heavy){
    part(head,led,0,0,.68,1.04,.09,.04);
    disc(root,graphite,1.23,-.2,.89,.3,.23);
    disc(root,gold,1.23,-.2,1.03,.19,.08);
  } else {
    for(const s of [-1,1]) part(head,led,s*.28,0,.68,.105,.32,.05);
    const pad=part(root,graphite,0,-.25,.94,1.11,.76,.09);
    pad.rotation.x=-.35;
    part(root,gold,0,-.25,1,.32,.06,.06);
  }
  return {root,head};
}

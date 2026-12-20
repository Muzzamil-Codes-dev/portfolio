import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function makeAgent(kind: number) {
  const root = new T.Group(), head = new T.Group();
  const shell = new T.MeshStandardMaterial({color:[0xe4e0d6,0xc5cbd0,0xd7deda,0xece5d9][kind], roughness:.62, metalness:.12});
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
  const stage=new T.Group();
  stage.add(root);
  const limbs:{hip:T.Group;knee:T.Group;foot:T.Group;arm:T.Group}[]=[];
  // The deck turns with the model so dragging always preserves foot contact.
  part(stage,graphite,0,-2.215,0,2.23,.22,3.18,.1);
  part(stage,glass,0,-2.11,0,1.93,.06,3.12);
  const tread = new T.InstancedMesh(new T.BoxGeometry(1.89,.016,.033),graphite,16);
  stage.add(tread);
  const transform = new T.Matrix4();
  for(const side of [-1,1]){
    part(stage,gold,side*1.04,-2.113,.96,.072,.04,.74);
    part(stage,glass,side*.82,-2.225,1.586,.34,.076,.022);
  }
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
    const hip=new T.Group(),knee=new T.Group(),foot=new T.Group();
    root.add(hip);
    hip.position.set(x,-.5,0);
    hip.add(knee);
    knee.position.y=-.68;
    knee.add(foot);
    foot.position.y=-.68;
    part(hip,graphite,0,-.34,0,.32,.73,.34);
    part(hip,shell,0,-.29,0,.46,.42,.5,.12);
    disc(knee,glass,0,0,.17,.15,.13);
    disc(knee,graphite,0,0,.24,.086,.025);
    part(knee,graphite,0,-.37,0,.33,.72,.36);
    part(knee,shell,0,-.36,0,heavy?.57:.45,.46,.54,.11);
    part(knee,heavy?gold:graphite,0,-.48,.265,.28,.052,.022);
    part(foot,glass,0,-.153,.09,heavy?.69:.54,.132,.86,.06);
    part(foot,shell,0,-.05,.12,heavy?.66:.51,.23,.77,.105);
    const arm=new T.Group();
    arm.position.set(s*(heavy?1:.82),.54,0);
    arm.rotation.z=s*(scout?.42:.22);
    root.add(arm);
    limbs.push({hip,knee,foot,arm});
    disc(head,glass,s*.875,0,0,.215,.08).rotation.set(0,0,Math.PI/2);
    disc(head,gold,s*.92,0,0,.098,.025).rotation.set(0,0,Math.PI/2);
    part(arm,graphite,0,-.52,0,.29,1.18,.34);
    part(arm,heavy?gold:shell,0,-.08,0,heavy?.65:.45,.55,.61,.19);
    const elbow=new T.Group();
    arm.add(elbow);
    elbow.position.y=-.72;
    elbow.rotation.x=kind===0?-1.15:heavy&&s===1?-1.65:-.28;
    elbow.rotation.z=-s*(kind===0?.83:.27);
    part(elbow,shell,0,-.32,0,heavy?.6:.42,.66,.53,.16);
    part(elbow,graphite,0,-.66,0,.34,.22,.37);
    if(heavy && s===1){
      const probe=new T.Group();
      elbow.add(probe);
      probe.position.y=-.84;
      probe.rotation.x=Math.PI/2;
      disc(probe,graphite,0,0,0,.245,.32);
      disc(probe,glass,0,0,.165,.205,.04);
      disc(probe,gold,0,0,.195,.145,.035);
    } else {
      for(const f of [-1,1]) part(elbow,glass,f*.11,-.84,0,.15,.26,.26);
    }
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
  } else {
    for(const s of [-1,1]) part(head,led,s*.28,0,.68,.105,.32,.05);
    const pad=part(root,graphite,0,-.25,.94,1.11,.76,.09);
    pad.rotation.x=-.35;
    part(root,gold,0,-.25,1,.32,.06,.06);
  }
  // Solve both leg angles from the ankle target. The planted foot travels
  // backwards at belt speed, while the other foot lifts and swings forward.
  function walk(phase:number, moving:boolean){
    const bob=moving?.045*Math.cos(phase*4*Math.PI):0;
    root.position.y=-.145-bob;
    root.position.x=moving?.047*Math.sin(phase*2*Math.PI):0;
    for(let i=0;i<16;i++){
      const z=1.5-((i*.2+phase*1.6)%3.2);
      tread.setMatrixAt(i,transform.makeTranslation(0,-2.078,z));
    }
    tread.instanceMatrix.needsUpdate=true;
    limbs.forEach(({hip,knee,foot,arm},i)=>{
      const u=(phase+i*.5)%1;
      const swing=Math.max(0,2*u-1);
      const z=moving?(u<.5?.4-1.6*u:-.4*Math.cos(swing*Math.PI)):0;
      const lift=moving?.22*Math.sin(swing*Math.PI)**2:0;
      const down=1.215-bob-lift;
      const bend=2*Math.acos(Math.min(1,Math.hypot(down,z)/1.36));
      hip.rotation.x=-Math.atan2(z,down)-bend/2;
      knee.rotation.x=bend;
      foot.rotation.x=-hip.rotation.x-bend;
      arm.rotation.x=z*(kind===0?.09:heavy&&i===1?.15:.86);
    });
  }
  return {stage,head,walk};
}

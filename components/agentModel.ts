import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Soft radial falloff used for the light around eyes and lamps. */
function glowTexture() {
  const n = 64, data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const d = Math.hypot((i % n) - 31.5, Math.floor(i / n) - 31.5) / 31.5;
    data.set([255, 255, 255, 255 * Math.max(0, 1 - d) ** 2.2], i * 4);
  }
  const texture = new T.DataTexture(data, n, n);
  texture.magFilter = texture.minFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** 0 Analyst, 1 Debugger, 2 Retriever, 3 Engineer. */
export function makeAgent(kind: number) {
  const root = new T.Group(), head = new T.Group(), eyes = new T.Group();
  const shell = new T.MeshPhysicalMaterial({color:[0xddd8cc,0xb3bcc4,0xcad3cf,0xdcd2c0][kind], roughness:.38, clearcoat:.7, clearcoatRoughness:.22});
  const graphite = new T.MeshStandardMaterial({color:0x4b4d51, metalness:.6, roughness:.42});
  const rubber = new T.MeshStandardMaterial({color:0x25262a, roughness:.78});
  const glass = new T.MeshPhysicalMaterial({color:0x0b0d12, roughness:.12, clearcoat:1, clearcoatRoughness:.05});
  const gold = new T.MeshPhysicalMaterial({color:0xffbe1f, roughness:.34, clearcoat:.6, clearcoatRoughness:.2});
  const paper = new T.MeshStandardMaterial({color:0xfffdf6, roughness:.85});
  const led = new T.MeshBasicMaterial({color:0xffd34d, toneMapped:false});
  const halo = new T.MeshBasicMaterial({color:0xffb21c, map:glowTexture(), transparent:true, opacity:.55, blending:T.AdditiveBlending, depthWrite:false, toneMapped:false});

  function add(parent:T.Group, geometry:T.BufferGeometry, material:T.Material, x:number, y:number, z:number) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x,y,z);
    mesh.castShadow = mesh.receiveShadow = material!==led && material!==halo;
    parent.add(mesh);
    return mesh;
  }
  const part = (parent:T.Group, m:T.Material, x:number, y:number, z:number, w:number, h:number, d:number, r=.09) =>
    add(parent, new RoundedBoxGeometry(w,h,d,r>.1?6:3,Math.min(r,w/2,h/2,d/2)), m, x,y,z);
  const ball = (parent:T.Group, m:T.Material, x:number, y:number, z:number, r:number) =>
    add(parent, new T.SphereGeometry(r,28,20), m, x,y,z);
  function disc(parent:T.Group, m:T.Material, x:number, y:number, z:number, r:number, depth:number) {
    const mesh = add(parent, new T.CylinderGeometry(r,r,depth,40), m, x,y,z);
    mesh.rotation.x = Math.PI/2;
    return mesh;
  }
  const ring = (parent:T.Group, m:T.Material, x:number, y:number, z:number, r:number, tube:number, arc=Math.PI*2) =>
    add(parent, new T.TorusGeometry(r,tube,12,44,arc), m, x,y,z);
  const glow = (parent:T.Group, x:number, y:number, z:number, w:number, h=w) =>
    add(parent, new T.PlaneGeometry(w,h), halo, x,y,z);
  /** Tapered limb segment with rounded ends, hanging from top to bottom. */
  function limb(parent:T.Group, m:T.Material, top:number, bottom:number, r0:number, r1:number, depth=1.08) {
    const points:T.Vector2[] = [], c = Math.min(.1,r0*.6,r1*.6);
    for (let i=0;i<=6;i++) { const a=i/6*Math.PI/2; points.push(new T.Vector2(Math.max(.0001,r1-c+c*Math.sin(a)), bottom+c-c*Math.cos(a))); }
    for (let i=0;i<=6;i++) { const a=i/6*Math.PI/2; points.push(new T.Vector2(r0-c+c*Math.cos(a), top-c+c*Math.sin(a))); }
    points.unshift(new T.Vector2(0,bottom)); points.push(new T.Vector2(0,top));
    const mesh = add(parent, new T.LatheGeometry(points,32), m, 0,0,0);
    mesh.scale.z = depth;
    return mesh;
  }

  const heavy=kind===1, scout=kind===2, engineer=kind===3;
  const stage=new T.Group();
  stage.add(root);
  const limbs:{hip:T.Group;knee:T.Group;foot:T.Group;arm:T.Group}[]=[];

  // The deck turns with the model so dragging always preserves foot contact.
  part(stage,graphite,0,-2.225,0,2.26,.2,3.2,.1);
  part(stage,rubber,0,-2.11,0,1.86,.06,3.1,.03);
  const tread = new T.InstancedMesh(new T.BoxGeometry(1.82,.016,.033),graphite,16);
  tread.receiveShadow = true;
  stage.add(tread);
  const transform = new T.Matrix4();
  for(const side of [-1,1]){
    part(stage,graphite,side*1.03,-2.1,0,.13,.09,3.06,.045);
    part(stage,led,side*1.03,-2.05,.95,.045,.02,.8,.01);
    part(stage,led,side*.78,-2.225,1.6,.34,.045,.02,.01);
  }

  // Torso: chest shell over a ribbed waist and a separate pelvis.
  root.add(head);
  head.position.y=1.36;
  limb(root,rubber,.92,.6,.17,.2);
  ring(root,graphite,0,.77,0,.2,.035).rotation.x=Math.PI/2;
  part(root,shell,0,.33,0,heavy?1.52:1.24,.88,.88,.34);
  part(root,graphite,0,.3,-.42,.86,.78,.34,.14);
  for(let i=0;i<3;i++) ring(root,i===1?graphite:rubber,0,-.12-i*.1,0,.33-i*.02,.075).rotation.x=Math.PI/2;
  limb(root,rubber,-.02,-.4,.3,.28);
  part(root,shell,0,-.47,0,.8,.34,.6,.16);
  part(root,graphite,0,-.47,.29,.26,.15,.06,.03);
  if(!engineer){
    part(root,graphite,0,.38,.425,.48,.23,.05,.05);
    part(root,led,-.1,.38,.455,.16,.055,.02,.01);
    disc(root,led,.13,.38,.455,.034,.02);
  }

  for(const s of [-1,1]){
    const x=s*(heavy?.46:.36);
    const hip=new T.Group(),knee=new T.Group(),foot=new T.Group();
    root.add(hip);
    hip.position.set(x,-.5,0);
    hip.add(knee);
    knee.position.y=-.68;
    knee.add(foot);
    foot.position.y=-.68;
    ball(hip,graphite,0,-.02,0,.21);
    limb(hip,rubber,-.05,-.68,.15,.14);
    limb(hip,shell,-.1,-.53,heavy?.27:.24,heavy?.23:.2);
    ball(knee,graphite,0,0,0,.18);
    disc(knee,shell,0,0,.15,.125,.09);
    disc(knee,gold,0,0,.2,.055,.02);
    limb(knee,rubber,-.05,-.68,.14,.13);
    limb(knee,shell,-.15,-.57,heavy?.25:.21,heavy?.29:.24,1.14);
    ring(knee,heavy?gold:graphite,0,-.49,0,heavy?.275:.229,.022).rotation.x=Math.PI/2;
    ball(foot,graphite,0,0,0,.15);
    const w=heavy?.62:.5;
    part(foot,rubber,0,-.169,.1,w+.03,.1,.86,.05);
    part(foot,shell,0,-.06,.1,w,.22,.78,.11);
    part(foot,heavy?gold:graphite,0,-.1,.41,w*.84,.12,.18,.06);

    const arm=new T.Group();
    arm.position.set(s*(heavy?.98:.8),.54,0);
    arm.rotation.z=s*(scout?.42:.22);
    root.add(arm);
    limbs.push({hip,knee,foot,arm});
    ball(arm,graphite,-s*.08,-.04,0,.23);
    const pad=ball(arm,heavy?gold:shell,s*.03,-.01,0,heavy?.38:.29);
    pad.scale.set(1,.92,1.06);
    limb(arm,rubber,-.05,-.72,.14,.13);
    limb(arm,shell,-.27,-.6,heavy?.22:.18,heavy?.2:.165);
    const elbow=new T.Group();
    arm.add(elbow);
    elbow.position.y=-.72;
    elbow.rotation.x=kind===0?-1.15:heavy&&s===1?-1.65:engineer&&s===1?-1.05:-.28;
    elbow.rotation.z=-s*(kind===0?.83:.27);
    ball(elbow,graphite,0,0,0,.165);
    limb(elbow,shell,-.09,-.6,heavy?.23:.17,heavy?.28:.215);
    ring(elbow,heavy?graphite:gold,0,-.53,0,heavy?.265:.205,.02).rotation.x=Math.PI/2;
    limb(elbow,rubber,-.52,-.7,.13,.12);
    if(heavy && s===1){
      // Inspection probe: a lit lens held by three prongs.
      const probe=new T.Group();
      elbow.add(probe);
      probe.position.y=-.82;
      probe.rotation.x=Math.PI/2;
      disc(probe,graphite,0,0,0,.25,.3);
      ring(probe,gold,0,0,.15,.235,.035);
      disc(probe,glass,0,0,.15,.2,.05);
      ring(probe,led,0,0,.18,.12,.018);
      glow(probe,0,0,.2,.62);
      for(let i=0;i<3;i++){
        const a=i*Math.PI*2/3+Math.PI/2;
        part(probe,graphite,Math.cos(a)*.27,Math.sin(a)*.27,.19,.075,.075,.32,.035);
      }
    } else {
      const hand=new T.Group();
      elbow.add(hand);
      hand.position.y=-.77;
      part(hand,graphite,0,0,0,.24,.2,.27,.08);
      for(let i=0;i<3;i++){
        const finger=limb(hand,rubber,-.05,-.28,.05,.043);
        finger.position.set(0,0,(i-1)*.088);
        finger.rotation.z=-s*.16;
      }
      const thumb=limb(hand,rubber,.02,-.18,.05,.043);
      thumb.position.set(-s*.12,-.02,.08);
      thumb.rotation.z=-s*.5;
      if(engineer && s===1){
        // Open-ended spanner, held across the palm.
        const spanner=new T.Group();
        hand.add(spanner);
        spanner.position.set(0,-.17,.06);
        spanner.rotation.x=Math.PI/2;
        part(spanner,graphite,0,.2,0,.09,.92,.06,.03);
        ring(spanner,graphite,0,.76,0,.13,.048,Math.PI*1.45).rotation.z=Math.PI*.775;
        ring(spanner,graphite,0,-.3,0,.09,.042);
      }
    }

    // Ear pods and antennae.
    disc(head,graphite,s*.82,0,0,.27,.16).rotation.set(0,0,Math.PI/2);
    disc(head,shell,s*.9,0,0,.215,.07).rotation.set(0,0,Math.PI/2);
    disc(head,gold,s*.94,0,0,.1,.03).rotation.set(0,0,Math.PI/2);
    if(scout || (heavy && s===-1)){
      const mast=new T.Group();
      head.add(mast);
      mast.position.set(s*.6,.3,0);
      mast.rotation.z=-s*.2;
      limb(mast,rubber,.27,.06,.08,.1);
      limb(mast,graphite,.62,.15,.024,.032);
      ball(mast,led,0,.65,0,.062);
      glow(mast,0,.65,.05,.34);
    }
  }

  // Head: a soft shell with a recessed, glossy visor.
  part(head,shell,0,0,0,heavy?1.5:1.67,heavy?.98:1.19,1.16,heavy?.28:.5);
  part(head,graphite,0,0,.39,heavy?1.32:1.46,heavy?.68:.88,.48,heavy?.18:.24);
  part(head,glass,0,0,.42,heavy?1.24:1.38,heavy?.6:.8,.5,heavy?.16:.24);
  head.add(eyes);
  if(engineer){
    // Hard hat: dome, brim and centre ridge.
    const dome=add(head,new T.SphereGeometry(1,48,24,0,Math.PI*2,0,Math.PI/2),gold,0,.3,-.02);
    dome.scale.set(.97,.62,.84);
    const brim=add(head,new T.CylinderGeometry(1,1,.06,56),gold,0,.31,.08);
    brim.scale.set(1.05,1,1.02);
    const ridge=ring(head,gold,0,.3,-.02,1,.075,Math.PI);
    ridge.rotation.y=Math.PI/2;
    ridge.scale.set(.85,.635,1);
    part(head,graphite,0,.53,.78,.27,.18,.09,.04);
    disc(head,led,0,.53,.835,.06,.02);
    glow(head,0,.53,.86,.42);
    for(const s of [-1,1]){
      ring(eyes,led,s*.31,-.08,.68,.115,.036);
      glow(eyes,s*.31,-.08,.7,.52);
    }
    for(let j=0;j<3;j++){
      part(root,led,(j-1)*.15,.24+j*.045,.45,.085,.12+j*.09,.03,.015);
    }
    part(root,graphite,0,.31,.425,.56,.44,.05,.07);
    // Tool belt.
    ring(root,gold,0,-.33,0,.39,.05).rotation.x=Math.PI/2;
    for(const s of [-1,1]) part(root,graphite,s*.36,-.4,.22,.2,.27,.17,.05);
  } else if(scout){
    // Searching for passages: camera-lens eyes and a pack of retrieved pages.
    for(const s of [-1,1]){
      disc(head,graphite,s*.34,0,.7,.305,.16);
      ring(head,gold,s*.34,0,.78,.27,.032);
      disc(head,glass,s*.34,0,.77,.25,.04);
      ring(eyes,led,s*.34,0,.8,.13,.028);
      disc(eyes,led,s*.34,0,.8,.05,.02);
      glow(eyes,s*.34,0,.82,.6);
    }
    part(root,graphite,0,.26,-.66,.96,.86,.36,.1);
    part(root,gold,0,.12,-.85,.5,.09,.04,.02);
    for(let i=0;i<3;i++) part(root,paper,(i-1)*.2,.72+(i%2)*.09,-.6-i*.05,.42,.42,.02,.01).rotation.z=(1-i)*.12;
  } else if(heavy){
    part(eyes,led,0,0,.68,.94,.085,.03,.015);
    glow(eyes,0,0,.71,1.3,.5);
    for(const s of [-1,1]) part(head,gold,s*.46,.47,.12,.16,.07,.62,.03);
  } else {
    for(const s of [-1,1]){
      part(eyes,led,s*.27,0,.68,.125,.31,.04,.06);
      glow(eyes,s*.27,0,.71,.46,.66);
    }
    // Clipboard with a contract. One clause is highlighted.
    const board=new T.Group();
    root.add(board);
    board.position.set(0,-.2,.95);
    board.rotation.x=-.42;
    part(board,graphite,0,0,0,.98,.86,.06,.03);
    part(board,paper,0,-.02,.036,.84,.74,.02,.01);
    part(board,gold,0,.4,.05,.34,.11,.07,.03);
    for(let i=0;i<5;i++) part(board,i===2?gold:rubber,i===4?-.14:0,.2-i*.115,.05,i===4?.36:.64,i===2?.07:.03,.008,.004);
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
  /** Quick blink every few seconds, offset per robot. */
  function blink(seconds:number){
    const t=(seconds+kind*1.3)%4.6;
    eyes.scale.y=t<.18?Math.max(.08,Math.abs(1-t/.09)):1;
  }
  return {stage,head,walk,blink};
}

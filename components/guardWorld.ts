import * as T from 'three';

type Parent = T.Object3D;
const material = (color: number, metalness = 0, roughness = .65) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });

function joint(parent: Parent, x: number, y: number, z: number) {
  const pivot = new T.Group();
  pivot.position.set(x, y, z);
  parent.add(pivot);
  return pivot;
}

function part(parent: Parent, geometry: T.BufferGeometry, surface: T.Material,
  x: number, y: number, z: number) {
  const mesh = new T.Mesh(geometry, surface);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const ball = new T.SphereGeometry(1, 24, 18);
const cube = new T.BoxGeometry(1, 1, 1);
function oval(p: Parent, m: T.Material, x: number, y: number, z: number, w: number, h: number, d: number) {
  const mesh = part(p, ball, m, x, y, z);
  mesh.scale.set(w, h, d);
  return mesh;
}
function box(p: Parent, m: T.Material, x: number, y: number, z: number, w: number, h: number, d: number) {
  const mesh = part(p, cube, m, x, y, z);
  mesh.scale.set(w, h, d);
  return mesh;
}
function tailored(p: Parent, m: T.Material, profile: number[][], depth: number, y = 0) {
  const geo = new T.LatheGeometry(profile.map(([r,h]) => new T.Vector2(r,h)), 32);
  const mesh = part(p, geo, m, 0,y,0);
  mesh.scale.z = depth;
  return mesh;
}

export function makeWorld(scene: T.Scene) {
  const navy = material(0x243348), pants = material(0x182132), leather = material(0x111317,.22,.27);
  const skin = material(0xad724f), hair = material(0x211914), red = material(0xaa2630);
  const silver = material(0xa6afbb,.82,.25), brass = material(0xc4a575,.65,.3);
  const root = joint(scene,.55,0,0), hips = joint(root,0,.99,0), torso = joint(hips,0,.03,0);
  tailored(torso,navy,[[0,0],[.168,.01],[.178,.15],[.229,.40],[.238,.47],[.19,.52],[.078,.555],[0,.555]],.66);
  tailored(torso,leather,[[.17,.014],[.176,.018],[.178,.077],[.17,.081]],.70);
  box(torso,silver,0,.05,.122,.078,.043,.013);
  box(torso,navy,0,.29,.141,.016,.39,.012);
  for(const y of [.15,.225,.30,.375,.45]) oval(torso,leather,0,y,.151,.006,.006,.004);
  for(const side of [-1,1]) {
    box(torso,navy,side*.112,.335,.127,.11,.096,.016);
    box(torso,pants,side*.112,.378,.138,.113,.019,.012);
    box(torso,red,side*.172,.507,.005,.091,.014,.076);
    box(torso,silver,side*.171,.516,.017,.034,.006,.008);
    const collar = box(torso,pants,side*.052,.503,.069,.077,.077,.024);
    collar.rotation.z = -side*.44;
  }
  oval(torso,brass,-.11,.422,.122,.023,.03,.009);
  box(torso,silver,.108,.415,.129,.069,.014,.009);
  const head = joint(torso,0,.549,0);
  oval(head,skin,0,.009,0,.064,.084,.062);
  tailored(head,skin,[[0,.042],[.052,.045],[.081,.073],[.103,.13],[.106,.19],[.096,.244],[.068,.275],[0,.288]],.91);
  oval(head,hair,0,.199,-.033,.102,.092,.082);
  for(const side of [-1,1]) {
    oval(head,skin,side*.104,.148,0,.019,.035,.019);
    oval(head,material(0xeee1d5),side*.043,.169,.084,.024,.009,.008);
    oval(head,hair,side*.043,.169,.092,.009,.008,.004);
    oval(head,hair,side*.044,.19,.082,.03,.006,.007).rotation.z=side*.06;
    oval(head,hair,side*.027,.108,.087,.032,.008,.008).rotation.z=side*-.12;
  }
  oval(head,skin,0,.145,.093,.018,.029,.023);
  oval(head,material(0x86523e),0,.091,.077,.026,.004,.008);
  oval(head,navy,0,.239,-.009,.119,.069,.109);
  oval(head,pants,0,.211,.076,.115,.013,.092);
  oval(head,brass,0,.25,.093,.017,.021,.005);
  const limbs = [-1,1].map(side=>{
    const shoulder = joint(torso,side*.228,.445,0);
    oval(shoulder,navy,0,-.083,0,.083,.138,.086);
    oval(shoulder,skin,0,-.21,0,.047,.103,.049);
    const elbow=joint(shoulder,0,-.268,0);
    oval(elbow,skin,0,-.085,0,.045,.115,.046);
    oval(elbow,skin,0,-.218,.012,.042,.067,.035);
    const hip=joint(hips,side*.094,0,0);
    oval(hip,pants,0,-.185,0,.101,.247,.101);
    const knee=joint(hip,0,-.421,0);
    oval(knee,pants,0,-.187,0,.077,.232,.079);
    const ankle=joint(knee,0,-.415,0);
    oval(ankle,leather,0,-.058,.042,.083,.082,.139);
    box(ankle,leather,0,-.126,.04,.155,.023,.222);
    return {shoulder,elbow,hip,knee,ankle};
  });

  const stone=material(0x485158,.26,.32), wall=material(0x2b3339,.26,.43);
  const glass = new T.MeshPhysicalMaterial({color:0xb6d5de,transparent:true,opacity:.16,metalness:.22,roughness:.13,depthWrite:false});
  const glow = new T.MeshBasicMaterial({color:0xffddac});
  const strip = new T.MeshBasicMaterial({color:0xbd333c});
  const dark = material(0x171d22,.65,.38);
  box(scene,stone,0,-.11,-5,20,.22,28);
  for(let z=-14;z<8;z+=1.5)box(scene,dark,0,.002,z,18,.004,.009);
  for(let x=-8;x<9;x+=1.5)box(scene,dark,x,.002,-5,.009,.004,26);
  box(scene,wall,0,3.6,-7,14,.32,12);
  box(scene,wall,0,2,-13,14,4,.3);
  for(const side of [-1,1]){
    box(scene,wall,side*6.7,1.75,-7,.2,3.5,12);
    for(let i=0;i<6;i++){
      const z=-2-i*2;
      box(scene,dark,side*3.75,1.75,z,.22,3.5,.28);
      box(scene,glow,side*3.63,1.8,z,.012,2.85,.055);
      box(scene,glass,side*3.8,1.7,z-.9,.045,3.3,1.65);
    }
    box(scene,wall,side*3.5,1.6,-2,4.2,3.2,.28);
    box(scene,strip,side*1.42,1.6,-1.83,.025,3.2,.035);
    box(scene,glow,side*2.5,3.4,-7,.075,.04,10);
  }
  box(scene,dark,0,3.2,-2,3,.12,.22);
  const doors=[-1,1].map(side=>{
    const door=joint(scene,side*.69,0,-2);
    box(door,glass,0,1.56,0,1.36,3.1,.035);
    for(const edge of [-1,1])box(door,silver,edge*.672,1.56,0,.026,3.12,.046);
    box(door,silver,0,1.02,.012,1.34,.022,.042);
    box(door,silver,-side*.51,1.26,.06,.023,.34,.032);
    return door;
  });
  box(scene,stone,.3,.55,-9,3.4,1.1,.8);
  box(scene,glow,.3,.93,-8.59,3.28,.018,.01);
  scene.add(new T.HemisphereLight(0xffefdc,0x7b8494,1.65));
  const key=new T.DirectionalLight(0xffebce,3.2);
  key.position.set(-3,5,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  key.shadow.normalBias=.02;scene.add(key);
  const rim=new T.DirectionalLight(0xbacffa,2.1);rim.position.set(3,3,-3);scene.add(rim);
  scene.background=new T.Color(0x171d24);scene.fog=new T.FogExp2(0x212830,.054);
  return {root, hips, torso, head, limbs, doors};
}

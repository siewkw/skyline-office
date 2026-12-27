import { planterBatches } from "../furniture/interior";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { scene, rooftops, windowsMat } from "./world";
import { seasonal } from "./seasonal";
import { level } from "./quality";

const decor = new T.Group();
scene.add(decor);
const pine = 0x10533f,
  red = 0xcc233c,
  gold = 0xffbf48,
  cream = 0xfff1d3;
const palette = [0xffcf63, 0xff5151, 0xffe399, 0x64efce, 0xffac45];
const parts = [],
  bulbs = [],
  colors = [];
function bulb(x, y, z, i) {
  bulbs.push(x, y, z);
  new T.Color(palette[i % palette.length]).toArray(colors, colors.length);
}
function add(g, c, x, y, z) {
  const a = new Float32Array(g.attributes.position.count * 3);
  const color = new T.Color(c);
  for (let i = 0; i < a.length; i += 3) color.toArray(a, i);
  g.setAttribute("color", new T.BufferAttribute(a, 3));
  parts.push(g.translate(x, y, z));
}
function box(x, y, z, w, h, d, c, angle = 0) {
  add(new T.BoxGeometry(w, h, d).rotateZ(angle), c, x, y, z);
}
function berry(x, y, z, r, c) {
  add(new T.SphereGeometry(r, 8, 5), c, x, y, z);
}
function bow(x, y, z, s) {
  for (const side of [-1, 1]) {
    box(x + side * s, y, z, s * 1.7, s * 1.5, s, red, side * 0.3);
    box(
      x + side * s * 0.6,
      y - s,
      z,
      s * 0.8,
      s * 2,
      s * 0.5,
      red,
      side * 0.42,
    );
  }
  berry(x, y, z + 0.04, s * 0.75, gold);
}
const stars = [];
function star(x, y, z, r) {
  const shape = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5,
      d = i % 2 ? r * 0.46 : r;
    shape[i ? "lineTo" : "moveTo"](Math.sin(a) * d, Math.cos(a) * d);
  }
  stars.push(
    new T.ExtrudeGeometry(shape, { depth: r * 0.25, bevelEnabled: false })
      .rotateX(-0.48)
      .rotateY(0.37)
      .translate(x, y, z),
  );
  bulb(x, y, z + r * 0.2, 0);
}
function tree(x, z, s) {
  for (let j = 0; j < 4; j++) {
    const r = (1.24 - j * 0.22) * s,
      h = (1.65 - j * 0.17) * s,
      y = 0.63 + j * 0.68 * s;
    add(
      new T.ConeGeometry(r, h, 16),
      [pine, 0x136549, 0x197753, 0x21875b][j],
      x,
      y + h / 2,
      z,
    );
    const n = 24 - j * 4;
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n + j,
        t = 0.14 + 0.08 * Math.sin(a * 4);
      const d = r * (1 - t) + 0.045;
      const u = x + Math.sin(a) * d,
        v = z + Math.cos(a) * d;
      bulb(u, y + t * h, v, i + j);
      if (i % 3 === 0)
        berry(u, y + t * h - 0.08 * s, v, 0.104 * s, i % 2 ? red : gold);
    }
  }
  star(x, 0.63 + 3.29 * s, z, 0.35 * s);
}
// Surround the existing planters without adding obstacles.
tree(3, 7, 1.12);
tree(-6, -10, 0.74);
for (const [x, z, s, c] of [
  [2.75, 8, 0.56, red],
  [3.46, 7.95, 0.65, 0x167a79],
  [4, 7.48, 0.44, gold],
  [3.15, 8.47, 0.36, cream],
]) {
  box(x, s * 0.45, z, s, s * 0.9, s, c);
  const ribbon = c === cream ? red : gold;
  box(x, s * 0.45, z, s + 0.01, s * 0.91, s * 0.2, ribbon);
  box(x, s * 0.45, z, s * 0.2, s * 0.92, s + 0.01, ribbon);
  bow(x, s * 0.96, z, 0.078);
}
function strand(x, y, z, w, loops, drop, green = false) {
  const n = loops * 10;
  let last = y;
  for (let i = 0; i <= n; i++) {
    const u = x + (w * i) / n,
      v = y - drop * Math.sin((Math.PI * (i % 10)) / 10);
    if (i)
      box(
        u - w / n / 2,
        (last + v) / 2,
        z,
        Math.hypot(w / n, v - last) + 0.02,
        green ? 0.13 : 0.025,
        green ? 0.12 : 0.025,
        pine,
        Math.atan2(v - last, w / n),
      );
    if (green && i % 10 === 0) bow(u, v, z + 0.1, 0.108);
    else bulb(u, v - 0.04, z + 0.09, i + Math.floor(i / 10));
    last = v;
  }
}
strand(-5, 3.95, -10.9, 22, 9, 0.42);
strand(-17, 3.95, -15.9, 12, 5, 0.42);
strand(-15.2, 0.85, 4.44, 9.9, 4, 0.19);
strand(-11.8, 0.85, 0.64, 5, 2, 0.19);
strand(-13.65, 0.85, -10.96, 5.3, 2, 0.2, true);
strand(-2.45, 1.1, 7.7, 4.9, 2, 0.26, true);
strand(-3.4, 1.1, -9.2, 6.8, 3, 0.14, true);
for (const x of [-2.6, -1.9, -1.2, 1.2, 1.9, 2.6]) {
  box(x, 0.65, -9.13, 0.31, 0.62, 0.14, red);
  box(x, 0.87, -9.12, 0.37, 0.16, 0.17, cream);
  box(x + 0.1, 0.39, -9.13, 0.49, 0.23, 0.15, red);
  berry(x + 0.32, 0.39, -9.13, 0.12, cream);
}
for (const [x, y, z, r] of [
  [0, 0.59, 7.85, 0.34],
  [-11, 2.65, -15.8, 0.6],
  [4.5, 1.79, -9.08, 0.39],
]) {
  add(new T.TorusGeometry(r, r * 0.3, 7, 24), pine, x, y, z);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    berry(
      x + r * Math.sin(a),
      y + r * Math.cos(a),
      z + 0.28 * r,
      0.14 * r,
      i % 2 ? gold : red,
    );
  }
  bow(x, y + r, z + 0.31 * r, r * 0.33);
}
for (const [x, y, z] of rooftops) {
  if (z < -24 || Math.abs(x) > 30 || y < -8) continue;
  for (let i = 0; i <= 10; i++) {
    bulb(x - 2 + 0.4 * i, y - 0.12, z + 2.05, i);
    if (i < 10) bulb(x + 2.05, y - 0.12, z - 2 + 0.4 * i, i);
  }
}
star(-7, 0.25, -17.6, 1.1);
decor.add(
  new T.Mesh(
    mergeGeometries(parts),
    new T.MeshStandardMaterial({ vertexColors: true, flatShading: true }),
  ),
  new T.Mesh(
    mergeGeometries(stars),
    new T.MeshBasicMaterial({ color: 0xffd258 }),
  ),
);
parts.length = 0;

const time = { value: 0 },
  night = { value: 0 },
  height = { value: 1 };
const lights = new T.BufferGeometry();
lights.setAttribute("position", new T.Float32BufferAttribute(bulbs, 3));
lights.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
const glow = new T.Points(
  lights,
  new T.ShaderMaterial({
    uniforms: { time, night, height },
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    vertexShader: `
 uniform float time, height, night;
 varying vec3 tint;
 varying float pulse;
 void main(){
 tint=color;
 pulse=.5+.5*sin(time*2.4+dot(position,vec3(4.3,6.2,3.8)));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=max(7.,height*projectionMatrix[1][1]*(.21+.09*night));
 }`,
    fragmentShader: `
 uniform float night;
 varying vec3 tint;
 varying float pulse;
 void main(){
 float r=length(gl_PointCoord-.5)*2.;
 float core=1.-smoothstep(.16,.32,r);
 float halo=pow(max(0.,1.-r),2.);
 gl_FragColor=vec4(tint*(.85+pulse)+core*.17, (.58+.42*pulse)*min(1.,core+halo*(.45+night)));
 #include <colorspace_fragment>
 }`,
  }),
);
const size = new T.Vector2();
glow.onBeforeRender = (renderer) =>
  (height.value = renderer.getDrawingBufferSize(size).y);
decor.add(glow);

const flakes = new T.BufferGeometry();
const positions = [];
for (let i = 0; i < 360; i++) {
  const side = i % 3 === 0;
  positions.push(
    side ? -18 - Math.random() * 5 : Math.random() * 42 - 22,
    Math.random() * 14,
    side ? Math.random() * 27 - 16 : -17 - Math.random() * 6,
  );
}
flakes.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
const snow = new T.Points(
  flakes,
  new T.ShaderMaterial({
    uniforms: { time },
    transparent: true,
    depthWrite: false,
    vertexShader: `
 uniform float time;
 void main(){
 vec3 p=position;
 float seed=fract(p.x*13.5);
 p.y=mod(p.y-time*(.55+seed*.45),14.)-6.;
 p.x+=.52*sin(time*.67+p.z);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=1.6+seed*2.;
 }`,
    fragmentShader: `
 void main(){
 gl_FragColor=vec4(1.,1.,1.,.86*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5))));
 }`,
  }),
);
snow.frustumCulled = false;
scene.add(snow);
export function updateChristmas(seconds) {
  time.value = seconds;
  night.value = windowsMat.emissiveIntensity * 0.5;
  let shadowsChanged = false;
  decor.visible = seasonal.christmas;
  for (const { batch, leaves } of planterBatches) {
    const count = batch.instanceMatrix.count - (decor.visible ? leaves : 0);
    if (batch.count === count) continue;
    batch.count = count;
    batch.boundingSphere = null;
    shadowsChanged ||= batch.castShadow;
  }
  snow.visible = seasonal.snow;
  flakes.setDrawRange(
    0,
    level === "low" || globalThis.innerWidth < 700
      ? 48
      : level === "medium"
        ? 160
        : 360,
  );
  return shadowsChanged;
}

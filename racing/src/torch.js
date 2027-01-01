// The torch in the hand of whoever walks through the dark: a small aluminium lamp that points where the person points.
import * as T from 'three'; import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const A = new T.Vector3(), B = new T.Vector3(), Q = new T.Quaternion(), Z = new T.Vector3(0, 0, 1), F = [.04, .02, 1], D = new T.Vector3();
const at = (L, ph, o) => { const n = L.length - 1, f = (ph - Math.floor(ph)) * n, i = Math.min(n - 1, Math.floor(f)), k = f - i; for (let j = 0; j < 3; j++) o.setComponent(j, L[i][j] + (L[i + 1][j] - L[i][j]) * k); return o; };
export class Torch {
  constructor(W) { const c = (r0, r1, l, z, n = 20) => new T.CylinderGeometry(r1, r0, l, n).rotateX(Math.PI / 2).translate(0, 0, z), body = [c(.0155, .0155, .115, .0), c(.0172, .0172, .006, -.056), c(.0155, .0250, .024, .069), c(.0250, .0262, .026, .094)]; for (let i = 0; i < 7; i++) body.push(c(.0166, .0166, .0045, -.040 + i * .0115)); for (const g of body) g.deleteAttribute('uv');
    const g = this.g = new T.Group(), m = new T.Mesh(mergeGeometries(body), new T.MeshStandardMaterial({ color: 0x23262a, metalness: .85, roughness: .34 })), l = new T.Mesh(new T.CircleGeometry(.0215, 24).translate(0, 0, .1075), new T.MeshBasicMaterial({ color: new T.Color(26, 24, 20) })); m.castShadow = true; g.add(m, l); g.visible = false; W.group.add(g); }
  off() { this.g.visible = false; }
  // M = matrix of the figure, th = paths of the hand for each way of walking
  hand(M, th, p) { const a = th?.[p.g0]; if (!a) return this.off(); at(a, p.ph, A); const run = p.rn > .01, k = run ? p.rn : 1 - Math.min(1, (p.am || 0) / .8); at(th[run ? p.rg : p.g1] || a, run ? p.ph : p.it, B); A.lerp(B, k); D.set(...F).normalize(); A.addScaledVector(D, .012); const g = this.g; g.position.copy(A).applyMatrix4(M); D.transformDirection(M); g.quaternion.setFromUnitVectors(Z, D); g.visible = true; }
  // seen with the own eyes: bottom right in the picture
  eye(x, y, z, dx, dy, dz) { const g = this.g; D.set(dx, dy, dz).normalize(); g.position.set(x, y, z); g.quaternion.setFromUnitVectors(Z, D); g.visible = true; }
}

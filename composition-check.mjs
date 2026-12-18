import * as THREE from 'three'
import fs from 'node:fs'

const src = fs.readFileSync('src/three/path.ts', 'utf8')
const rows = [...src.matchAll(/pos: \[([-\d.]+), ([^\]]+)\], tgt: \[([^\]]+)\]/g)].map((m) => ({
  pos: m[1].split(',').map(Number),
  tgt: m[2].split(',').map(Number),
}))

const camera = new THREE.PerspectiveCamera(44, 1440 / 900, 0.1, 300)
const v = new THREE.Vector3()
const V = new THREE.Vector3()
const T = new THREE.Vector3()
const FWD = new THREE.Vector3()
const RIGHT = new THREE.Vector3()
const UP = new THREE.Vector3(0, 1, 0)

const stages = [
  ['mark', 0, 0], ['enter', 1, 0], ['problem', 2, 6.2, 7.5], ['transformation', 3, 2.4, 4.5],
  ['position', 4, 2.2, 8.5], ['anatomy', 5, 1.4, 1.2], ['perception', 6, 1.2, 0.8],
  ['personal', 7, 1.6, 3], ['signature', 8, 1.6, 2], ['services', 9, 4.6, 3.2],
  ['difference', 10, 3, 5], ['audience', 11, 0.8, 2.4], ['blueprint', 12, 0.6, 4.2],
  ['execution', 13, 0.8, 3.6], ['art', 14, 1.6, 5.2], ['content', 15, 0.8, 3.4],
  ['digital', 16, 1.4, 2.6], ['social', 17, 0.8, 1.6], ['distribution', 18, 1.2, 4.2],
  ['engagement', 19, 1.2, 4], ['growth', 20, 1.2, 4], ['ecosystem', 21, 0, 1.4],
]
let out=[]
for (let i=0;i<26;i++){
  const key = keys[i]||{}
  const pos = key.pos||[0,0,0], tgt = key.tgt||[0,0,0]
  const fx = tgt[0]-pos[0], fy = tgt[1]-pos[1], fz = tgt[2]-pos[2]
  const fl = Math.hypot(fx,fy,fz)
  const f = [fx/fl, fy/fl, fz/fl]
  const r = [FWD.cross?0:0]
  const rx = f[2]*0 - 0, ry = 0, rz = 0
  // right = fwd x up = (-fz, 0, fx)
  const rx2 = -fwdZ, rz2 = fwdX
  const base = key.tgt
  const rx = pos[0] + RIGHT.x*right + ...
}

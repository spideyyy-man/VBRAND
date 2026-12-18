import * as THREE from 'three'
import { CAM_KEYS } from './src/three/path.ts'

// Replicate kit.anchorFor without importing JSX.
const UP = new THREE.Vector3(0, 1, 0)
const acts = [
  ['mark', 0, 0, 0, 0],
  ['enter', 1, 0, 0, 0],
  ['problem', 2, 6.2, 0, 7.5],
  ['transformation', 3, 2.4, 0, 4.5],
  ['position', 4, 2.2, 0, 8.5],
  ['anatomy', 5, 1.4, 0, 1.2],
  ['perception', 6, 1.2, 0, 0.8],
  ['personal', 7, 1.6, 0, 3],
  ['signature', 8, 1.6, 0, 2],
  ['services', 9, 4.6, 0, 3.2],
  ['difference', 10, 3, 0, 5],
  ['audience', 11, 0.8, 0, 2.4],
  ['blueprint', 12, 0.6, 0, 4.2],
  ['execution', 13, 0.8, 0, 3.6],
  ['art', 14, 1.6, 0, 5.2],
  ['content', 15, 0.8, 0, 3.4],
  'digital', 'social', 'distribution', 'engagement', 'growth', 'ecosystem',
]

const scene = new URLSearchParams(location.search)

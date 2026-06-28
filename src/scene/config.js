import * as THREE from 'three'

/**
 * Central place for the palette, building dimensions and camera presets so the
 * whole scene stays consistent and easy to tweak. Units are meters.
 */

export const COLORS = {
  facadeWhite: '#f4f2ec', // ground floor white facade
  graphite: '#6f6a61', // upper floors rendered wall (warm graphite)
  red: '#dd3b2c', // thin strip + pole sign
  rollerGray: '#c2c5c7',
  darkDoor: '#26272b',
  darkSlab: '#2b2c2e', // marquees / projecting slabs
  frameWhite: '#ebe9e2', // window frames
  glass: '#9db6c6',
  terracotta: '#b96a45',
  asphalt: '#36363a',
  curb: '#cdcbc4',
  grass: '#6aa547',
  steel: '#9a9da0',
}

// Building envelope -----------------------------------------------------------
export const B = {
  width: 12, // X
  depth: 10, // Z
  frontUpper: 4.6, // z of the upper (graphite) block face
  frontGround: 5.0, // z of the ground floor face (slightly forward)
  // vertical layout (bottom -> top)
  ground: { y0: 0, y1: 4.0 },
  band: { y0: 4.0, y1: 4.8, front: 6.7 }, // white awning + red strip
  floor2: { y0: 4.8, y1: 7.8 },
  slabA: { y: 7.95, front: 7.0 }, // marquee between floor 2 / 3
  floor3: { y0: 8.1, y1: 11.1 },
  slabB: { y: 11.28, front: 7.0 }, // big marquee under the parapet
  parapet: { y0: 11.45, y1: 13.2 },
  roof: { y: 13.4, front: 6.9 }, // dark roof cap
}

export const FRONT_Z = B.depth / 2 // == 5

// Camera presets --------------------------------------------------------------
// pos = camera location, target = orbit pivot, autoRotate enables the slow spin.
const v = (x, y, z) => new THREE.Vector3(x, y, z)

export const VIEWS = {
  front: {
    pos: v(0, 7, 35),
    target: v(0, 6, 0),
    autoRotate: false,
  },
  right: {
    pos: v(33, 9.5, 14),
    target: v(0, 6, 0),
    autoRotate: false,
  },
  top: {
    pos: v(1, 44, 7),
    target: v(0, 3.5, 0),
    autoRotate: false,
  },
  free: {
    pos: v(26, 13, 27),
    target: v(0, 6, 0),
    autoRotate: true,
  },
}

// "Reset" reuses the front framing.
export const DEFAULT_VIEW = 'front'

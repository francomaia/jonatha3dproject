import * as THREE from 'three'

/**
 * Procedural canvas textures.
 *
 * Everything is generated at runtime so the project is fully self-contained
 * (no external image assets to download). Each builder returns a
 * THREE.CanvasTexture configured with sensible wrapping / color space.
 */

function makeCanvas(size = 256) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  return canvas
}

function finalize(canvas, { repeat = [1, 1], srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeat[0], repeat[1])
  tex.anisotropy = 8
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

/** Light plaster / rendered-wall look (reboco). */
export function plasterTexture(base = '#3b3a38', repeat = [4, 4]) {
  const canvas = makeCanvas(256)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 256, 256)
  // fine speckle noise for a rough rendered surface
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const a = Math.random() * 0.06
    ctx.fillStyle =
      Math.random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`
    ctx.fillRect(x, y, 1.2, 1.2)
  }
  return finalize(canvas, { repeat })
}

/** Gray metal roller shutter with horizontal grooves. */
export function rollerDoorTexture() {
  const canvas = makeCanvas(128)
  const ctx = canvas.getContext('2d')
  const grad = ctx.createLinearGradient(0, 0, 128, 0)
  grad.addColorStop(0, '#9a9da0')
  grad.addColorStop(0.5, '#cdd0d2')
  grad.addColorStop(1, '#9a9da0')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  const slat = 8
  for (let y = 0; y < 128; y += slat) {
    ctx.fillStyle = 'rgba(0,0,0,0.28)'
    ctx.fillRect(0, y, 128, 1.4)
    ctx.fillStyle = 'rgba(255,255,255,0.22)'
    ctx.fillRect(0, y + 2, 128, 1)
  }
  return finalize(canvas, { repeat: [1, 1] })
}

/** Terracotta ceramic floor tiles with grout lines. */
export function ceramicTexture(repeat = [14, 14]) {
  const canvas = makeCanvas(256)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#b96a45'
  ctx.fillRect(0, 0, 256, 256)
  const tiles = 4
  const step = 256 / tiles
  for (let i = 0; i < tiles; i++) {
    for (let j = 0; j < tiles; j++) {
      // subtle per-tile color variation
      const v = 0.5 + Math.random() * 0.5
      ctx.fillStyle = `rgba(${Math.floor(150 * v + 40)}, ${Math.floor(
        90 * v + 25,
      )}, ${Math.floor(60 * v + 18)}, 0.5)`
      ctx.fillRect(i * step + 2, j * step + 2, step - 4, step - 4)
    }
  }
  // grout
  ctx.strokeStyle = 'rgba(60,40,30,0.55)'
  ctx.lineWidth = 3
  for (let i = 0; i <= tiles; i++) {
    ctx.beginPath()
    ctx.moveTo(i * step, 0)
    ctx.lineTo(i * step, 256)
    ctx.moveTo(0, i * step)
    ctx.lineTo(256, i * step)
    ctx.stroke()
  }
  return finalize(canvas, { repeat })
}

/** Asphalt — dark, grainy. */
export function asphaltTexture(repeat = [10, 10]) {
  const canvas = makeCanvas(256)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#36363a'
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 16000; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const a = Math.random() * 0.5
    const g = 30 + Math.random() * 90
    ctx.fillStyle = `rgba(${g},${g},${g + 4},${a})`
    ctx.fillRect(x, y, 1.3, 1.3)
  }
  return finalize(canvas, { repeat })
}

/** White louvered shutter panel (venezianas). */
export function louverTexture() {
  const canvas = makeCanvas(128)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#eeece5'
  ctx.fillRect(0, 0, 128, 128)
  const slat = 7
  for (let y = 2; y < 128; y += slat) {
    ctx.fillStyle = 'rgba(0,0,0,0.16)'
    ctx.fillRect(4, y, 120, 2.4)
    ctx.fillStyle = 'rgba(255,255,255,0.5)'
    ctx.fillRect(4, y + 2.4, 120, 1)
  }
  // frame
  ctx.strokeStyle = 'rgba(120,118,110,0.6)'
  ctx.lineWidth = 5
  ctx.strokeRect(2, 2, 124, 124)
  return finalize(canvas, { repeat: [1, 1] })
}

/** Dark metal door with a decorative geometric lattice. */
export function latticeDoorTexture() {
  const canvas = makeCanvas(256)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#26272b'
  ctx.fillRect(0, 0, 256, 256)
  ctx.strokeStyle = 'rgba(150,150,160,0.22)'
  ctx.lineWidth = 2
  const step = 32
  // diagonal lattice
  for (let i = -256; i < 256; i += step) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + 256, 256)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(i + 256, 0)
    ctx.lineTo(i, 256)
    ctx.stroke()
  }
  // outer frame
  ctx.strokeStyle = 'rgba(10,10,12,0.9)'
  ctx.lineWidth = 10
  ctx.strokeRect(5, 5, 246, 246)
  return finalize(canvas, { repeat: [1, 1] })
}

/** Soft puffy cloud sprite (white blobs fading to transparent). */
export function cloudTexture() {
  const canvas = makeCanvas(256)
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, 256, 256)
  for (let i = 0; i < 22; i++) {
    const x = 60 + Math.random() * 136
    const y = 100 + Math.random() * 70
    const r = 26 + Math.random() * 55
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(255,255,255,0.95)')
    g.addColorStop(0.6, 'rgba(255,255,255,0.55)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

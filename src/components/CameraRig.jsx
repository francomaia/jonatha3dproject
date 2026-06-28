import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { VIEWS } from '../scene/config'

/**
 * Smoothly animates the camera + orbit target toward the selected view preset.
 * While an animation is in progress we drive the controls; once it settles the
 * user is free to orbit/zoom/pan, and auto-rotate is toggled for the "free"
 * view. `nonce` lets the same view (e.g. Reset -> front) re-trigger.
 */
export default function CameraRig({ viewName, nonce, controlsRef }) {
  const { camera } = useThree()
  const anim = useRef({
    active: false,
    pos: new THREE.Vector3(),
    target: new THREE.Vector3(),
    autoRotate: false,
  })

  useEffect(() => {
    const preset = VIEWS[viewName] || VIEWS.front
    anim.current.pos.copy(preset.pos)
    anim.current.target.copy(preset.target)
    anim.current.autoRotate = !!preset.autoRotate
    anim.current.active = true
    if (controlsRef.current) controlsRef.current.autoRotate = false
  }, [viewName, nonce, controlsRef])

  useFrame(() => {
    const controls = controlsRef.current
    const a = anim.current
    if (!controls || !a.active) return

    camera.position.lerp(a.pos, 0.08)
    controls.target.lerp(a.target, 0.08)
    controls.update()

    if (
      camera.position.distanceTo(a.pos) < 0.4 &&
      controls.target.distanceTo(a.target) < 0.2
    ) {
      a.active = false
      controls.autoRotate = a.autoRotate
    }
  })

  return null
}

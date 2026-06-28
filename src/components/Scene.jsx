import { useMemo } from 'react'
import { OrbitControls, ContactShadows } from '@react-three/drei'

import {
  plasterTexture,
  rollerDoorTexture,
  ceramicTexture,
  asphaltTexture,
  louverTexture,
  latticeDoorTexture,
  cloudTexture,
} from '../scene/textures'
import { COLORS } from '../scene/config'

import Lights from './Lights'
import SkyClouds from './SkyClouds'
import Ground from './Ground'
import Building from './building/Building'
import PoleSign from './PoleSign'
import CameraRig from './CameraRig'

/**
 * Assembles the entire 3D world. All procedural textures are built once and
 * shared across the scene to keep things light.
 */
export default function Scene({ viewName, nonce, controlsRef }) {
  const tex = useMemo(
    () => ({
      plaster: plasterTexture(COLORS.graphite, [3, 2]),
      roller: rollerDoorTexture(),
      ceramic: ceramicTexture([14, 9]),
      asphalt: asphaltTexture([16, 6]),
      louver: louverTexture(),
      lattice: latticeDoorTexture(),
      cloud: cloudTexture(),
    }),
    [],
  )

  // free all generated GPU textures if the scene unmounts
  useMemo(() => () => Object.values(tex).forEach((t) => t.dispose?.()), [tex])

  return (
    <>
      <Lights />
      <SkyClouds map={tex.cloud} />
      <fog attach="fog" args={['#cdddf0', 90, 320]} />

      <Ground tex={tex} />
      <Building tex={tex} />
      <PoleSign />

      {/* soft contact shadow grounding the building */}
      <ContactShadows
        position={[0, 0.02, 0]}
        scale={48}
        far={14}
        blur={2.6}
        opacity={0.45}
        resolution={1024}
        color="#1a1208"
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        enablePan
        minDistance={9}
        maxDistance={95}
        maxPolarAngle={Math.PI / 2 - 0.04}
        autoRotateSpeed={0.6}
        target={[0, 6, 0]}
      />

      <CameraRig viewName={viewName} nonce={nonce} controlsRef={controlsRef} />
    </>
  )
}

import { Sky, Billboard } from '@react-three/drei'
import { SUN_POSITION } from './Lights'

/**
 * Realistic sky gradient (drei <Sky>) plus a handful of lightweight cloud
 * billboards using a procedural sprite. Clouds always face the camera so they
 * read well from any orbit angle.
 */
const CLOUDS = [
  [-55, 30, -70, 30],
  [25, 36, -85, 36],
  [62, 28, -55, 26],
  [-30, 40, -100, 38],
  [45, 32, -35, 22],
  [-70, 26, -25, 20],
  [10, 44, -120, 44],
]

export default function SkyClouds({ map }) {
  return (
    <>
      <Sky
        distance={4500}
        sunPosition={SUN_POSITION}
        turbidity={3}
        rayleigh={2.4}
        mieCoefficient={0.005}
        mieDirectionalG={0.75}
      />
      {CLOUDS.map(([x, y, z, s], i) => (
        <Billboard key={i} position={[x, y, z]}>
          <mesh>
            <planeGeometry args={[s, s * 0.52]} />
            <meshBasicMaterial
              map={map}
              transparent
              depthWrite={false}
              opacity={0.92}
            />
          </mesh>
        </Billboard>
      ))}
    </>
  )
}

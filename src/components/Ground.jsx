import { COLORS } from '../scene/config'

/**
 * Urban ground plane: grass base, terracotta sidewalk plaza, curb, asphalt
 * street and a partially visible crosswalk in the foreground.
 */
export default function Ground({ tex }) {
  const stripes = []
  for (let x = -9; x <= 9; x += 2.4) {
    stripes.push(x)
  }

  return (
    <group>
      {/* grass base (everything sits on this) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -10]} receiveShadow>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color={COLORS.grass} roughness={1} />
      </mesh>

      {/* terracotta sidewalk / plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.5]} receiveShadow>
        <planeGeometry args={[44, 28]} />
        <meshStandardMaterial map={tex.ceramic} color="#ffffff" roughness={0.9} />
      </mesh>

      {/* curb */}
      <mesh position={[0, 0.09, 15.6]} receiveShadow castShadow>
        <boxGeometry args={[90, 0.2, 0.6]} />
        <meshStandardMaterial color={COLORS.curb} roughness={0.9} />
      </mesh>

      {/* asphalt street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 30]} receiveShadow>
        <planeGeometry args={[120, 30]} />
        <meshStandardMaterial map={tex.asphalt} color="#ffffff" roughness={1} />
      </mesh>

      {/* crosswalk stripes (partially visible, near foreground) */}
      {stripes.map((x, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[x, 0.012, 34]}
          receiveShadow
        >
          <planeGeometry args={[1.0, 5]} />
          <meshStandardMaterial color="#e9e9e6" roughness={0.85} />
        </mesh>
      ))}
    </group>
  )
}

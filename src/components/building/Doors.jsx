import { COLORS } from '../../scene/config'

/** Gray metallic roller shutter (porta de enrolar) with side rails + housing. */
export function RollerDoor({ position = [0, 0, 0], size = [1.6, 3.0], map }) {
  const [w, h] = size
  return (
    <group position={position}>
      {/* curtain */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, 0.08]} />
        <meshStandardMaterial
          map={map}
          color="#ffffff"
          metalness={0.55}
          roughness={0.5}
        />
      </mesh>
      {/* side rails */}
      <mesh position={[-w / 2 - 0.05, 0, 0.02]}>
        <boxGeometry args={[0.1, h + 0.12, 0.16]} />
        <meshStandardMaterial color={COLORS.darkDoor} metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[w / 2 + 0.05, 0, 0.02]}>
        <boxGeometry args={[0.1, h + 0.12, 0.16]} />
        <meshStandardMaterial color={COLORS.darkDoor} metalness={0.5} roughness={0.5} />
      </mesh>
      {/* top housing box */}
      <mesh position={[0, h / 2 + 0.2, 0.05]} castShadow>
        <boxGeometry args={[w + 0.22, 0.36, 0.22]} />
        <meshStandardMaterial color={COLORS.steel} metalness={0.55} roughness={0.45} />
      </mesh>
    </group>
  )
}

/** Dark metal door with a decorative geometric lattice. */
export function LatticeDoor({ position = [0, 0, 0], size = [1.1, 2.6], map }) {
  const [w, h] = size
  return (
    <group position={position}>
      {/* dark frame */}
      <mesh position={[0, 0, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.16, h + 0.16, 0.07]} />
        <meshStandardMaterial color="#1b1c1f" roughness={0.7} />
      </mesh>
      {/* lattice leaf */}
      <mesh castShadow>
        <boxGeometry args={[w, h, 0.06]} />
        <meshStandardMaterial
          map={map}
          color="#ffffff"
          metalness={0.35}
          roughness={0.6}
        />
      </mesh>
    </group>
  )
}

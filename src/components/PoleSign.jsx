import { COLORS } from '../scene/config'

/** Tall external sign on the right: red pole + red rectangular panel. */
export default function PoleSign({ position = [11.8, 0, 12] }) {
  return (
    <group position={position}>
      {/* concrete base */}
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.52, 0.3, 20]} />
        <meshStandardMaterial color="#9a9892" roughness={0.85} />
      </mesh>

      {/* pole */}
      <mesh position={[0, 4.6, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.18, 9.2, 20]} />
        <meshStandardMaterial color={COLORS.red} metalness={0.25} roughness={0.5} />
      </mesh>

      {/* panel */}
      <mesh position={[0, 7.7, 0]} rotation={[0, -0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 2.9, 0.26]} />
        <meshStandardMaterial color={COLORS.red} metalness={0.1} roughness={0.55} />
      </mesh>
    </group>
  )
}

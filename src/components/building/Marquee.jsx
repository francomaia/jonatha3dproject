import { B, COLORS } from '../../scene/config'

/**
 * A flat horizontal projecting slab (marquise) — the dark cantilevered
 * roofs/awnings that step out from the facade, with a few support brackets
 * underneath near the wall.
 */
export default function Marquee({
  y,
  zFront,
  zBack = -B.depth / 2,
  width = B.width + 1,
  thickness = 0.28,
  color = COLORS.darkSlab,
  brackets = true,
}) {
  const depth = zFront - zBack
  const cz = (zFront + zBack) / 2
  const bracketX = [-width / 2 + 1.6, 0, width / 2 - 1.6]

  return (
    <group>
      <mesh position={[0, y, cz]} castShadow receiveShadow>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />
      </mesh>

      {brackets &&
        bracketX.map((x, i) => (
          <mesh
            key={i}
            position={[x, y - 0.55, B.frontUpper + 0.3]}
            rotation={[Math.PI / 4, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.16, 1.0, 0.16]} />
            <meshStandardMaterial color={color} roughness={0.8} />
          </mesh>
        ))}
    </group>
  )
}

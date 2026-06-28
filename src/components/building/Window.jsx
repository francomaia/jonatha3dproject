import { COLORS } from '../../scene/config'

/**
 * A facade window with a recessed glass pane, white frame and shutters
 * (venezianas). Two variants:
 *  - "open":  glazed window flanked by two open louvered shutters
 *  - "louver": a single closed louvered shutter covering the opening
 */
function Shutter({ side, w, h, map }) {
  const pw = w * 0.5
  return (
    <group position={[side * (w / 2), 0, 0.05]} rotation={[0, side * 0.5, 0]}>
      <mesh position={[side * (pw / 2), 0, 0]} castShadow>
        <boxGeometry args={[pw, h * 0.98, 0.04]} />
        <meshStandardMaterial map={map} color="#ffffff" roughness={0.65} />
      </mesh>
    </group>
  )
}

export default function Window({
  position = [0, 0, 0],
  size = [1.6, 1.9],
  variant = 'open',
  louverMap,
}) {
  const [w, h] = size
  return (
    <group position={position}>
      {/* white reveal / surround */}
      <mesh position={[0, 0, -0.07]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.2, h + 0.2, 0.14]} />
        <meshStandardMaterial color={COLORS.frameWhite} roughness={0.75} />
      </mesh>

      {/* glass */}
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[w, h, 0.05]} />
        <meshStandardMaterial
          color={COLORS.glass}
          metalness={0.25}
          roughness={0.07}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* mullions */}
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[0.055, h, 0.05]} />
        <meshStandardMaterial color={COLORS.frameWhite} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[w, 0.055, 0.05]} />
        <meshStandardMaterial color={COLORS.frameWhite} roughness={0.6} />
      </mesh>

      {variant === 'open' ? (
        <>
          <Shutter side={-1} w={w} h={h} map={louverMap} />
          <Shutter side={1} w={w} h={h} map={louverMap} />
        </>
      ) : (
        <mesh position={[0, 0, 0.06]} castShadow>
          <boxGeometry args={[w, h, 0.05]} />
          <meshStandardMaterial map={louverMap} color="#ffffff" roughness={0.65} />
        </mesh>
      )}
    </group>
  )
}

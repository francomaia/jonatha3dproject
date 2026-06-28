import { B, COLORS, FRONT_Z } from '../../scene/config'
import Window from './Window'
import { RollerDoor, LatticeDoor } from './Doors'
import Marquee from './Marquee'

/**
 * The full 3-storey building, assembled from the dimensions in scene/config.
 * Layout (bottom -> top): commercial ground floor (white) + white sign band,
 * two graphite upper floors with windows/doors separated by dark marquees,
 * a tall parapet and a dark roof cap.
 */
export default function Building({ tex }) {
  const W = B.width
  const D = B.depth

  // graphite block (floors 2 + 3) — set back from the ground floor
  const upperH = B.floor3.y1 - B.floor2.y0
  const upperCY = (B.floor2.y0 + B.floor3.y1) / 2
  const upperD = B.frontUpper - -D / 2
  const upperCZ = (B.frontUpper + -D / 2) / 2

  // parapet
  const parH = B.parapet.y1 - B.parapet.y0
  const parCY = (B.parapet.y0 + B.parapet.y1) / 2

  const groundEl = FRONT_Z + 0.02 // z of elements on the ground floor face
  const upperEl = B.frontUpper + 0.02 // z of elements on the graphite face

  const f2 = 6.25 // window center, floor 2
  const f3 = 9.55 // window center, floor 3
  const d2 = 6.0 // door center, floor 2
  const d3 = 9.3 // door center, floor 3

  const FloorElements = ({ winY, doorY }) => (
    <>
      <Window
        position={[-3.2, winY, upperEl]}
        size={[1.7, 1.9]}
        variant="open"
        louverMap={tex.louver}
      />
      <LatticeDoor position={[0.7, doorY, upperEl]} size={[1.0, 2.6]} map={tex.lattice} />
      <Window
        position={[3.1, winY, upperEl]}
        size={[1.1, 1.9]}
        variant="louver"
        louverMap={tex.louver}
      />
    </>
  )

  return (
    <group>
      {/* ===== Ground floor (white commercial box) ===== */}
      <mesh
        position={[0, (B.ground.y0 + B.ground.y1) / 2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[W, B.ground.y1 - B.ground.y0, D]} />
        <meshStandardMaterial color={COLORS.facadeWhite} roughness={0.85} />
      </mesh>

      {/* side lattice door + two roller doors */}
      <LatticeDoor position={[-4.3, 1.55, groundEl]} size={[1.2, 3.0]} map={tex.lattice} />
      <RollerDoor position={[2.3, 1.5, groundEl]} size={[1.6, 3.0]} map={tex.roller} />
      <RollerDoor position={[4.1, 1.5, groundEl]} size={[1.6, 3.0]} map={tex.roller} />

      {/* ===== White sign band / awning + red strip ===== */}
      <mesh
        position={[0, (B.band.y0 + B.band.y1) / 2, (B.band.front + -D / 2) / 2]}
        castShadow
        receiveShadow
      >
        <boxGeometry
          args={[W + 0.6, B.band.y1 - B.band.y0, B.band.front + D / 2]}
        />
        <meshStandardMaterial color={COLORS.facadeWhite} roughness={0.6} />
      </mesh>
      {/* thin red strip on the band's top front edge */}
      <mesh position={[0, B.band.y1 - 0.06, B.band.front + 0.01]} castShadow>
        <boxGeometry args={[W + 0.7, 0.18, 0.14]} />
        <meshStandardMaterial color={COLORS.red} roughness={0.45} />
      </mesh>

      {/* ===== Upper graphite block (floors 2 & 3) ===== */}
      <mesh position={[0, upperCY, upperCZ]} castShadow receiveShadow>
        <boxGeometry args={[W, upperH, upperD]} />
        <meshStandardMaterial map={tex.plaster} color="#ffffff" roughness={0.95} />
      </mesh>

      <FloorElements winY={f2} doorY={d2} />
      <FloorElements winY={f3} doorY={d3} />

      {/* ===== Dark marquees (projecting slabs) ===== */}
      <Marquee y={B.slabA.y} zFront={B.slabA.front} width={W + 1} thickness={0.28} />
      <Marquee y={B.slabB.y} zFront={B.slabB.front} width={W + 1} thickness={0.34} />

      {/* ===== Parapet (platibanda) ===== */}
      <mesh position={[0, parCY, upperCZ]} castShadow receiveShadow>
        <boxGeometry args={[W, parH, upperD]} />
        <meshStandardMaterial map={tex.plaster} color="#ffffff" roughness={0.95} />
      </mesh>

      {/* ===== Dark roof cap (overhangs front + sides) ===== */}
      <Marquee
        y={B.roof.y}
        zFront={B.roof.front}
        zBack={-D / 2 - 0.5}
        width={W + 1.6}
        thickness={0.4}
        brackets={false}
      />
    </group>
  )
}

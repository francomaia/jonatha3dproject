/**
 * Natural daylight: a hemisphere fill for soft sky/ground bounce, a low
 * ambient term, and a strong directional "sun" from the side that casts the
 * scene's soft shadows. The sun direction is shared with the Sky component.
 */
export const SUN_POSITION = [26, 33, 26]

export default function Lights() {
  return (
    <>
      <hemisphereLight
        color="#dbeaff"
        groundColor="#9a8e7d"
        intensity={0.75}
      />
      <ambientLight intensity={0.32} />
      <directionalLight
        castShadow
        position={SUN_POSITION}
        intensity={2.3}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={130}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
    </>
  )
}

import { Suspense, useCallback, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'

import Scene from './components/Scene'
import ViewControls from './components/ViewControls'
import { DEFAULT_VIEW, VIEWS } from './scene/config'

export default function App() {
  const controlsRef = useRef(null)
  const [view, setView] = useState({ name: DEFAULT_VIEW, n: 0 })
  const [ready, setReady] = useState(false)

  const select = useCallback((name) => {
    setView((v) => ({ name, n: v.n + 1 }))
  }, [])

  const reset = useCallback(() => select(DEFAULT_VIEW), [select])

  return (
    <>
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: VIEWS.front.pos.toArray(), fov: 42, near: 0.1, far: 600 }}
        onCreated={() => setReady(true)}
      >
        <color attach="background" args={['#bcd4f0']} />
        <Suspense fallback={null}>
          <Scene viewName={view.name} nonce={view.n} controlsRef={controlsRef} />
        </Suspense>
      </Canvas>

      <ViewControls active={view.name} onSelect={select} onReset={reset} />

      {!ready && (
        <div className="loader">
          <div className="spinner" />
          <span>Carregando cena 3D…</span>
        </div>
      )}
    </>
  )
}

/** HTML overlay: branding, hints and the camera view buttons. */
const VIEW_BUTTONS = [
  { id: 'front', label: 'Frontal' },
  { id: 'right', label: 'Lateral Direita' },
  { id: 'top', label: 'Superior' },
  { id: 'free', label: '360° Livre' },
]

export default function ViewControls({ active, onSelect, onReset }) {
  return (
    <div className="ui-overlay">
      <div className="brand">
        <h1>
          Edifício 3D <span className="accent">·</span> 360°
        </h1>
        <p>Visualização arquitetônica interativa</p>
      </div>

      <div className="hint">
        <div>
          <b>Arrastar</b> girar · <b>Scroll</b> zoom
        </div>
        <div>
          <b>2 dedos</b> mover · <b>pinça</b> zoom
        </div>
      </div>

      <div className="controls">
        {VIEW_BUTTONS.map((b) => (
          <button
            key={b.id}
            className={active === b.id ? 'active' : ''}
            onClick={() => onSelect(b.id)}
          >
            {b.label}
          </button>
        ))}
        <span className="sep" />
        <button onClick={onReset}>Resetar Câmera</button>
      </div>
    </div>
  )
}

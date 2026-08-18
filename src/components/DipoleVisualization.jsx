import '../styles/DipoleVisualization.css'

function DipoleVisualization({ dipole, onRealize, onRemove }) {
  return (
    <div className="dipole-container">
      {/* Левый конец гантели (Желание) */}
      <div className="dipole-end desire-end">
        <div className="dipole-circle desire-circle">
          <span className="dipole-icon">💭</span>
        </div>
      </div>

      {/* Стержень гантели */}
      <div className="dipole-bar"></div>

      {/* Правый конец гантели (Предложение) */}
      <div className="dipole-end offer-end">
        <div className="dipole-circle offer-circle">
          <span className="dipole-icon">🎁</span>
        </div>
      </div>

      {/* Управление диполем */}
      <div className="dipole-controls">
        <button className="control-btn realize-btn" onClick={onRealize} title="Реализовано!">
          ✅
        </button>
        <button className="control-btn remove-btn" onClick={onRemove} title="Удалить">
          ✕
        </button>
      </div>
    </div>
  )
}

export default DipoleVisualization

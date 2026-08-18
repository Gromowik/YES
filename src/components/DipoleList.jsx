import '../styles/DipoleList.css'

function DipoleList({ dipoles, onComplete, onRemove, showMatches }) {
  if (dipoles.length === 0) {
    return (
      <div className="empty-state">
        <p>Здесь пока ничего нет. Создайте первый диполь! ✨</p>
      </div>
    )
  }

  return (
    <div className="dipole-list">
      {dipoles.map((dipole) => (
        <div key={dipole.id} className={`dipole-card ${dipole.status}`}>
          <div className="dipole-header">
            <h3>Диполь #{dipole.id.toString().slice(-4)}</h3>
            <span className="status-badge">{dipole.status === 'potential' ? '⚡ Активен' : '✨ Реализован'}</span>
          </div>

          <div className="dipole-body">
            <div className="side desire">
              <span className="side-label">💭 Желание</span>
              <p className="side-text">{dipole.desire}</p>
              <div className="weight-display">
                <div className="weight-bar">
                  <div
                    className="weight-fill"
                    style={{ width: `${(dipole.desireWeight / 10) * 100}%` }}
                  ></div>
                </div>
                <span className="weight-number">{dipole.desireWeight}</span>
              </div>
            </div>

            <div className="separator">↔️</div>

            <div className="side offer">
              <span className="side-label">🎁 Предложение</span>
              <p className="side-text">{dipole.offer}</p>
              <div className="weight-display">
                <div className="weight-bar">
                  <div
                    className="weight-fill"
                    style={{ width: `${(dipole.offerWeight / 10) * 100}%` }}
                  ></div>
                </div>
                <span className="weight-number">{dipole.offerWeight}</span>
              </div>
            </div>
          </div>

          {showMatches && (
            <div className="dipole-footer">
              <button
                className="match-btn"
                onClick={() => onComplete(dipole.id)}
              >
                ✨ Нашел Совпадение!
              </button>
            </div>
          )}

          <button
            className="remove-btn"
            onClick={() => onRemove(dipole.id)}
            title="Удалить диполь"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}

export default DipoleList

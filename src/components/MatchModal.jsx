import '../styles/MatchModal.css'

function MatchModal({ item1, item2, onConfirm, onCancel }) {
  const maxWeight = Math.max(item1.weight, item2.weight)
  const weightDiff = Math.abs(item1.weight - item2.weight)
  const compatibilityPercent = Math.round((1 - weightDiff / maxWeight) * 100)
  const isCompatible = weightDiff <= maxWeight * 0.6

  return (
    <div className="match-modal-overlay" onClick={onCancel}>
      <div className="match-modal" onClick={(e) => e.stopPropagation()}>
        <div className="match-modal-header">
          <h2>⚡ Проверка Совпадения</h2>
          <button className="close-btn" onClick={onCancel}>✕</button>
        </div>

        <div className="match-modal-body">
          <div className="match-cards-container">
            {/* Первый элемент */}
            <div className="match-card-wrapper">
              <div className={`match-card ${item1.type}`}>
                <div className="match-card-header">
                  <div className={`match-icon ${item1.type}`}>
                    {item1.type === 'desire' ? '💭' : '🎁'}
                  </div>
                  <h3>{item1.name}</h3>
                </div>
                <p className="match-card-description">{item1.description}</p>
                <div className="match-card-weight">
                  <strong>Вес: {item1.weight}/10</strong>
                  <div className="weight-bar">
                    <div className="weight-fill" style={{ width: `${item1.weight * 10}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Стрелка в центре */}
            <div className="match-arrow">
              <div className="arrow-icon">↔</div>
            </div>

            {/* Второй элемент */}
            <div className="match-card-wrapper">
              <div className={`match-card ${item2.type}`}>
                <div className="match-card-header">
                  <div className={`match-icon ${item2.type}`}>
                    {item2.type === 'desire' ? '💭' : '🎁'}
                  </div>
                  <h3>{item2.name}</h3>
                </div>
                <p className="match-card-description">{item2.description}</p>
                <div className="match-card-weight">
                  <strong>Вес: {item2.weight}/10</strong>
                  <div className="weight-bar">
                    <div className="weight-fill" style={{ width: `${item2.weight * 10}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Результат совместимости */}
          <div className={`compatibility-result ${isCompatible ? 'compatible' : 'incompatible'}`}>
            <div className="compatibility-header">
              {isCompatible ? '✅ Совместимость достаточна' : '⚠️ Несовместимо'}
            </div>
            <div className="compatibility-details">
              <p>
                <strong>Разница весов:</strong> {weightDiff} (
                {Math.round((weightDiff / maxWeight) * 100)}%)
              </p>
              <p>
                <strong>Совместимость:</strong> {compatibilityPercent}%
              </p>
              <p className="compatibility-message">
                {isCompatible
                  ? 'Вес этих элементов хорошо подходит друг другу. Вы можете создать диполь!'
                  : 'Разница в весах слишком велика. Нужно более сбалансированное совпадение.'}
              </p>
            </div>
          </div>
        </div>

        <div className="match-modal-footer">
          <button className="btn-cancel" onClick={onCancel}>
            Отмена
          </button>
          <button
            className={`btn-confirm ${isCompatible ? '' : 'disabled'}`}
            onClick={onConfirm}
            disabled={!isCompatible}
          >
            {isCompatible ? '✨ Создать Диполь' : 'Недоступно'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MatchModal

import { useState, useRef, useEffect } from 'react'
import '../styles/SphereShell.css'
import ItemCard from './ItemCard'
import MatchModal from './MatchModal'
import DipoleVisualization from './DipoleVisualization'

function SphereShell() {
  const canvasRef = useRef(null)
  const [items, setItems] = useState([])
  const [dipoles, setDipoles] = useState([])
  const [realizedDipoles, setRealizedDipoles] = useState([])
  const [draggedItem, setDraggedItem] = useState(null)
  const [editingItem, setEditingItem] = useState(null)
  const [matchModal, setMatchModal] = useState(null)
  const [containerSize, setContainerSize] = useState({ width: 800, height: 600 })

  const CIRCLE_RADIUS = 150
  const ITEM_RADIUS = 20
  const CENTER = { x: containerSize.width / 2, y: containerSize.height / 2 }

  // Вычисляем радиус окружности в зависимости от количества элементов
  const calculateRadius = () => {
    const itemCount = items.length + dipoles.length
    return Math.max(150, 150 + itemCount * 8)
  }

  const currentRadius = calculateRadius()

  // Получить констрейн позицию на окружности
  const getConstrainedPos = (mouseX, mouseY) => {
    const dx = mouseX - CENTER.x
    const dy = mouseY - CENTER.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance === 0) return { x: CENTER.x + currentRadius, y: CENTER.y, angle: 0 }

    const angle = Math.atan2(dy, dx)
    return {
      x: CENTER.x + currentRadius * Math.cos(angle),
      y: CENTER.y + currentRadius * Math.sin(angle),
      angle: angle,
    }
  }

  // Добавить новый элемент
  const addItem = (type) => {
    const angle = (items.length * 2 * Math.PI) / Math.max(1, items.length + 1)
    const newItem = {
      id: Date.now(),
      type: type, // 'desire' or 'offer'
      name: `${type === 'desire' ? 'Желание' : 'Предложение'} ${items.length + 1}`,
      description: '',
      weight: 5,
      image: null,
      x: CENTER.x + currentRadius * Math.cos(angle),
      y: CENTER.y + currentRadius * Math.sin(angle),
      angle: angle,
    }
    setItems([...items, newItem])
  }

  // Обновить элемент
  const updateItem = (id, updates) => {
    setItems(items.map((item) => (item.id === id ? { ...item, ...updates } : item)))
  }

  // Удалить элемент
  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
    setEditingItem(null)
  }

  // Проверка перекрытия
  const checkOverlap = (draggedItem) => {
    for (let item of items) {
      if (item.id === draggedItem.id) continue

      const distance = Math.sqrt(
        Math.pow(draggedItem.x - item.x, 2) + Math.pow(draggedItem.y - item.y, 2)
      )

      if (distance < ITEM_RADIUS * 3 && draggedItem.type !== item.type) {
        setMatchModal({ item1: draggedItem, item2: item })
        return
      }
    }
  }

  // Создать диполь
  const createDipole = (item1, item2) => {
    const newDipole = {
      id: Date.now(),
      desire: item1.type === 'desire' ? item1 : item2,
      offer: item1.type === 'offer' ? item1 : item2,
      x: (item1.x + item2.x) / 2,
      y: (item1.y + item2.y) / 2,
      angle: (item1.angle + item2.angle) / 2,
      status: 'potential',
    }

    // Удаляем исходные элементы и добавляем диполь
    setItems(items.filter((item) => item.id !== item1.id && item.id !== item2.id))
    setDipoles([...dipoles, newDipole])
    setMatchModal(null)
  }

  // Реализовать диполь
  const realizeDipole = (id) => {
    const dipole = dipoles.find((d) => d.id === id)
    if (dipole) {
      setDipoles(dipoles.filter((d) => d.id !== id))
      setRealizedDipoles([...realizedDipoles, { ...dipole, status: 'realized' }])
    }
  }

  // Удалить диполь
  const removeDipole = (id) => {
    setDipoles(dipoles.filter((d) => d.id !== id))
  }

  // Drag handlers
  const handleMouseDown = (e, itemId) => {
    const item = items.find((i) => i.id === itemId)
    if (item) {
      setDraggedItem(item)
    }
  }

  const handleMouseMove = (e) => {
    if (!draggedItem || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const constrained = getConstrainedPos(mouseX, mouseY)
    const updatedItem = {
      ...draggedItem,
      x: constrained.x,
      y: constrained.y,
      angle: constrained.angle,
    }
    setDraggedItem(updatedItem)
    updateItem(draggedItem.id, constrained)
  }

  const handleMouseUp = (e) => {
    if (draggedItem) {
      checkOverlap(draggedItem)
      setDraggedItem(null)
    }
  }

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [draggedItem, items])

  return (
    <div className="sphere-shell-container">
      <div className="sphere-controls">
        <button className="btn-add-desire" onClick={() => addItem('desire')}>
          ➕ Желание (Красное)
        </button>
        <button className="btn-add-offer" onClick={() => addItem('offer')}>
          ➕ Предложение (Синее)
        </button>
      </div>

      <div className="sphere-wrapper">
        <div className="sphere-section">
          <h2>🌍 Потенциальное Поле</h2>
          <div
            ref={canvasRef}
            className="sphere-canvas"
            style={{
              width: `${containerSize.width}px`,
              height: `${containerSize.height}px`,
            }}
          >
            {/* Чертим окружность */}
            <svg
              className="orbit"
              style={{
                width: '100%',
                height: '100%',
              }}
            >
              <circle
                cx={CENTER.x}
                cy={CENTER.y}
                r={currentRadius}
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              <circle cx={CENTER.x} cy={CENTER.y} r="5" fill="#667eea" />
            </svg>

            {/* Рисуем диполи */}
            {dipoles.map((dipole) => (
              <div
                key={dipole.id}
                className="dipole-visual"
                style={{
                  left: `${dipole.x}px`,
                  top: `${dipole.y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <DipoleVisualization
                  dipole={dipole}
                  onRealize={() => realizeDipole(dipole.id)}
                  onRemove={() => removeDipole(dipole.id)}
                />
              </div>
            ))}

            {/* Рисуем элементы */}
            {items.map((item) => (
              <div
                key={item.id}
                className={`sphere-item ${item.type}`}
                style={{
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                }}
                onMouseDown={(e) => handleMouseDown(e, item.id)}
                onDoubleClick={() => setEditingItem(item)}
                title={item.name}
              >
                <div className={`item-label ${item.type}`}>
                  {item.name}
                </div>
                <div className={`item-circle ${item.type}`}>
                  <span className="item-name">{item.name.charAt(0).toUpperCase()}</span>
                </div>
                <button
                  className="item-remove"
                  onClick={() => removeItem(item.id)}
                  title="Удалить"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="sphere-section">
          <h2>✨ Реализованный Опыт</h2>
          <div className="realized-container">
            {realizedDipoles.length === 0 ? (
              <p className="empty-message">Пока нет реализованных диполей...</p>
            ) : (
              <div className="realized-dipoles">
                {realizedDipoles.map((dipole) => (
                  <div key={dipole.id} className="realized-dipole-card">
                    <div className="realized-item">
                      <strong>💭 {dipole.desire.name}</strong>
                      <p>{dipole.desire.description}</p>
                    </div>
                    <div className="realized-arrow">↔</div>
                    <div className="realized-item">
                      <strong>🎁 {dipole.offer.name}</strong>
                      <p>{dipole.offer.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Модальное окно для редактирования */}
      {editingItem && (
        <ItemCard
          item={editingItem}
          onSave={(updates) => {
            updateItem(editingItem.id, updates)
            setEditingItem(null)
          }}
          onClose={() => setEditingItem(null)}
        />
      )}

      {/* Модальное окно для сравнения и создания диполя */}
      {matchModal && (
        <MatchModal
          item1={matchModal.item1}
          item2={matchModal.item2}
          onConfirm={() => createDipole(matchModal.item1, matchModal.item2)}
          onCancel={() => setMatchModal(null)}
        />
      )}
    </div>
  )
}

export default SphereShell

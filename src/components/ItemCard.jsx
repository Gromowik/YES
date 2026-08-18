import { useState } from 'react'
import '../styles/ItemCard.css'

function ItemCard({ item, onSave, onClose }) {
  const [name, setName] = useState(item.name)
  const [description, setDescription] = useState(item.description)
  const [weight, setWeight] = useState(item.weight)
  const [imagePreview, setImagePreview] = useState(item.image)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImagePreview(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    onSave({
      name,
      description,
      weight: parseInt(weight),
      image: imagePreview,
    })
  }

  const typeLabel = item.type === 'desire' ? '💭 Желание' : '🎁 Предложение'
  const typeColor = item.type === 'desire' ? '#ff6b6b' : '#4c6ef5'

  return (
    <div className="item-card-overlay" onClick={onClose}>
      <div className="item-card-modal" onClick={(e) => e.stopPropagation()}>
        <div className="item-card-header" style={{ borderColor: typeColor }}>
          <h2>{typeLabel}</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="item-card-body">
          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Введите название"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Описание:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Подробное описание..."
              className="form-textarea"
              rows="4"
            ></textarea>
          </div>

          <div className="form-group">
            <label>Вес (значимость): {weight}</label>
            <input
              type="range"
              min="1"
              max="10"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="form-slider"
            />
            <div className="weight-bar">
              <div className="weight-fill" style={{ width: `${weight * 10}%` }}></div>
            </div>
          </div>

          <div className="form-group">
            <label>Фото:</label>
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="form-input"
            />
          </div>
        </div>

        <div className="item-card-footer">
          <button className="btn-cancel" onClick={onClose}>
            Отмена
          </button>
          <button className="btn-save" onClick={handleSave}>
            Сохранить
          </button>
        </div>
      </div>
    </div>
  )
}

export default ItemCard

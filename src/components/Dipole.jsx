import { useState } from 'react'
import '../styles/Dipole.css'

function Dipole({ onAdd }) {
  const [desire, setDesire] = useState('')
  const [desireWeight, setDesireWeight] = useState(5)
  const [offer, setOffer] = useState('')
  const [offerWeight, setOfferWeight] = useState(5)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!desire.trim() || !offer.trim()) {
      setError('Пожалуйста, заполните оба поля')
      return
    }

    if (Math.abs(desireWeight - offerWeight) > 3) {
      setError('Вес желания и предложения должны быть близки (разница не более 3)')
      return
    }

    onAdd({
      desire: desire.trim(),
      desireWeight: parseInt(desireWeight),
      offer: offer.trim(),
      offerWeight: parseInt(offerWeight),
    })

    setDesire('')
    setOffer('')
    setDesireWeight(5)
    setOfferWeight(5)
    setError('')
  }

  return (
    <form className="dipole-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="desire">Мое Желание 💭</label>
          <input
            id="desire"
            type="text"
            placeholder="Что я хочу получить?"
            value={desire}
            onChange={(e) => setDesire(e.target.value)}
            className="input"
          />
          <div className="weight-control">
            <label htmlFor="desireWeight">Вес желания:</label>
            <input
              id="desireWeight"
              type="range"
              min="1"
              max="10"
              value={desireWeight}
              onChange={(e) => setDesireWeight(e.target.value)}
              className="slider"
            />
            <span className="weight-value">{desireWeight}</span>
          </div>
        </div>

        <div className="dipole-separator">↔️</div>

        <div className="form-group">
          <label htmlFor="offer">Мое Предложение 🎁</label>
          <input
            id="offer"
            type="text"
            placeholder="Что я могу дать?"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            className="input"
          />
          <div className="weight-control">
            <label htmlFor="offerWeight">Вес предложения:</label>
            <input
              id="offerWeight"
              type="range"
              min="1"
              max="10"
              value={offerWeight}
              onChange={(e) => setOfferWeight(e.target.value)}
              className="slider"
            />
            <span className="weight-value">{offerWeight}</span>
          </div>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <button type="submit" className="submit-btn">
        Запустить Диполь в Потенциальное Поле ⚡
      </button>
    </form>
  )
}

export default Dipole

import { useState } from 'react'
import '../styles/Shell.css'
import Dipole from './Dipole'
import DipoleList from './DipoleList'
import Philosophy from './Philosophy'

function Shell() {
  const [dipoles, setDipoles] = useState([])
  const [activeTab, setActiveTab] = useState('shell')
  const [userProfile, setUserProfile] = useState({
    name: 'Моя Сфера',
    successRate: 0,
    popularity: 0,
  })

  const addDipole = (dipole) => {
    const newDipole = {
      id: Date.now(),
      ...dipole,
      status: 'potential',
      createdAt: new Date(),
    }
    setDipoles([...dipoles, newDipole])
  }

  const completeDipole = (id) => {
    setDipoles(dipoles.map(d =>
      d.id === id
        ? { ...d, status: 'realized', completedAt: new Date() }
        : d
    ))
    // Увеличиваем метрику популярности
    setUserProfile({
      ...userProfile,
      successRate: Math.min(
        100,
        userProfile.successRate + 5
      ),
      popularity: userProfile.popularity + 10,
    })
  }

  const removeDipole = (id) => {
    setDipoles(dipoles.filter(d => d.id !== id))
  }

  const potentialField = dipoles.filter(d => d.status === 'potential')
  const realizedDipoles = dipoles.filter(d => d.status === 'realized')

  return (
    <div className="shell-container">
      <header className="shell-header">
        <h1>⚛️ Your Exchange Shell</h1>
        <div className="user-metrics">
          <div className="metric">
            <span className="label">Успешность:</span>
            <span className="value">{userProfile.successRate}%</span>
          </div>
          <div className="metric">
            <span className="label">Популярность:</span>
            <span className="value">{userProfile.popularity}</span>
          </div>
        </div>
      </header>

      <nav className="shell-nav">
        <button
          className={`nav-btn ${activeTab === 'shell' ? 'active' : ''}`}
          onClick={() => setActiveTab('shell')}
        >
          🌍 Оболочка
        </button>
        <button
          className={`nav-btn ${activeTab === 'philosophy' ? 'active' : ''}`}
          onClick={() => setActiveTab('philosophy')}
        >
          🧠 Философия
        </button>
      </nav>

      <main className="shell-main">
        {activeTab === 'shell' ? (
          <div className="shell-content">
            <section className="dipole-input-section">
              <h2>Создать Диполь</h2>
              <Dipole onAdd={addDipole} />
            </section>

            <section className="field-section">
              <h2>🌀 Потенциальное Поле</h2>
              <p className="field-description">
                {potentialField.length} диполей ищут совпадение
              </p>
              <DipoleList
                dipoles={potentialField}
                onComplete={completeDipole}
                onRemove={removeDipole}
                showMatches={true}
              />
            </section>

            <section className="realized-section">
              <h2>✨ Реализованные Диполи</h2>
              <p className="realized-description">
                {realizedDipoles.length} диполей сбылись и стали реальностью
              </p>
              <DipoleList
                dipoles={realizedDipoles}
                onRemove={removeDipole}
                showMatches={false}
              />
            </section>
          </div>
        ) : (
          <Philosophy />
        )}
      </main>

      <footer className="shell-footer">
        <p>
          💫 Система обмена ценностью. Каждый диполь — это возможность стать
          реальностью.
        </p>
      </footer>
    </div>
  )
}

export default Shell

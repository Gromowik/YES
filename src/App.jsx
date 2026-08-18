import { useState } from 'react'
import Shell from './components/Shell'
import SphereShell from './components/SphereShell'
import Docs from './components/Docs'
import './App.css'

function App() {
  const [viewMode, setViewMode] = useState('sphere') // 'sphere' | 'classic' | 'docs'

  return (
    <div className="app-container">
      <div className="view-switcher">
        <button
          className={`switcher-btn ${viewMode === 'sphere' ? 'active' : ''}`}
          onClick={() => setViewMode('sphere')}
        >
          🌍 Визуальная Сфера
        </button>
        <button
          className={`switcher-btn ${viewMode === 'classic' ? 'active' : ''}`}
          onClick={() => setViewMode('classic')}
        >
          📋 Классический Вид
        </button>
        <button
          className={`switcher-btn ${viewMode === 'docs' ? 'active' : ''}`}
          onClick={() => setViewMode('docs')}
        >
          📚 Справка
        </button>
      </div>
      {viewMode === 'sphere' && <SphereShell />}
      {viewMode === 'classic' && <Shell />}
      {viewMode === 'docs' && <Docs />}
    </div>
  )
}

export default App

import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import GlassPanel from './components/GlassPanel.jsx'
import Dock from './components/Dock.jsx'
import EdgePanel from './components/EdgePanel.jsx'
import './App.css'

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [activeTab, setActiveTab] = useState('Experience')
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      autoRaf: true,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ({ scroll }) => {
      setRevealed(scroll > 60)
    })
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleSelect = (id) => {
    setActiveTab(id)
    if (!revealed) {
      lenisRef.current?.scrollTo(window.innerHeight * 0.5)
    }
  }

  return (
    <>
      <div className="bg" />
      <div className={`bg-dim ${revealed ? 'dimmed' : ''}`} />

      <header className={`hero ${revealed ? 'hero-hidden' : ''}`}>
        <div className="masthead">
          <h1>Rutuparn</h1>
          <span className="masthead-sub" aria-label="Puranik">
            {'Puranik'.split('').map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </span>
        </div>
        <p>Software Engineer — Agentic AI · MLOps · Distributed Systems</p>
        <div className="scroll-hint">
          <span>scroll</span>
          <div className="scroll-hint-arrow">⌄</div>
        </div>
      </header>

      <div className="scroll-space" />

      <GlassPanel
        visible={revealed}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <Dock visible={revealed} activeTab={activeTab} onSelect={handleSelect} />

      <EdgePanel />
    </>
  )
}

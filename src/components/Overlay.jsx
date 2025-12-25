import React from 'react'
import './Overlay.css'

const Polymath = () => {
  return (
    <div className="polymath-card">
      <div className="card-header">
        <span className="role-badge">CLASS: POLYMATH</span>
        <span className="level">LVL. 24</span>
      </div>
      
      <div className="stats-grid">
        <Stat name="Engineering" value={90} />
        <Stat name="Design" value={85} />
        <Stat name="Strategy" value={70} />
        <Stat name="Storytelling" value={80} />
      </div>

      <div className="description">
        "Specializes in bridging the gap between technical complexity and artistic expression."
      </div>
    </div>
  )
}

const Stat = ({ name, value }) => (
  <div className="stat-row">
    <span className="stat-name">{name}</span>
    <div className="stat-bar-container">
      <div className="stat-bar-fill" style={{ width: `${value}%` }}></div>
    </div>
  </div>
)

export default function Overlay() {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const isScrolling = React.useRef(false)

  React.useEffect(() => {
    const handleScroll = (e) => {
      if (isScrolling.current) return
      
      if (e.deltaY > 0) {
        // Scroll Down
        setActiveIndex(prev => (prev < 2 ? prev + 1 : prev))
      } else {
        // Scroll Up
        setActiveIndex(prev => (prev > 0 ? prev - 1 : prev))
      }

      isScrolling.current = true
      setTimeout(() => { isScrolling.current = false }, 500) // Debounce
    }

    window.addEventListener('wheel', handleScroll)
    return () => window.removeEventListener('wheel', handleScroll)
  }, [])

  return (
    <div className="overlay">
      
      {/* Top Left: Identity */}
      <div className="header">
        <h1 className="title">Rutuparn Kulkarni</h1>
        <div className="subtitle">Exploration . Creation</div>
      </div>

      {/* Center Left: The Menu */}
      <div className="menu">
        <div 
          className={`menu-item ${activeIndex === 0 ? 'active' : ''}`}
          onClick={() => setActiveIndex(0)}
        >
          <span className="label">01 // IDENTITY</span>
          <div className="content">The Polymath</div>
          {activeIndex === 0 && <Polymath />}
        </div>
        
        <div 
          className={`menu-item ${activeIndex === 1 ? 'active' : ''}`}
          onClick={() => setActiveIndex(1)}
        >
          <span className="label">I Enrich my soul with</span>
          <div className="content">Architecture</div>
          {activeIndex === 1 && (
            <div className="description" style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
              "We shape our buildings; thereafter they shape us."
            </div>
          )}
        </div>

        <div 
          className={`menu-item ${activeIndex === 2 ? 'active' : ''}`}
          onClick={() => setActiveIndex(2)}
        >
          <span className="label">03 // SIGNAL</span>
          <div className="content">
            <a href="https://www.linkedin.com/in/rutuparn-kulkarni/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'block', marginBottom: '4px' }}>
              LinkedIn ↗
            </a>
            <a href="https://github.com/RUTUPARNk" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'block' }}>
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Right: Version/Footer */}
      <div className="footer">
        v1.0.0 // Ready Player One
      </div>

    </div>
  )
}

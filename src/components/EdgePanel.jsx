import { useEffect, useState } from 'react'
import { futureProjects } from '../data/resume.js'
import './EdgePanel.css'

export default function EdgePanel() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {open && <div className="edge-scrim" onClick={() => setOpen(false)} />}

      <button
        className={`edge-handle ${open ? 'edge-handle-open' : ''}`}
        aria-label={open ? 'Close ideas panel' : 'Open ideas panel'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="edge-handle-grip" />
      </button>

      <aside className={`edge-panel ${open ? 'edge-panel-open' : ''}`} aria-hidden={!open}>
        <header className="edge-head">
          <h3>Incubator</h3>
          <p>Ideas with a future — if I keep building them.</p>
        </header>

        <div className="edge-list" data-lenis-prevent>
          {futureProjects.map((p) => (
            <a
              className="edge-card"
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              tabIndex={open ? 0 : -1}
            >
              <div className="edge-card-top">
                <span className="edge-card-name">{p.name}</span>
                <span className="edge-card-arrow" aria-hidden="true">↗</span>
              </div>
              <span className="edge-card-tag">{p.tag}</span>
              <p className="edge-card-note">{p.note}</p>
            </a>
          ))}
        </div>
      </aside>
    </>
  )
}

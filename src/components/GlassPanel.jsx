import { resumeData } from '../data/resume.js'
import './GlassPanel.css'

const CONTACT = {
  name: 'Rutuparn Puranik',
  tagline: 'Agentic AI · MLOps · Distributed Systems',
  location: 'Mumbai, Maharashtra, India',
  email: 'avedant34@gmail.com',
  phone: '+91-7499-271817',
  github: 'https://github.com/RUTUPARNk',
  linkedin: 'https://www.linkedin.com/in/rutuparn-kulkarni/',
}

function SectionContent({ section }) {
  return (
    <div className="gp-section">
      {section.items.map((item, i) =>
        'label' in item ? (
          <div className="gp-skill-row" key={i}>
            <span className="gp-skill-label">{item.label}</span>
            <span className="gp-skill-value">{item.value}</span>
          </div>
        ) : (
          <article className="gp-item" key={i}>
            <header>
              <h3>
                {item.role || item.name}
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="gp-link">
                    ↗
                  </a>
                )}
              </h3>
              <p className="gp-item-sub">
                {[item.company, item.desc, item.period].filter(Boolean).join(' · ')}
              </p>
            </header>
            {item.points && (
              <ul>
                {item.points.map((pt, j) => (
                  <li key={j}>{pt}</li>
                ))}
              </ul>
            )}
          </article>
        )
      )}
    </div>
  )
}

export default function GlassPanel({ visible, activeTab, onTabChange }) {
  const section = resumeData[activeTab] ?? resumeData['Experience']

  return (
    <section
      className={`glass-panel ${visible ? 'panel-visible' : ''}`}
      aria-hidden={!visible}
    >
      <header className="gp-header">
        <div>
          <h2>{CONTACT.name}</h2>
          <p>{CONTACT.tagline}</p>
        </div>
        <div className="gp-contact">
          <span>{CONTACT.location}</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <span>{CONTACT.phone}</span>
        </div>
      </header>

      <nav className="gp-tabs">
        {Object.keys(resumeData).map((key) => (
          <button
            key={key}
            className={key === activeTab ? 'active' : ''}
            onClick={() => onTabChange(key)}
          >
            {resumeData[key].title}
          </button>
        ))}
      </nav>

      <div className="gp-scroll" data-lenis-prevent>
        <SectionContent section={section} />
      </div>
    </section>
  )
}

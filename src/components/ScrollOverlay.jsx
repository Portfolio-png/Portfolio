import React from 'react'
import './ScrollOverlay.css'

export default function ScrollOverlay({ section, onClose, data }) {
    if (!section || !data) return null;

    const content = data[section];

    const isProjectOrArch = section === "Projects" || section === "Architecture";

    return (
        <div className="scroll-overlay-container" onClick={onClose}>
            <div className="scroll-paper" onClick={(e) => e.stopPropagation()}>
                <div className="scroll-header">
                    <h2>{content.title}</h2>
                    <div className="red-stamp">秘</div>
                </div>
                
                <div className="scroll-content">
                    {section === "Experience" && content.items.map((item, i) => (
                        <div key={i} className="scroll-item">
                            <h3>{item.role}</h3>
                            <div className="subtitle">{item.company} | {item.period}</div>
                            <ul>
                                {item.points.map((pt, j) => <li key={j}>{pt}</li>)}
                            </ul>
                        </div>
                    ))}

                    {section === "Technical Skills" && (
                        <div className="skills-grid">
                            {content.items.map((item, i) => (
                                <div key={i} className="skill-row">
                                    <span className="skill-label">{item.label}:</span>
                                    <span className="skill-value">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {isProjectOrArch && content.items.map((item, i) => (
                        <div key={i} className="scroll-item">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                                <h3>{item.name}</h3>
                                {item.link && (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: '#0071e3', fontSize: '0.9rem', textDecoration: 'none' }}>
                                        Live Demo ↗
                                    </a>
                                )}
                            </div>
                            <div className="subtitle">{item.desc}</div>
                            <ul>
                                {item.points.map((pt, j) => <li key={j}>{pt}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="scroll-footer">
                    <button onClick={onClose}>Close Scroll</button>
                </div>
            </div>
        </div>
    )
}

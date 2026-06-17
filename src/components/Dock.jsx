import { useRef, useState } from 'react'
import { BriefcaseBusiness, Wrench, Rocket, GitPullRequest, Landmark, Mail } from 'lucide-react'
import './Dock.css'

// lucide dropped brand icons, so GitHub/LinkedIn are inline (Simple Icons paths)
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12v3.14c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
)

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
)

const ITEMS = [
  { id: 'Experience', label: 'Experience', Icon: BriefcaseBusiness },
  { id: 'Technical Skills', label: 'Skills', Icon: Wrench },
  { id: 'Projects', label: 'Projects', Icon: Rocket },
  { id: 'Open Source', label: 'Open Source', Icon: GitPullRequest },
  { id: 'Architecture', label: 'Architecture', Icon: Landmark },
  { type: 'sep' },
  { id: 'github', label: 'GitHub', Icon: GithubIcon, href: 'https://github.com/RUTUPARNk' },
  { id: 'linkedin', label: 'LinkedIn', Icon: LinkedinIcon, href: 'https://www.linkedin.com/in/rutuparn-kulkarni/' },
  { id: 'mail', label: 'Email', Icon: Mail, href: 'mailto:avedant34@gmail.com' },
]

const MAX_SCALE = 1.65
const RANGE = 110 // px around the cursor that gets magnified

function DockIcon({ item, mouseX, active, onSelect }) {
  const ref = useRef(null)

  let scale = 1
  if (mouseX !== null && ref.current) {
    const rect = ref.current.getBoundingClientRect()
    const dist = Math.abs(mouseX - (rect.left + rect.width / 2))
    scale = 1 + (MAX_SCALE - 1) * Math.max(0, 1 - dist / RANGE)
  }

  const inner = (
    <>
      <span className="dock-tooltip">{item.label}</span>
      <span className="dock-glyph">
        <item.Icon strokeWidth={1.8} />
      </span>
      {active && <span className="dock-dot" />}
    </>
  )

  const style = { transform: `scale(${scale})` }

  return item.href ? (
    <a
      ref={ref}
      className="dock-icon"
      style={style}
      href={item.href}
      target={item.href.startsWith('mailto') ? undefined : '_blank'}
      rel="noreferrer"
    >
      {inner}
    </a>
  ) : (
    <button ref={ref} className="dock-icon" style={style} onClick={() => onSelect(item.id)}>
      {inner}
    </button>
  )
}

export default function Dock({ visible, activeTab, onSelect }) {
  const [mouseX, setMouseX] = useState(null)

  return (
    <nav
      className={`dock ${visible ? 'dock-visible' : ''}`}
      onMouseMove={(e) => setMouseX(e.clientX)}
      onMouseLeave={() => setMouseX(null)}
    >
      {ITEMS.map((item, i) =>
        item.type === 'sep' ? (
          <span className="dock-sep" key={i} />
        ) : (
          <DockIcon
            key={item.id}
            item={item}
            mouseX={mouseX}
            active={item.id === activeTab}
            onSelect={onSelect}
          />
        )
      )}
    </nav>
  )
}

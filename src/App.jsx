import Scene from './Scene'
import Overlay from './components/Overlay'
import './index.css'

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Overlay />
      <Scene />
    </div>
  )
}

export default App

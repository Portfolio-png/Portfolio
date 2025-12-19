import React from 'react'
import * as THREE from 'three'

function BistroChair({ position, rotation }) {
  const woodColor = "#3d2616"
  const legThickness = 0.05
  return (
    <group position={position} rotation={rotation}>
      {/* Seat */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.4, 0.05, 0.4]} />
        <meshStandardMaterial color={woodColor} />
      </mesh>
      {/* Legs */}
      <mesh position={[0.15, 0.225, 0.15]}>
        <cylinderGeometry args={[legThickness, legThickness, 0.45]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[-0.15, 0.225, 0.15]}>
        <cylinderGeometry args={[legThickness, legThickness, 0.45]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[0.15, 0.225, -0.15]}>
        <cylinderGeometry args={[legThickness, legThickness, 0.45]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[-0.15, 0.225, -0.15]}>
        <cylinderGeometry args={[legThickness, legThickness, 0.45]} />
        <meshStandardMaterial color="black" />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.7, -0.18]}>
        <boxGeometry args={[0.4, 0.4, 0.05]} />
        <meshStandardMaterial color={woodColor} />
      </mesh>
    </group>
  )
}

function BistroTable({ position }) {
  return (
    <group position={position}>
      {/* Table Top */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.05, 32]} />
        <meshStandardMaterial color="white" />{/* White Tablecloth */}
      </mesh>
      {/* Central Leg */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.8]} />
        <meshStandardMaterial color="black" />
      </mesh>
      {/* Base */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.04]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* --- Table Settings --- */}
      {/* Plate 1 */}
      <mesh position={[0, 0.82, 0.25]}>
        <cylinderGeometry args={[0.12, 0.08, 0.02]} />
        <meshStandardMaterial color="white" />
      </mesh>
      {/* Plate 2 */}
      <mesh position={[0, 0.82, -0.25]}>
        <cylinderGeometry args={[0.12, 0.08, 0.02]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Wine Glass */}
      <mesh position={[0.2, 0.9, 0]}>
        <cylinderGeometry args={[0.04, 0.03, 0.15]} />
        <meshPhysicalMaterial 
          transmission={0.5} 
          roughness={0} 
          color="#ffcccc" // Rosé wine?
          thickness={0.1}
        />
      </mesh>
    </group>
  )
}

export default function Deck() {
  const texture = React.useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    
    // Base color (Grout/Darker stone)
    ctx.fillStyle = '#bfaea0' 
    ctx.fillRect(0, 0, 512, 512)

    // Draw Tiles
    ctx.fillStyle = '#e3dac9' // Light stone
    const tileSize = 64
    const gap = 4
    
    for (let x = 0; x < 512; x += tileSize) {
      for (let y = 0; y < 512; y += tileSize) {
        // Randomize slightly for natural look
        const tint = Math.random() * 20
        ctx.fillStyle = `rgb(${227-tint}, ${218-tint}, ${201-tint})`
        ctx.fillRect(x + gap, y + gap, tileSize - gap*2, tileSize - gap*2)
      }
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(4, 20) // Repeat along the long path
    return tex
  }, [])

  return (
    <group position={[-6, -0.5, 0]} rotation={[0, 0, 0]}>
      {/* 1. The Promenade Floor (Stone/Concrete) */}
      <mesh receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[8, 1, 60]} /> 
        <meshStandardMaterial map={texture} roughness={0.9} />
      </mesh>

      {/* 2. The Restaurant Wall (Background) */}
      <mesh position={[-3.5, 5, 0]}>
        <boxGeometry args={[1, 10, 60]} />
        <meshStandardMaterial color="#f4e4bc" />
      </mesh>

      {/* 3. The Awning Structure */}
      <group position={[-0.5, 4, 0]}>
        {/* Canvas */}
        <mesh rotation={[0, 0, 0.2]} position={[0, 0, 0]}>
           <boxGeometry args={[6.5, 0.1, 60]} />
           <meshStandardMaterial color="#ff4500" roughness={0.6} /> 
        </mesh>
        {/* Metal Supports */}
        {[-20, -10, 0, 10, 20].map((z) => (
           <mesh key={z} position={[2, -1, z]} rotation={[0, 0, -0.5]}>
             <cylinderGeometry args={[0.05, 0.05, 4]} />
             <meshStandardMaterial color="#333" />
           </mesh>
        ))}
      </group>

      {/* 4. Warm Hanging Lights (Lanterns) */}
      {[-15, -5, 5, 15].map((z, i) => (
        <group key={i} position={[2, 3.5, z]}>
           <pointLight intensity={2} distance={8} color="#ffd700" decay={2} />
           <mesh>
             <sphereGeometry args={[0.15]} />
             <meshStandardMaterial color="#ffcc00" emissive="#ffcc00" emissiveIntensity={2} />
           </mesh>
        </group>
      ))}

      {/* 5. Detailed Tables & Chairs */}
      {Array.from({ length: 12 }).map((_, i) => (
        <group key={i} position={[2, 0, (i - 6) * 4]}>
           <BistroTable position={[0, 0, 0]} />
           {/* Table Lamp */}
           <mesh position={[0, 0.85, 0]}>
             <cylinderGeometry args={[0.08, 0.08, 0.15]} />
             <meshStandardMaterial color="#ffccaa" emissive="#ffaa55" emissiveIntensity={0.5} />
           </mesh>
           <BistroChair position={[0.6, 0, 0]} rotation={[0, -1.5, 0]} />
           <BistroChair position={[-0.6, 0, 0]} rotation={[0, 1.5, 0]} />
        </group>
      ))}

      {/* 7. Canal Railing (Wrought Iron style) */}
      {Array.from({ length: 30 }).map((_, i) => (
        <group key={i} position={[3.8, 0, (i - 15) * 2]}>
           {/* Post */}
           <mesh position={[0, 0.5, 0]}>
             <boxGeometry args={[0.1, 1, 0.1]} />
             <meshStandardMaterial color="#222" />
           </mesh>
           {/* Top Bar */}
           <mesh position={[0, 0.9, 1]}>
             <boxGeometry args={[0.05, 0.05, 2]} />
             <meshStandardMaterial color="#222" />
           </mesh>
           {/* Middle Bar */}
           <mesh position={[0, 0.5, 1]}>
             <boxGeometry args={[0.05, 0.05, 2]} />
             <meshStandardMaterial color="#222" />
           </mesh>
        </group>
      ))}

      {/* 6. Greenery (Overhead Vines) */}
      {Array.from({ length: 30 }).map((_, i) => (
         <mesh key={i} position={[2.5 + Math.sin(i)*0.5, 4.2, (i - 15) * 2]}>
           <dodecahedronGeometry args={[0.6 + Math.random()*0.4, 0]} />
           <meshStandardMaterial color="#4a7c0f" roughness={1} />
         </mesh>
      ))}

    </group>
  )
}

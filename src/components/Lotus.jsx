import React, { useMemo } from 'react'
import * as THREE from 'three'

function LotusFlower({ position }) {
  return (
    <group position={position}>
       <mesh position={[0, 0.05, 0]}>
         <sphereGeometry args={[0.08, 8, 8]} />
         <meshStandardMaterial color="#ffff00" emissive="#ffee00" emissiveIntensity={0.5} />
       </mesh>
       {Array.from({length: 6}).map((_, i) => (
          <mesh key={i} rotation={[0.5, (i/6)*Math.PI*2, 0]} position={[Math.sin((i/6)*Math.PI*2)*0.08, 0, Math.cos((i/6)*Math.PI*2)*0.08]}>
             <cylinderGeometry args={[0, 0.05, 0.2]} />
             <meshStandardMaterial color="#ff69b4" />
          </mesh>
       ))}
       {Array.from({length: 8}).map((_, i) => (
          <mesh key={'out'+i} rotation={[1.0, (i/8)*Math.PI*2, 0]} position={[Math.sin((i/8)*Math.PI*2)*0.15, -0.05, Math.cos((i/8)*Math.PI*2)*0.15]}>
             <cylinderGeometry args={[0, 0.08, 0.3]} />
             <meshStandardMaterial color="#ffb7c5" />
          </mesh>
       ))}
    </group>
  )
}

function LotusPad({ position, rotation, scale }) {
  const leafGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.arc(0, 0, 0.5, 0.2, Math.PI * 2 - 0.2, false)
    shape.lineTo(0,0)
    return new THREE.ShapeGeometry(shape, 24)
  }, [])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={leafGeometry} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <meshStandardMaterial color="#2d5a27" side={THREE.DoubleSide} roughness={0.6} />
      </mesh>
       <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
         <ringGeometry args={[0, 0.05, 8]} />
         <meshStandardMaterial color="#3d6a37" />
       </mesh>
      {Math.random() > 0.6 && (
        <LotusFlower position={[0, 0.05, 0]} />
      )}
    </group>
  )
}

export default function Lotus() {
  const pads = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      position: [
        (Math.random() * 20) - 10, 
        -0.98, // Just on/above water surface (water is -1)
        (Math.random() * 30) - 10
      ],
      rotation: [0, Math.random() * Math.PI * 2, 0],
      scale: 0.5 + Math.random() * 0.5
    }))
  }, [])

  return (
    <group>
      {pads.map((pad, i) => (
        <LotusPad 
          key={i} 
          position={pad.position} 
          rotation={pad.rotation} 
          scale={[pad.scale, pad.scale, pad.scale]} 
        />
      ))}
    </group>
  )
}

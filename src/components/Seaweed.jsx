import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function GrassBlade({ position, scale }) {
  const ref = useRef()
  const randomPhase = useMemo(() => Math.random() * Math.PI * 2, [])
  
  useFrame((state) => {
    if (ref.current) {
        // Sway animation
        const t = state.clock.elapsedTime
        ref.current.rotation.z = Math.sin(t * 2 + randomPhase) * 0.1
        ref.current.rotation.x = Math.cos(t * 1.5 + randomPhase) * 0.1
    }
  })

  return (
    <group position={position} rotation={[0, Math.random() * Math.PI, 0]} scale={scale}>
      <mesh ref={ref} position={[0, 0.5, 0]}>
        <coneGeometry args={[0.05, 1, 4]} />
        <meshStandardMaterial color="#2d5a27" />
      </mesh>
    </group>
  )
}

export default function Seaweed() {
  // Generate random clumps
  const clumps = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      position: [
        (Math.random() * 15) - 2, 
        -2.9, // Sitting on the floor
        (Math.random() * 80) - 40
      ],
      scale: 0.5 + Math.random() * 0.5
    }))
  }, [])

  return (
    <group>
      {clumps.map((data, i) => (
         <group key={i} position={data.position}>
            {/* A clump of 3-5 blades */}
            {Array.from({ length: 4 }).map((_, j) => (
                <GrassBlade 
                    key={j} 
                    position={[Math.random()*0.2, 0, Math.random()*0.2]} 
                    scale={data.scale} 
                />
            ))}
         </group>
      ))}
    </group>
  )
}

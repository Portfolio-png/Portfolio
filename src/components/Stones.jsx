import React, { useMemo } from 'react'
import { Instance, Instances } from '@react-three/drei'

export default function Stones() {
  const stones = useMemo(() => {
    // Generate massive cliff-like rocks deep below
    return Array.from({ length: 40 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 30, 
        -5 - Math.random() * 5, // Deep: -5 to -10
        (Math.random() - 0.5) * 30
      ],
      scale: [
        3 + Math.random() * 5,  // Huge
        2 + Math.random() * 4, 
        3 + Math.random() * 5
      ],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]
    }))
  }, [])

  return (
    <group>
      {/* Deep Darker Rocks */}
      {stones.map((data, i) => (
        <mesh key={i} position={data.position} rotation={data.rotation} scale={data.scale}>
          <dodecahedronGeometry args={[1, 0]} /> {/* Low poly rock look */}
          <meshStandardMaterial 
            color="#546e7a" // Blue-grey slate
            roughness={0.9}
            flatShading
          />
        </mesh>
      ))}
      
      {/* Some lighter accent rocks higher up */}
       {Array.from({ length: 20 }).map((_, i) => (
         <mesh key={`small-${i}`} 
            position={[(Math.random()-0.5)*20, -3.5, (Math.random()-0.5)*20]}
            rotation={[Math.random(), Math.random(), Math.random()]}
            scale={[1, 0.8, 1]}
         >
            <dodecahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial color="#cfd8dc" roughness={0.8} flatShading />
         </mesh>
       ))}
    </group>
  )
}

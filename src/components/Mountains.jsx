import React, { useMemo } from 'react'

export default function Mountains() {
  const peaks = useMemo(() => {
    return Array.from({ length: 5 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 120, // Spread across horizon
        -2, 
        -70 - (Math.random() * 30) // Far depth
      ],
      scale: [
        25 + Math.random() * 15, 
        35 + Math.random() * 20, 
        25 + Math.random() * 15
      ],
      rotation: [0, Math.random() * Math.PI, 0]
    }))
  }, [])

  return (
    <group>
      {peaks.map((peak, i) => (
        <group key={i} position={peak.position} rotation={peak.rotation} scale={peak.scale}>
           {/* The Mountain Base */}
           <mesh position={[0, 0, 0]}>
             <coneGeometry args={[1, 1, 4]} /> {/* 4 sides = Pyramid style */}
             <meshStandardMaterial color="#4a7c59" roughness={0.9} />
           </mesh>
           {/* The Snow Cap - lightly scaled down and shifted up */}
           <mesh position={[0, 0.28, 0]} scale={[0.29, 0.45, 0.29]}>
             <coneGeometry args={[1, 1, 4]} />
             <meshStandardMaterial color="#ffffff" emissive="#eeeeff" emissiveIntensity={0.2} roughness={0.2} />
           </mesh>
        </group>
      ))}
    </group>
  )
}

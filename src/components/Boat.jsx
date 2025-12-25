import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from "@react-three/drei"
import * as THREE from 'three'

function Flower({ position, color, rotation, scale }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
        <mesh>
            <dodecahedronGeometry args={[0.07, 0]} />
            <meshStandardMaterial 
                color={color} 
                emissive={color}
                emissiveIntensity={0.8}
                toneMapped={false}
            />
        </mesh>
    </group>
  )
}

function BoatHull() {
    // A robust "Toy" Canoe made of 3 parts: Stern (Cone), Mid (Cylinder), Bow (Cone)
    // All "cut in half" using thetaLength to form an open hull.
    
    const material = <meshStandardMaterial color="#5d4037" roughness={0.8} />
    
    return (
        <group>
            {/* Middle Section - Half Cylinder */}
            {/* radiusTop, radiusBottom, height, segments, heightSeg, open, thetaStart, length */}
            <mesh rotation={[Math.PI/2, Math.PI/2, 0]} receiveShadow castShadow>
                <cylinderGeometry args={[0.6, 0.6, 2, 16, 1, false, 0, Math.PI]} />
                {material}
            </mesh>
            
            {/* Bow (Front) - Half Cone pointing forward (Z+) */}
            <mesh position={[0, 0, 1]} rotation={[-Math.PI/2, Math.PI/2, 0]} receiveShadow castShadow>
                {/* radiusTop=0.6, radiusBottom=0 (tip) */}
                <cylinderGeometry args={[0.6, 0, 1.5, 16, 1, false, 0, Math.PI]} />
                {material}
            </mesh>

            {/* Stern (Back) - Half Cone pointing backward (Z-) */}
            <mesh position={[0, 0, -1]} rotation={[Math.PI/2, Math.PI/2, 0]} receiveShadow castShadow>
                <cylinderGeometry args={[0.6, 0, 1.5, 16, 1, false, 0, Math.PI]} />
                {material}
            </mesh>
            
            {/* Interior Deck (Flat bottom) */}
            <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, -0.1, 0]}>
                <planeGeometry args={[1, 3]} />
                <meshStandardMaterial color="#3e2723" />
            </mesh>
        </group>
    )
}

function FlowerPile() {
    // Dense pile of flowers
    const flowerData = useMemo(() => {
        const dummy = []
        const colors = ['#F72585', '#B5179E', '#7209B7', '#560BAD', '#480CA8', '#FF4CC2']
        
        for(let i=0; i<500; i++) {
            // Distribute along length Z (-1.8 to 1.8)
            const z = (Math.random() - 0.5) * 3.5
            
            // Width X varies. Max 0.4 in middle, tapering to 0 at ends
            // Linear taper approximation
            const widthLimit = 0.4 * (1 - Math.abs(z)/2.0)
            const x = (Math.random() - 0.5) * 2 * widthLimit
            
            // Height Y - pile up slightly
            const y = Math.random() * 0.3 - 0.1

            const scale = Math.random() * 0.4 + 0.4
            const color = colors[Math.floor(Math.random() * colors.length)]
            const rotation = [Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI]
            
            dummy.push({ position: [x, y, z], color, rotation, scale })
        }
        return dummy
    }, [])

    return (
        <group position={[0, 0, 0]}>
            {flowerData.map((d, i) => (
                <Flower key={i} position={d.position} color={d.color} rotation={d.rotation} scale={d.scale} />
            ))}
        </group>
    )
}

export default function Boat({ position = [0, 0, 0] }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current.position.y = position[1] + Math.sin(t * 0.5) * 0.1
    ref.current.rotation.z = Math.sin(t * 0.3) * 0.05 
    ref.current.rotation.x = Math.sin(t * 0.2) * 0.03
  })

  return (
    <group ref={ref} position={position} rotation={[0, Math.PI/4, 0]}> 
      
      <BoatHull />
      <FlowerPile />
      
      {/* Lantern Hanging Post (Back) */}
      <group position={[0, 0.5, -1.2]} rotation={[0.2, 0, 0]}>
           <mesh>
               <cylinderGeometry args={[0.03, 0.03, 1.2]} />
               <meshStandardMaterial color="#3e2723" />
           </mesh>
           <mesh position={[0, 0.6, 0.2]}>
               <boxGeometry args={[0.15, 0.2, 0.15]} />
               <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={2} />
           </mesh>
      </group>

       {/* Oar / Paddle */}
       <group position={[0.4, 0.2, 0.5]} rotation={[0, 0, -0.5]}>
           <mesh>
               <cylinderGeometry args={[0.02, 0.02, 1.5]} />
               <meshStandardMaterial color="#4e342e" />
           </mesh>
           <mesh position={[0, -0.8, 0]} scale={[1, 0.3, 1]}>
               <dodecahedronGeometry args={[0.15, 0]} />
               <meshStandardMaterial color="#4e342e" />
           </mesh>
       </group>

    </group>
  )
}

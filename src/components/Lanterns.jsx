import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instances, Instance, Float } from '@react-three/drei'
import * as THREE from 'three'

function Lantern() {
    return (
        <group>
             {/* Paper Body */}
             <mesh>
                 <boxGeometry args={[0.3, 0.4, 0.3]} />
                 <meshStandardMaterial 
                    color="#ffaa00" 
                    emissive="#ff5500" 
                    emissiveIntensity={2} 
                    toneMapped={false} 
                    roughness={1}
                 />
             </mesh>
             {/* Wood Frames */}
             <mesh position={[0, 0.2, 0]}>
                 <boxGeometry args={[0.35, 0.05, 0.35]} />
                 <meshStandardMaterial color="#3e2723" />
             </mesh>
             <mesh position={[0, -0.2, 0]}>
                 <boxGeometry args={[0.35, 0.05, 0.35]} />
                 <meshStandardMaterial color="#3e2723" />
             </mesh>
        </group>
    )
}

function Fireflies() {
    const count = 50
    const particles = useMemo(() => {
        const temp = []
        for(let i=0; i<count; i++) {
            const t = Math.random() * 100
            const factor = Math.random() * 10 + 5
            const speed = Math.random() * 0.02 + 0.01
            const x = (Math.random() - 0.5) * 15
            const y = (Math.random() * 5) + 2
            const z = (Math.random() - 0.5) * 15
            temp.push({ t, factor, speed, xFactor: x, yFactor: y, zFactor: z, mx: 0, my: 0 })
        }
        return temp
    }, [])
    
    const dummy = useMemo(() => new THREE.Object3D(), [])
    const mesh = useRef()
    
    useFrame((state) => {
        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle
            t = particle.t += speed / 2
            const a = Math.cos(t) + Math.sin(t * 1) / 10
            const b = Math.sin(t) + Math.cos(t * 2) / 10
            const s = Math.cos(t)
            
            particle.mx += (xFactor - particle.mx) * 0.01
            particle.my += (yFactor - particle.my) * 0.01
            
            dummy.position.set(
                (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
                (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
                (particle.mx / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
            ) 
            dummy.scale.setScalar(s * 0.1 + 0.1) // Blink
            dummy.updateMatrix()
            mesh.current.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })
    
    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <dodecahedronGeometry args={[0.05, 0]} />
            <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={5} toneMapped={false} />
        </instancedMesh>
    )
}

export default function Lanterns() {
  const lanterns = useMemo(() => {
      return Array.from({ length: 15 }).map((_, i) => ({
          position: [
              (Math.random() - 0.5) * 20,
              -0.1, // Floating on water
              (Math.random() - 0.5) * 20
          ],
          rotation: [0, Math.random() * Math.PI, 0]
      }))
  }, [])

  return (
    <group>
        {/* Floating Lanterns */}
        {lanterns.map((l, i) => (
            <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <group position={l.position} rotation={l.rotation}>
                    <Lantern />
                    {/* Light for lantern */}
                    <pointLight distance={3} intensity={2} color="#ffaa00" decay={2} />
                </group>
            </Float>
        ))}
        
        {/* Magical Fireflies */}
        <Fireflies />
    </group>
  )
}

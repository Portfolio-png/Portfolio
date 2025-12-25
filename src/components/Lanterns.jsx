import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instances, Instance, Float, Text } from '@react-three/drei'
import * as THREE from 'three'

function Lantern({ color = "#ffaa00" }) {
    return (
        <group>
             {/* Paper Body */}
             <mesh>
                 <boxGeometry args={[0.3, 0.4, 0.3]} />
                 <meshStandardMaterial 
                    color={color} 
                    emissive={color} 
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

function TopicLantern({ position, label, onClick, color }) {
    const [hovered, setHover] = useState(false)
    
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <group 
                position={position} 
                onClick={(e) => { e.stopPropagation(); onClick() }}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
                scale={hovered ? 1.2 : 1}
            >
                <Lantern color={color} />
                <pointLight distance={3} intensity={3} color={color} decay={2} />
                
                {/* Floating Label */}
                <Text
                    position={[0, 0.8, 0]}
                    fontSize={hovered ? 0.4 : 0.3}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.02}
                    outlineColor="#000"
                >
                    {label}
                </Text>
            </group>
        </Float>
    )
}

const o = new THREE.Object3D()
const c = new THREE.Color()

function AmbientLanterns({ radius = 12 }) {
    const meshRef = useRef()
    const count = 200 // Total budget for outlines

    useMemo(() => {
        // Pre-calculate positions logic similar to before but for InstancedMesh
        // We can't easily toggle state per instance, so these are static decorative lanterns.
    }, [])

    useFrame((state) => {
        if (!meshRef.current) return
        const time = state.clock.elapsedTime
        
        // 1. Outer Circle Setup
        const outerCount = 120
        let idx = 0
        
        for(let i=0; i<outerCount; i++) {
            const theta = (i / outerCount) * Math.PI * 2
            const x = Math.cos(theta) * radius
            const z = Math.sin(theta) * radius
            const isWarm = x > 0
            
            o.position.set(x, -0.1 + Math.sin(time + x)*0.05, z) // Floating wave
            o.rotation.set(0, Math.sin(time * 0.5 + i), 0)
            o.updateMatrix()
            
            meshRef.current.setMatrixAt(idx, o.matrix)
            meshRef.current.setColorAt(idx, c.set(isWarm ? "#ff3030" : "#f1eee9"))
            idx++
        }

        // 2. Inner S-Curve Setup
        const arcCount = 40
        const rInner = radius / 2
        
        // Top Arc
        for(let i=0; i<=arcCount; i++) {
            const theta = Math.PI/2 + (i/arcCount) * Math.PI 
            const x = Math.cos(theta) * rInner
            const z = -rInner + Math.sin(theta) * rInner
            
            o.position.set(x, -0.1 + Math.sin(time + z)*0.05, z)
            o.rotation.set(0, time*0.2 + i, 0)
            o.updateMatrix()
            
            meshRef.current.setMatrixAt(idx, o.matrix)
            meshRef.current.setColorAt(idx, c.set("#ff3030"))
            idx++
        }
        
        // Bottom Arc
        for(let i=0; i<=arcCount; i++) {
            const theta = -Math.PI/2 + (i/arcCount) * Math.PI 
            const x = Math.cos(theta) * rInner
            const z = rInner + Math.sin(theta) * rInner

            o.position.set(x, -0.1 + Math.sin(time + z)*0.05, z)
            o.rotation.set(0, time*0.2 + i, 0)
            o.updateMatrix()
            
            meshRef.current.setMatrixAt(idx, o.matrix)
            meshRef.current.setColorAt(idx, c.set("#f1eee9"))
            idx++
        }

        meshRef.current.instanceMatrix.needsUpdate = true
        if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true
    })

    return (
        <instancedMesh ref={meshRef} args={[null, null, 250]}>
            <boxGeometry args={[0.3, 0.4, 0.3]} />
            <meshStandardMaterial 
                toneMapped={false} 
                emissiveIntensity={2} 
            />
        </instancedMesh>
    )
}

export default function Lanterns({ onOpenSection }) {
  const radius = 12
  
  // Specific Locations based on alignment
  const TOP_EYE = [0, 0.5, -radius/2]
  const BOT_EYE = [0, 0.5, radius/2]
  const SKILLS_POS = [6, 2, 0] // Moved out of trunk to the right side

  return (
    <group>
        {/* Optimized Ambient Lanterns (No individual lights) */}
        <AmbientLanterns radius={radius} />

        {/* Interactive Eyes (Keep Lights for these) */}
        <TopicLantern 
            position={TOP_EYE} 
            label="Projects" 
            color="#f1eee9" 
            onClick={() => onOpenSection("Projects")} 
        />
        
        <TopicLantern 
            position={BOT_EYE} 
            label="Experience" 
            color="#ff3030" 
            onClick={() => onOpenSection("Experience")} 
        />
        
        <TopicLantern 
            position={SKILLS_POS} 
            label="Skills" 
            color="#ccff00" 
            onClick={() => onOpenSection("Technical Skills")} 
        />
        
        <TopicLantern 
            position={[-6, 2, 0]} 
            label="Arch" 
            color="#9d00ff" 
            onClick={() => onOpenSection("Architecture")} 
        />
        
        <Fireflies />
    </group>
  )
}

import React, { useMemo, useRef } from 'react'
import { Instance, Instances } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Simple flower geometry
const flowerGeo = new THREE.DodecahedronGeometry(0.1, 0)
// Pink material
const flowerMat = new THREE.MeshStandardMaterial({
    color: "#ffc0cb",
    emissive: "#ff69b4",
    emissiveIntensity: 0.5,
    toneMapped: false,
    roughness: 0.5
})

function TreeBranch({ start, end, thickness, depth }) {
    // Determine vector and length
    const diff = new THREE.Vector3().subVectors(end, start)
    const length = diff.length()
    
    // Midpoint for position
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)
    
    // Orientation
    const quaternion = new THREE.Quaternion()
    // Cylinder default is Y axis. We need to rotate Y to match 'diff' vector
    const up = new THREE.Vector3(0, 1, 0)
    quaternion.setFromUnitVectors(up, diff.clone().normalize())

    return (
        <mesh position={mid} quaternion={quaternion} castShadow receiveShadow>
            <cylinderGeometry args={[thickness * 0.7, thickness, length, 8]} />
            <meshStandardMaterial color="#3e2723" roughness={0.9} />
        </mesh>
    )
}

function RecursiveTree({ position, angle, height, thickness, depth }) {
    if (depth <= 0) return null

    const end = new THREE.Vector3(
        position.x + Math.sin(angle.x) * Math.cos(angle.z) * height,
        position.y + Math.cos(angle.x) * height,
        position.z + Math.sin(angle.x) * Math.sin(angle.z) * height
    )

    // Branches
    const nextHeight = height * 0.75
    const nextThickness = thickness * 0.7
    
    return (
        <group>
            <TreeBranch start={position} end={end} thickness={thickness} depth={depth} />
            
            {/* Split into 2-3 branches */}
            <RecursiveTree 
                position={end} 
                angle={{ x: angle.x + 0.5, z: angle.z + 1 }} 
                height={nextHeight} 
                thickness={nextThickness} 
                depth={depth - 1} 
            />
             <RecursiveTree 
                position={end} 
                angle={{ x: angle.x - 0.4, z: angle.z - 2 }} 
                height={nextHeight} 
                thickness={nextThickness} 
                depth={depth - 1} 
            />
            {depth > 2 && Math.random() > 0.5 && (
                 <RecursiveTree 
                    position={end} 
                    angle={{ x: angle.x + 0.2, z: angle.z + 3 }} 
                    height={nextHeight} 
                    thickness={nextThickness} 
                    depth={depth - 1} 
                />
            )}
            
            {/* Flowers at tips */}
            {depth <= 2 && (
                <FlowerCluster position={end} count={5} radius={0.5} />
            )}
        </group>
    )
}

function FlowerCluster({ position, count, radius }) {
    // We will render these as Instances in the parent, but for now let's just push data
    // Actually, recursive structures are hard to pass data up from.
    // Let's use a simpler approach: Just render the wood structure here, but for flowers
    // we should pre-calculate the positions or use a separate loop.
    return null 
}


// Let's switch to a non-recursive generation for easier state management of instances
function ProceduralTree() {
    const { branches, flowers } = useMemo(() => {
        const _branches = []
        const _flowers = []
        
        function grow(start, angle, length, width, depth) {
            const end = new THREE.Vector3(
                start.x + Math.sin(angle.x) * Math.cos(angle.z) * length,
                start.y + Math.cos(angle.x) * length,
                start.z + Math.sin(angle.x) * Math.sin(angle.z) * length
            )
            
            _branches.push({ start: start.clone(), end: end.clone(), thickness: width })

            if (depth > 0) {
                // Branch out
                const numBranches = 2 + Math.floor(Math.random() * 2)
                for(let i=0; i<numBranches; i++) {
                    const newAngle = {
                        x: angle.x + (Math.random() - 0.5) * 1.5, // Spread out
                        z: angle.z + (Math.random() - 0.5) * 3    // Rotate around
                    }
                    grow(end, newAngle, length * 0.8, width * 0.7, depth - 1)
                }
            } else {
                // Tips - add flowers
                for(let j=0; j<8; j++) { // Clump of flowers
                     _flowers.push({
                         position: new THREE.Vector3(
                             end.x + (Math.random()-0.5)*1.0,
                             end.y + (Math.random()-0.5)*0.5,
                             end.z + (Math.random()-0.5)*1.0
                         ),
                         scale: Math.random() * 0.5 + 0.5,
                         rotation: [Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI]
                     })
                }
            }
        }
        
        // Trunk
        grow(new THREE.Vector3(0,-2,0), {x:0, z:0}, 3, 0.4, 4)
        
        return { branches: _branches, flowers: _flowers }
    }, [])
    
    return (
        <group rotation={[0.2, 0, 0]}>
            {/* Wood */}
            {branches.map((b, i) => (
                <TreeBranch key={i} start={b.start} end={b.end} thickness={b.thickness} />
            ))}
            
            {/* Flowers */}
            <Instances range={1000} geometry={flowerGeo} material={flowerMat}>
                {flowers.map((f, i) => (
                    <Instance 
                        key={i} 
                        position={f.position} 
                        scale={[f.scale, f.scale, f.scale]} 
                        rotation={f.rotation} 
                    />
                ))}
            </Instances>
        </group>
    )
}

const petalGeo = new THREE.PlaneGeometry(0.05, 0.05)
const petalMat = new THREE.MeshBasicMaterial({
    color: "#ffc0cb",
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.8
})

function FallingPetals() {
    const count = 300
    const mesh = useRef()
    
    // Initial random positions
    const particles = useMemo(() => {
        return Array.from({ length: count }).map(() => ({
            x: (Math.random() - 0.5) * 15,
            y: Math.random() * 10,
            z: (Math.random() - 0.5) * 15,
            rotation: [Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI],
            speed: Math.random() * 0.02 + 0.01,
            sway: Math.random() * 0.05,
            phase: Math.random() * Math.PI * 2
        }))
    }, [])

    const dummy = useMemo(() => new THREE.Object3D(), [])

    useFrame((state) => {
        const time = state.clock.elapsedTime
        particles.forEach((p, i) => {
            // Update position
            p.y -= p.speed
            p.x += Math.cos(time + p.phase) * p.sway
            p.z += Math.sin(time + p.phase) * p.sway
            
            // Rotating petals
            p.rotation[0] += 0.01
            p.rotation[1] += 0.02
            
            // Loop
            if (p.y < -3) {
                p.y = 8 + Math.random() * 4
                p.x = (Math.random() - 0.5) * 15
                p.z = (Math.random() - 0.5) * 15
            }
            
            dummy.position.set(p.x, p.y, p.z)
            dummy.rotation.set(p.rotation[0], p.rotation[1], p.rotation[2])
            dummy.updateMatrix()
            mesh.current.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })

    return (
        <instancedMesh ref={mesh} args={[petalGeo, petalMat, count]} />
    )
}

export default function Sakura() {
    const group = useRef()
    
    useFrame((state) => {
        const t = state.clock.elapsedTime
         // Gentle tree sway
        group.current.rotation.z = Math.sin(t * 0.5) * 0.02
        group.current.rotation.x = Math.cos(t * 0.3) * 0.01
    })

  return (
    <group ref={group}>
        <ProceduralTree />
        <FallingPetals />
    </group>
  )
}

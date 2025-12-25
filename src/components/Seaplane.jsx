import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from "@react-three/drei"
import * as THREE from 'three'

export default function Seaplane({ position = [0, 0, 0], scale = 1 }) {
    const group = useRef()
    
    useFrame((state) => {
        if (!group.current) return
        const t = state.clock.elapsedTime
        // Flying in a large figure-8 pattern
        group.current.position.x = Math.sin(t * 0.2) * 20
        group.current.position.z = position[2] + Math.cos(t * 0.4) * 10
        group.current.position.y = position[1] + Math.sin(t * 0.5) * 2
        
        // Banking into turns
        group.current.rotation.z = -Math.cos(t * 0.2) * 0.2
        group.current.rotation.x = Math.sin(t * 0.5) * 0.1
    })

    return (
        <group ref={group} position={position} scale={[scale, scale, scale]} rotation={[0.1, -0.5, 0.1]}>
            {/* Hull */}
            <RoundedBox args={[1.2, 1.4, 4]} radius={0.6} smoothness={8} position={[0, 0.5, 0]}>
                <meshStandardMaterial color="#e62e2e" roughness={0.2} metalness={0.1} />
            </RoundedBox>
            {/* Wings */}
            <RoundedBox args={[6, 0.2, 1.2]} radius={0.05} smoothness={4} position={[0, 1.6, 0.5]}>
                <meshStandardMaterial color="#e62e2e" roughness={0.2} />
            </RoundedBox>
            {/* Engine Pod */}
            <group position={[0, 1.6, -0.5]}>
                 <mesh rotation={[Math.PI/2, 0, 0]}>
                    <cylinderGeometry args={[0.4, 0.4, 1.2]} />
                    <meshStandardMaterial color="#ddd" metalness={0.5} />
                 </mesh>
                 {/* Propeller Blur */}
                 <mesh position={[0, 0, 0.7]} rotation={[0, 0, 0]}>
                    <cylinderGeometry args={[1.8, 1.8, 0.05, 32]} />
                    <meshStandardMaterial color="#ccc" transparent opacity={0.3} />
                 </mesh>
            </group>
            {/* Tail */}
             <RoundedBox args={[2, 0.1, 1]} radius={0.05} position={[0, 1.2, 1.8]}>
                <meshStandardMaterial color="#e62e2e" />
            </RoundedBox>
             <RoundedBox args={[0.1, 1.5, 1]} radius={0.05} position={[0, 1.2, 1.5]}>
                <meshStandardMaterial color="#e62e2e" />
            </RoundedBox>
             {/* Floats */}
             <group position={[0, -0.5, 0]}>
                <RoundedBox args={[0.4, 0.4, 3]} radius={0.2} position={[1.5, 0, 0]}>
                    <meshStandardMaterial color="#e62e2e" />
                </RoundedBox>
                <RoundedBox args={[0.4, 0.4, 3]} radius={0.2} position={[-1.5, 0, 0]}>
                     <meshStandardMaterial color="#e62e2e" />
                </RoundedBox>
                <mesh position={[1.5, 0.5, 0]}>
                    <cylinderGeometry args={[0.05, 0.05, 1]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
                <mesh position={[-1.5, 0.5, 0]}>
                    <cylinderGeometry args={[0.05, 0.05, 1]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
             </group>
        </group>
    )
}

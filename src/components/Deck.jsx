import React, { useMemo } from 'react'
import * as THREE from 'three'
import { RigidBody } from "@react-three/rapier"
import { Instances, Instance, RoundedBox } from "@react-three/drei"

// --- FOLIAGE SYSTEM ---
function GlobalLeafSystem({ children }) {
  return (
    <Instances range={20000} castShadow receiveShadow>
      <dodecahedronGeometry args={[0.15, 0]} />
      <meshStandardMaterial color="#2d5a27" roughness={0.6} />
      {children}
    </Instances>
  )
}

const beautyPalette = ["#2d5a27", "#4a7c0f", "#5ba81e", "#8f9e25", "#3a6a1f"]

function LeafCloud({ position, count = 10, scale = 1, colorUnify = false, spread = 1 }) {
  const seeds = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      pos: [
          (Math.random() - 0.5) * spread, 
          (Math.random() - 0.5) * spread, 
          (Math.random() - 0.5) * spread
      ],
      rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
      s: (0.8 + Math.random() * 0.8) * scale, 
      color: colorUnify ? "#2d5a27" : beautyPalette[Math.floor(Math.random() * beautyPalette.length)]
    }))
  }, [count, scale, colorUnify, spread])

  return (
    <group position={position}>
      {seeds.map((s, i) => (
        <Instance key={i} position={s.pos} rotation={s.rot} scale={s.s} color={s.color} />
      ))}
    </group>
  )
}

function CypressTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
        {/* Tall thin dark green shape */}
        <group position={[0, 4, 0]}>
            <LeafCloud count={25} scale={2} spread={0.8} colorUnify />
        </group>
        <group position={[0, 7, 0]}>
            <LeafCloud count={20} scale={1.8} spread={0.6} colorUnify />
        </group>
        <group position={[0, 9.5, 0]}>
            <LeafCloud count={10} scale={1.5} spread={0.4} colorUnify />
        </group>
        {/* Trunk hidden mostly */}
        <mesh position={[0, 2, 0]}>
            <cylinderGeometry args={[0.2, 0.4, 4]} />
            <meshStandardMaterial color="#2a1a10" />
        </mesh>
    </group>
  )
}

function IvyVine({ position, height = 5 }) {
    // localized ivy patch
    return (
        <group position={position}>
            {Array.from({length: Math.floor(height * 4)}).map((_, i) => (
                <LeafCloud key={i} position={[0, i * 0.3, 0]} count={3} scale={0.6} spread={0.4} />
            ))}
        </group>
    )
}

// --- ARCHITECTURE ---

function VillaBase() {
    return (
        <group>
            {/* Main Island Hull - Softened */}
            <mesh position={[0, 1, 0]} receiveShadow>
                <cylinderGeometry args={[16, 19, 10, 64]} />
                <meshStandardMaterial color="#e8dcca" roughness={1} /> 
            </mesh>
            {/* Pier - Rounded Stone */}
            <RoundedBox args={[4, 1.5, 20]} radius={0.1} smoothness={4} position={[0, 1, 22]} receiveShadow>
                <meshStandardMaterial color="#c5b595" roughness={0.8} />
            </RoundedBox>
            {/* Pier Posts */}
            {[14, 18, 22, 26, 30].map(z => (
                 <group key={z}>
                    <RoundedBox args={[0.3, 1, 0.3]} radius={0.05} position={[2.1, 2, z]}>
                        <meshStandardMaterial color="#554433" />
                    </RoundedBox>
                    <RoundedBox args={[0.3, 1, 0.3]} radius={0.05} position={[-2.1, 2, z]}>
                        <meshStandardMaterial color="#554433" />
                    </RoundedBox>
                 </group>
            ))}
        </group>
    )
}

function HotelBuilding() {
    return (
        <group position={[0, 6, 0]}>
            {/* MAIN WING - Soft Clay Look */}
            <RoundedBox args={[16, 6, 10]} radius={0.2} smoothness={4} position={[0, 3, 0]} castShadow receiveShadow>
                <meshStandardMaterial color="#fff8e7" roughness={0.9} />
            </RoundedBox>
            
            {/* ROOF - Custom pyramidal shape using Cone but softer materials */}
            <mesh position={[0, 7.5, 0]} rotation={[0, Math.PI/4, 0]}>
                 <coneGeometry args={[11, 4.5, 4]} /> {/* Lower profile */}
                 <meshStandardMaterial color="#d15e45" roughness={1} />
            </mesh>

            {/* SIDE TOWER */}
            <group position={[9, 1, -2]}>
                 <RoundedBox args={[4, 10, 4]} radius={0.2} smoothness={4} position={[0, 4, 0]}>
                    <meshStandardMaterial color="#fff8e7" />
                 </RoundedBox>
                 <mesh position={[0, 10.5, 0]}>
                    <coneGeometry args={[3, 2.5, 32]} />
                    <meshStandardMaterial color="#d15e45" roughness={1} />
                 </mesh>
            </group>

            {/* Windows - Dark Recessed */}
            {[-4, 0, 4].map(x => (
                <group key={x} position={[x, 3, 5.1]}>
                    <RoundedBox args={[1.5, 2.2, 0.2]} radius={0.1} position={[0, 0, -0.1]}>
                        <meshStandardMaterial color="#2d1d0e" roughness={0.8} /> 
                    </RoundedBox>
                     {/* Shutters */}
                     <RoundedBox args={[0.6, 2.1, 0.1]} radius={0.05} position={[0.9, 0, 0.05]}>
                         <meshStandardMaterial color="#5c8a4b" roughness={1} /> 
                     </RoundedBox>
                     <RoundedBox args={[0.6, 2.1, 0.1]} radius={0.05} position={[-0.9, 0, 0.05]}>
                        <meshStandardMaterial color="#5c8a4b" roughness={1} /> 
                     </RoundedBox>
                </group>
            ))}
        </group>
    )
}

function Seaplane({ position }) {
    // Fixed Orientation & Proportions
    return (
        <group position={position} rotation={[0.1, -0.5, 0.1]}> {/* Tilted slightly like it's floating */}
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
        </group>
    )
}

function BistroSet({ position }) {
    // ... existing ...
    return (
        <group position={position}>
           <mesh position={[0, 0.4, 0]}>
               <cylinderGeometry args={[0.4, 0.4, 0.05]} />
               <meshStandardMaterial color="white" />
           </mesh>
           <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 0.4]} />
                <meshStandardMaterial color="black" />
           </mesh>
           {/* Parasol */}
           <mesh position={[0, 1.6, 0]}>
               <coneGeometry args={[1.2, 0.6, 16]} />
               <meshStandardMaterial color="#ffeedd" side={THREE.DoubleSide} />
           </mesh>
           <mesh position={[0, 0.8, 0]}>
               <cylinderGeometry args={[0.04, 0.04, 1.6]} />
               <meshStandardMaterial color="#5c3a21" />
           </mesh>
        </group>
    )
}

// --- MAIN EXPORT ---
export default function Deck() {
  return (
    <group position={[-10, -2, -5]} rotation={[0, Math.PI / 5, 0]}> {/* Angled on the Left */}
      <GlobalLeafSystem>
        
        {/* PHYSICAL COLLIDERS */}
        <RigidBody type="fixed" colliders="hull">
            <VillaBase />
        </RigidBody>

        {/* VISUAL ARCHITECTURE */}
        <HotelBuilding />

        {/* --- SCENE DRESSING --- */}
        
        {/* CYPRESS TREES - The signature look */}
        <CypressTree position={[-12, 6, -5]} scale={1.2} />
        <CypressTree position={[-14, 5, 0]} scale={1.0} />
        <CypressTree position={[14, 5, -5]} scale={1.3} />
        <CypressTree position={[12, 5, 2]} scale={0.9} />
        <CypressTree position={[0, 7, -8]} scale={1.5} />

        {/* CLIMBING IVY */}
        <IvyVine position={[6, 7, 5.1]} height={3} />
        <IvyVine position={[-6, 7, 5.1]} height={4} />
        <IvyVine position={[10, 4, 1]} height={6} /> {/* On Tower */}

        {/* TERRACE CAFE */}
        <group position={[-10, 7.5, 4]}>
            <BistroSet position={[0, 0, 0]} />
            <BistroSet position={[2, 0, 1]} />
            <BistroSet position={[-1, 0, 2]} />
        </group>

        {/* PIER OBJECTS */}
        <group position={[0, 2.5, 25]}>
             <Seaplane position={[4, 0, 4]} />
             <mesh position={[1, 0, 0]}><boxGeometry args={[0.5, 0.5, 0.5]} /><meshStandardMaterial color="#886644" /></mesh>
             <mesh position={[-1.5, 0, 2]}><boxGeometry args={[0.6, 0.4, 0.8]} /><meshStandardMaterial color="#886644" /></mesh>
        </group>

      </GlobalLeafSystem>
    </group>
  )
}

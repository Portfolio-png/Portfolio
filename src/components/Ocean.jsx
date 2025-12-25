import React, { useRef } from 'react'
import { useLoader, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Ocean() {
  const ref = useRef()
  
  // Load the water normal map for ripples
  const waterNormals = useLoader(
    THREE.TextureLoader,
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/water/Water_1_M_Normal.jpg'
  )
  
  waterNormals.wrapS = waterNormals.wrapT = THREE.RepeatWrapping

  useFrame((state, delta) => {
    if (ref.current) {
      // Animate the normal map offset for flow
      waterNormals.offset.x += delta * 0.02
      waterNormals.offset.y += delta * 0.01
    }
  })

  return (
    <mesh 
      ref={ref}
      rotation={[-Math.PI / 2, 0, 0]} 
      position={[0, -1, 0]}
    >
      <planeGeometry args={[1000, 1000]} />
      <meshPhysicalMaterial
        color="#20b2aa" // Light Sea Green / Emerald tint
        transmission={1} 
        opacity={1}
        roughness={0.02} 
        metalness={0.1}
        reflectivity={1}
        ior={1.33} 
        thickness={10} 
        attenuationColor="#003311" // Deep dark green absorption
        attenuationDistance={25} 
        normalMap={waterNormals}
        normalScale={new THREE.Vector2(0.3, 0.3)} 
      />
    </mesh>
  )
}

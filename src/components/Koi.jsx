import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// 1. Procedural Koi Material - World Class Shader
// 1. World Class Koi Material using MeshStandardMaterial + onBeforeCompile
// This retains all PBR lighting, shadows, and environment maps while adding custom deformation and pattern.
const koiMaterialBase = new THREE.MeshStandardMaterial({
  color: "#ffffff",
  roughness: 0.3,
  metalness: 0.1,
  side: THREE.DoubleSide
});

const extendKoiMaterial = (shader) => {
  shader.uniforms.uTime = { value: 0 };
  shader.uniforms.uColorSpot = { value: new THREE.Color("#e62200") };

  // 1. VERTEX SHADER: Safe Injection via <common>
  shader.vertexShader = shader.vertexShader.replace(
    '#include <common>',
    `
    #include <common>
    uniform float uTime;
    varying vec3 vPos;
    `
  );

  shader.vertexShader = shader.vertexShader.replace(
    '#include <begin_vertex>',
    `
    #include <begin_vertex>
    vPos = position;
    
    // Complex Wiggle
    float wiggle = sin(position.z * 5.0 + uTime * 6.0) * 0.15;
    wiggle += sin(position.z * 2.0 + uTime * 3.0) * 0.05;
    
    float strength = smoothstep(-0.2, 0.5, position.z); 
    transformed.x += wiggle * strength;
    `
  );

  // 2. FRAGMENT SHADER: Safe Injection via <common>
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <common>',
    `
    #include <common>
    uniform vec3 uColorSpot;
    varying vec3 vPos;
    
    // Simple 3D Noise function
    float hash(vec3 p) {
      p  = fract( p*0.3183099 + .1 );
      p *= 17.0;
      return fract( p.x*p.y*p.z*(p.x+p.y+p.z) );
    }

    float noise(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f*f*(3.0-2.0*f);
      return mix(mix(mix( hash(i+vec3(0,0,0)), hash(i+vec3(1,0,0)),f.x),
                     mix( hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix( hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)),f.x),
                     mix( hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)),f.x),f.y),f.z);
    }
    `
  );

  shader.fragmentShader = shader.fragmentShader.replace(
     '#include <color_fragment>',
     `
     #include <color_fragment>
     
     // Generate organic spots based on object-space position
     float n = noise(vPos * 3.0 + vec3(0.0, 0.0, 0.0)); 
     float patch = smoothstep(0.45, 0.55, n);
     
     // Mix diffused white base with Red spots
     diffuseColor.rgb = mix(diffuseColor.rgb, uColorSpot, patch);
     `
  );

  koiMaterialBase.userData.shader = shader;
};

function KoiFish({ position, speed, scale }) {
  const meshRef = useRef()
  const finLeftRef = useRef()
  const finRightRef = useRef()
  const tailRef = useRef()
  
  const offset = useMemo(() => Math.random() * 100, [])
  const myScale = useMemo(() => scale || 1.0, [scale])

  // Clone base standard material for this instance
  const material = useMemo(() => {
    const m = koiMaterialBase.clone();
    m.onBeforeCompile = extendKoiMaterial;
    return m;
  }, [])
  
  // High detail body geometry
  const bodyGeo = useMemo(() => {
     const geo = new THREE.CapsuleGeometry(0.14, 0.7, 12, 32); 
     geo.rotateX(Math.PI / 2);
     return geo;
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime + offset
    
    // Update shader uniform if compiled
    if (material.userData.shader) {
        material.userData.shader.uniforms.uTime.value = t;
    }

    if (meshRef.current) {
       // Movement: Right to Left
       meshRef.current.position.x -= 0.02 * speed
       
       if (meshRef.current.position.x < -25) {
           meshRef.current.position.x = 25
           meshRef.current.position.z = (Math.random() - 0.5) * 35
       }
       
       // S-curve swim path
       meshRef.current.position.z += Math.cos(t * 0.5) * 0.01

       // Orientation
       meshRef.current.rotation.y = -Math.PI / 2
       meshRef.current.rotation.z = Math.sin(t * 2) * 0.08 // Banking
    }

    // Fin animations
    if (finLeftRef.current) finLeftRef.current.rotation.z = 0.5 + Math.sin(t * 8) * 0.2
    if (finRightRef.current) finRightRef.current.rotation.z = -0.5 - Math.sin(t * 8) * 0.2
    if (tailRef.current) tailRef.current.rotation.y = Math.sin(t * 12) * 0.2
  })

  return (
    <group ref={meshRef} position={position} scale={[myScale, myScale, myScale]}>
       {/* Body */}
       <mesh geometry={bodyGeo} material={material} castShadow receiveShadow />
       
       {/* Eyes */}
       <mesh position={[0.07, 0.1, -0.28]}>
          <sphereGeometry args={[0.025]} />
          <meshStandardMaterial color="black" roughness={0.1} />
       </mesh>
       <mesh position={[-0.07, 0.1, -0.28]}>
          <sphereGeometry args={[0.025]} />
          <meshStandardMaterial color="black" roughness={0.1} />
       </mesh>

       {/* Fins */}
       {/* Side Fins */}
       <mesh ref={finLeftRef} position={[0.12, 0, -0.1]} rotation={[0, 0, 0.5]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} transparent opacity={0.5} />
       </mesh>
       <mesh ref={finRightRef} position={[-0.12, 0, -0.1]} rotation={[0, 0, -0.5]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} transparent opacity={0.5} />
       </mesh>
       
       {/* Dorsal Fin */}
       <mesh position={[0, 0.2, 0.1]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.01, 0.18, 0.4]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.5} />
       </mesh>

       {/* Tail Fin */}
       <group position={[0, 0, 0.45]} ref={tailRef}>
          <mesh rotation={[0, Math.PI/2, 0]}>
             <planeGeometry args={[0.4, 0.4]} />
             <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} transparent opacity={0.5} />
          </mesh>
       </group>
    </group>
  )
}

export default function KoiSchool() {
  const count = 30
  const initialData = useMemo(() => {
      return Array.from({ length: count }).map(() => ({
          pos: [
             (Math.random() * 50) - 25,
             -1.5 - Math.random() * 2.0, 
             (Math.random() - 0.5) * 40 
          ],
          speed: 1.0 + Math.random() * 1.8,
          scale: 1.2 + Math.random() * 0.8 // Increased scale for "majestic" feel
      }))
  }, [])

  return (
    <group>
      {initialData.map((d, i) => (
         <KoiFish key={i} position={d.pos} speed={d.speed} scale={d.scale} />
      ))}
    </group>
  )
}

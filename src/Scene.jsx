import React, { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Sky, SoftShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, HueSaturation, BrightnessContrast, TiltShift2, Noise } from "@react-three/postprocessing";
import * as THREE from 'three'
import Ocean from "./components/Ocean";
import Sakura from "./components/Sakura";
import Lanterns from "./components/Lanterns";
import Stones from "./components/Stones";
import Seaweed from "./components/Seaweed";
import ScrollOverlay from "./components/ScrollOverlay";
import { resumeData } from "./data/resume";

function CausticsProjection() {
  const lightRef = useRef()
  // Generate a caustic-like texture
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, 512, 512)
    
    // Draw random white lines/webs
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    
    // Simple random curves to simulate light refraction
    for(let i=0; i<50; i++) {
        ctx.beginPath()
        ctx.moveTo(Math.random()*512, Math.random()*512)
        ctx.bezierCurveTo(
            Math.random()*512, Math.random()*512,
            Math.random()*512, Math.random()*512,
            Math.random()*512, Math.random()*512
        )
        ctx.stroke()
    }
    
    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    return tex
  }, [])

  useFrame((state) => {
      if (lightRef.current) {
          // Subtle rotation of the light to animate ripples? 
          // Or just rotate the texture if we could (can't easily rotate spotlight map)
          // We can oscillate position slightly
          lightRef.current.position.x = 5 + Math.sin(state.clock.elapsedTime) * 0.5
      }
  })

  return (
    <spotLight 
      ref={lightRef}
      position={[5, 10, 0]} 
      intensity={50} // Very bright to pierce
      color="#ffffff"
      distance={30}
      angle={0.6}
      penumbra={0.5}
      castShadow
      map={texture} // The Caustic Pattern
    />
  )
}

export default function Scene() {
  const [activeSection, setActiveSection] = useState(null);

  return (
    <>
    <Canvas
      camera={{ position: [0, 15, 20], fov: 45 }} 
      style={{ background: "#000" }}
    >
        <SoftShadows size={35} samples={16} focus={0.5} />
        
        <OrbitControls 
            makeDefault 
            minPolarAngle={0} 
            maxPolarAngle={Math.PI / 2}
        />

        {/* Lighting */}
        <ambientLight intensity={0.5} /> 
        <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
        <directionalLight position={[-10, 10, -5]} intensity={0.5} color="#ffd0d0" />
        
        <Sky sunPosition={[100, 20, 100]} turbidity={0.2} rayleigh={0.1} />
        <Environment preset="city" blur={1} /> 

        {/* UNDERWATER */}
        <group position={[0, -3, 0]}>
            <Stones />
            <Seaweed />
        </group>

        {/* WATER SURFACE */}
        <CausticsProjection />
        <Ocean />

        {/* SCENE ELEMENTS */}
        <Sakura /> 
        <Lanterns onOpenSection={setActiveSection} />
        
        {/* Post Processing */}
        <EffectComposer disableNormalPass>
            <Bloom luminanceThreshold={1} mipmapBlur intensity={1.2} radius={0.6} />
            <HueSaturation saturation={0.5} hue={0} />
            <BrightnessContrast brightness={0.02} contrast={0.2} />
            <Vignette eskil={false} offset={0.1} darkness={0.5} />
            <TiltShift2 blur={0.2} /> 
            <Noise opacity={0.02} />
        </EffectComposer>
        
        </Canvas>

        {/* UI OVERLAY */}
        <ScrollOverlay 
            section={activeSection} 
            data={resumeData} 
            onClose={() => setActiveSection(null)} 
        />
    </>
  );
}

// Custom component for towering Ghibli-style clouds
function GhibliCloud({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <Cloud seed={1} position={[0, 0, 0]} bounds={[10, 2, 4]} volume={10} color="#d0e0ff" fade={10} speed={0.1} opacity={0.6} />
      <Cloud seed={2} position={[2, 5, -1]} bounds={[6, 4, 3]} volume={8} color="#ffffff" fade={15} speed={0.1} opacity={0.8} />
      <Cloud seed={3} position={[-2, 8, 0]} bounds={[4, 3, 3]} volume={6} color="#ffffff" fade={12} speed={0.1} opacity={1.0} />
      <Cloud seed={4} position={[3, 9, -2]} bounds={[4, 5, 3]} volume={5} color="#ffffff" fade={12} speed={0.1} opacity={1.0} />
    </group>
  )
}

function CameraRig() {
  useFrame((state) => {
    // Gentle floating motion
    const t = state.clock.elapsedTime
    state.camera.position.y = 3 + Math.sin(t * 0.1) * 0.2
    state.camera.position.x = 2 + Math.cos(t * 0.1) * 0.2
    state.camera.lookAt(0, 2, 0)
  })
  return null
}

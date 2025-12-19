import React, { useRef, useMemo } from 'react'
import { extend, useThree, useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { Water } from 'three-stdlib'

extend({ Water })

export default function Ocean() {
  const ref = useRef()
  const gl = useThree((state) => state.gl)
  
  // Load the water normal map (standard Three.js example texture)
  const waterNormals = useLoader(
    THREE.TextureLoader,
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/water/Water_1_M_Normal.jpg'
  )

  // Memoize the water configuration
  const config = useMemo(
    () => ({
      textureWidth: 512,
      textureHeight: 512,
      waterNormals,
      sunDirection: new THREE.Vector3(),
      sunColor: 0xffffff,
      waterColor: 0x00a8a8, // Rich Teal/Turquoise
      distortionScale: 3.0,
      fog: false,
      format: gl.outputColorSpace === 'srgb' ? THREE.RGBAFormat : THREE.RGBFormat,
    }),
    [waterNormals, gl.outputColorSpace]
  )

  // Animate the water
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.material.uniforms.time.value += delta * 0.5
    }
  })

  return (
    <water
      ref={ref}
      args={[new THREE.PlaneGeometry(1000, 1000), config]}
      rotation-x={-Math.PI / 2}
      position={[0, -1, 0]} 
    />
  )
}

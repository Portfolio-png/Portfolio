import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Sky } from "@react-three/drei";
import Ocean from "./components/Ocean";
import Deck from "./components/Deck";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [2, 2, 12], fov: 50 }} // Low angle, looking down the path
      style={{ background: "#000" }}
    >
      {/* Development Controls - Movement */}
      <OrbitControls 
        makeDefault 
        target={[0, 1, 0]} // Orbit around the center of the "canal"
        maxPolarAngle={Math.PI / 2 - 0.05} // Don't go below water
      />

      {/* Lighting & Environment */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Sky sunPosition={[100, 20, 100]} turbidity={0.5} rayleigh={0.5} mieCoefficient={0.005} mieDirectionalG={0.8} inclination={0.49} azimuth={0.25} />
      
      {/* Atmosphere */}
      <fog attach="fog" args={['#88c0d0', 30, 120]} /> {/* Clean soft teal, starting further away */}

      {/* The Ocean */}
      <Ocean />

      {/* The Restaurant Deck */}
      <Deck />
    </Canvas>
  );
}

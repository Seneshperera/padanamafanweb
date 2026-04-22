import React, { Suspense, useRef, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Stars, Preload, Html } from '@react-three/drei';
import ColomboHub from './Sections/ColomboHub/ColomboHub';
import StreetEnvironment from './Sections/Entry/StreetEnvironment';

const AnimatedStars = memo(() => {
    const starsRef = useRef();
    useFrame((state) => {
        if (starsRef.current) {
            starsRef.current.rotation.y = state.clock.getElapsedTime() * 0.005;
        }
    });
    return (
        <group ref={starsRef}>
            <Stars radius={150} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
        </group>
    );
});

const Experience = ({ currentScene, onEnterDoor }) => {
  const isHub = currentScene === 'hub';

  return (
    <div className="w-full h-full relative bg-black">
      <Canvas 
        dpr={1} 
        shadows={false} // NEVER USE SHADOWS ON THIS SETUP FOR STABILITY
        gl={{ 
            antialias: true, 
            powerPreference: "high-performance",
            alpha: false,
            stencil: false,
            depth: true 
        }}
      >
        <PerspectiveCamera 
            makeDefault 
            position={isHub ? [40, 35, 40] : [0, 2, 10]} 
            fov={isHub ? 35 : 45} 
        />
        
        {isHub && (
           <OrbitControls 
             enablePan={false} 
             maxPolarAngle={Math.PI / 2.2} 
             minDistance={15} 
             maxDistance={150}
             target={[0, 0, 0]}
             makeDefault
           />
        )}

        <color attach="background" args={['#000']} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 20, 10]} intensity={1.5} color="#ffffff" />
        
        <Suspense fallback={<Html center><div className="text-primary font-black text-xs animate-glitch uppercase tracking-widest bg-black/80 px-4 py-2 border border-primary whitespace-nowrap">Synchronizing_Matrix...</div></Html>}>
            {isHub ? (
                <ColomboHub onEnterDoor={onEnterDoor} />
            ) : (
                <StreetEnvironment />
            )}
            <Environment preset="city" />
        </Suspense>

        <AnimatedStars />
        <fog attach="fog" args={["#000", 60, 250]} />

        <Preload all />
      </Canvas>
    </div>
  );
};

export default Experience;

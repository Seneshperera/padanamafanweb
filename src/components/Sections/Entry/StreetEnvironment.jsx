import React, { useRef } from 'react';
import { Text } from '@react-three/drei';

const StreetEnvironment = () => {
  return (
    <group>
      {/* Background Pillars */}
      {[...Array(6)].map((_, i) => (
        <mesh 
          key={i} 
          position={[Math.cos(i) * 10, 5, Math.sin(i) * 10]}
        >
          <boxGeometry args={[2, 12, 2]} />
          <meshStandardMaterial color="#050505" />
        </mesh>
      ))}

      <Text
        position={[0, 6, -8]}
        fontSize={2}
        color="#ff2a00"
        opacity={0.1}
        transparent
      >
        COLOMBO_SYSTEM
      </Text>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#000" />
      </mesh>

      <gridHelper args={[100, 40, "#111", "#050505"]} position={[0, -0.49, 0]} />
      <pointLight position={[0, 10, 0]} intensity={150} color="#ff2a00" />
    </group>
  );
};

export default StreetEnvironment;

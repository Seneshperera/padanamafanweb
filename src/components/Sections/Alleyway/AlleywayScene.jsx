import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const Door = ({ position, name, color, onClick, index }) => {
  const [hovered, setHovered] = useState(false);
  const group = useRef();

  return (
    <group position={position} ref={group}>
      {/* Heavy Industrial Steel Door Frame */}
      <mesh 
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[3.2, 5.2, 0.6]} />
        <meshStandardMaterial 
          color="#050505" 
          roughness={0.1} 
          metalness={1}
        />
      </mesh>

      {/* Main Door Panel */}
      <mesh position={[0, 0, 0.2]}>
        <boxGeometry args={[2.8, 4.8, 0.2]} />
        <meshStandardMaterial 
          color="#0a0a0a" 
          roughness={0.4} 
          metalness={0.8}
        />
      </mesh>

      {/* Door Handle */}
      <mesh position={[1.1, 0, 0.4]}>
        <boxGeometry args={[0.1, 0.6, 0.1]} />
        <meshStandardMaterial color="#333" metalness={1} roughness={0} />
      </mesh>

      {/* Neon Indicator */}
      <mesh position={[0, 0, 0.31]} onClick={onClick}>
          <planeGeometry args={[2.5, 4.5]} />
          <meshStandardMaterial 
            color="#000" 
            emissive={hovered ? color : "#050505"}
            emissiveIntensity={hovered ? 12 : 1}
            roughness={0.01}
            metalness={1}
          />
      </mesh>

      {/* Door Label */}
      <Text
        position={[0, 3.2, 0.5]}
        fontSize={0.5}
        color={color}
        maxWidth={3}
        textAlign="center"
      >
        {name.toUpperCase()}
      </Text>

      {/* Door Spotlight */}
      <spotLight 
        position={[0, 5, 2]} 
        angle={0.6}
        penumbra={0.5}
        intensity={hovered ? 100 : 10} 
        color={color} 
      />
    </group>
  );
};

const Banner = ({ position, url }) => (
  <group position={position}>
    <mesh>
      <planeGeometry args={[4, 8]} />
      <meshStandardMaterial color="#111" transparent opacity={0.5} />
    </mesh>
    {/* Frame */}
    <mesh position={[0, 0, -0.05]}>
      <boxGeometry args={[4.2, 8.2, 0.1]} />
      <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.2} />
    </mesh>
  </group>
);

const AlleywayScene = ({ members, onEnterDoor }) => {
  return (
    <group>
      {/* Visual Banners (Flags) - Temporarily disabled textures to fix load hang */}
      {[...Array(8)].map((_, i) => (
          <Banner 
            key={i} 
            position={[i % 2 === 0 ? -5.8 : 5.8, 4, -5 - i * 15]} 
          />
      ))}

      {/* Artist Rooms */}
      {members.map((member, i) => (
        <Door 
          key={member.id}
          index={i}
          position={[i % 2 === 0 ? -4.5 : 4.5, -0.5, -10 - i * 20]}
          name={member.name}
          color={member.aura}
          onClick={() => onEnterDoor(member)}
        />
      ))}
    </group>
  );
};

export default AlleywayScene;

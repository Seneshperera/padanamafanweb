import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Image, Float } from '@react-three/drei';
import * as THREE from 'three';

const SongCard = ({ position, title, artist, index, onPlay }) => {
  const [hovered, setHovered] = useState(false);
  const mesh = useRef();

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5 + index) * 0.1;
      mesh.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 0.8 + index) * 0.2;
    }
  });

  return (
    <group position={position} ref={mesh}>
      <mesh 
        onPointerOver={() => setHovered(true)} 
        onPointerOut={() => setHovered(false)}
        onClick={onPlay}
      >
        <planeGeometry args={[3, 4]} />
        <meshStandardMaterial 
          color={hovered ? "#220000" : "#111111"} 
          roughness={0.1} 
          metalness={0.8}
          emissive="#ff0000"
          emissiveIntensity={hovered ? 0.5 : 0}
        />
      </mesh>
      
      {/* Visual Glitch Frame */}
      {hovered && (
          <mesh position={[0, 0, -0.01]}>
              <planeGeometry args={[3.2, 4.2]} />
              <meshBasicMaterial color="#ff0000" transparent opacity={0.5} />
          </mesh>
      )}

      <Text
        position={[0, 1.2, 0.1]}
        fontSize={0.25}
        color="white"
        maxWidth={2.5}
        textAlign="center"
      >
        {title.toUpperCase()}
      </Text>
      
      <Text
        position={[0, 0.8, 0.1]}
        fontSize={0.15}
        color="#ff0000"
        maxWidth={2.5}
        textAlign="center"
      >
        {artist}
      </Text>

      {/* Play Icon Placeholder */}
      <mesh position={[0, -1, 0.1]}>
          <circleGeometry args={[0.3, 32]} />
          <meshBasicMaterial color={hovered ? "white" : "#ff0000"} />
      </mesh>
    </group>
  );
};

const SongList3D = ({ songs, onPlaySong }) => {
  return (
    <group position={[0, 0, -5]}>
      {songs.map((song, i) => (
        <SongCard 
          key={song.id} 
          position={[(i - (songs.length - 1) / 2) * 5, 0, 0]} 
          title={song.title}
          artist={song.artist}
          index={i}
          onPlay={() => onPlaySong(song)}
        />
      ))}
    </group>
  );
};

export default SongList3D;

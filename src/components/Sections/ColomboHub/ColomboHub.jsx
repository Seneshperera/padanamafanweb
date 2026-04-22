import React, { useState, useRef } from 'react';
import { Text, Html, useTexture, Sparkles, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { members } from '../../../data/content';

const CarouselItem = ({ url, angle, radius }) => {
    const tex = useTexture(url);
    return (
        <group position={[Math.cos(angle) * radius, 30, Math.sin(angle) * radius]} rotation={[0, -angle + Math.PI / 2, 0]}>
            {/* THE BLURRED VERSION */}
            <mesh scale={[80, 45, 1]} position={[0, 0, -5]}>
                <planeGeometry />
                <meshBasicMaterial map={tex} transparent opacity={0.1} color="#000" />
            </mesh>
            {/* THE CLEAR VERSION WITH BLACK OVERLAY */}
            <mesh scale={[60, 34, 1]}>
                <planeGeometry />
                <meshBasicMaterial map={tex} transparent opacity={0.4} />
            </mesh>
            {/* VIGNETTE/SCANLINE OVERLAY */}
            <mesh scale={[60.1, 34.1, 1]} position={[0, 0, 0.1]}>
                <planeGeometry />
                <meshBasicMaterial color="#000" transparent opacity={0.3} wireframe />
            </mesh>
        </group>
    );
};

const BackgroundCarousel = () => {
    const groupRef = useRef();
    const slides = [
        '/images/carousel/slide1.jpg',
        '/images/carousel/slide2.jpg',
        '/images/carousel/slide3.jpg',
        '/images/carousel/slide4.jpg'
    ];

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
        }
    });

    return (
        <group ref={groupRef}>
            {slides.map((url, i) => (
                <CarouselItem 
                    key={i} 
                    url={url} 
                    angle={(i / slides.length) * Math.PI * 2} 
                    radius={100} 
                />
            ))}
        </group>
    );
};

const ScanningLines = () => {
    const lineRef = useRef();
    useFrame((state) => {
        if (lineRef.current) {
            lineRef.current.position.z = (Math.sin(state.clock.getElapsedTime() * 0.5) * 60);
        }
    });
    return (
        <mesh ref={lineRef} position={[0, -0.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[140, 0.5]} />
            <meshBasicMaterial color="#ff2a00" transparent opacity={0.4} />
        </mesh>
    );
};

const TukTuk = ({ position, rotation = [0, 0, 0] }) => {
    return (
        <group position={position} rotation={rotation} scale={0.5}>
            {/* Body */}
            <mesh position={[0, 2, 0]}>
                <boxGeometry args={[4, 3, 6]} />
                <meshStandardMaterial color="#ffcc00" metalness={0.6} roughness={0.2} />
            </mesh>
            {/* Roof */}
            <mesh position={[0, 4, 0]}>
                <boxGeometry args={[4.2, 0.5, 6.2]} />
                <meshStandardMaterial color="#111" />
            </mesh>
            {/* Wheels */}
            <mesh position={[2, 0.5, 2]} rotation={[Math.PI/2, 0, 0]}>
                <cylinderGeometry args={[0.8, 0.8, 0.5]} />
                <meshStandardMaterial color="#000" />
            </mesh>
            <mesh position={[-2, 0.5, 2]} rotation={[Math.PI/2, 0, 0]}>
                <cylinderGeometry args={[0.8, 0.8, 0.5]} />
                <meshStandardMaterial color="#000" />
            </mesh>
            <mesh position={[0, 0.5, -2]} rotation={[Math.PI/2, 0, 0]}>
                <cylinderGeometry args={[0.8, 0.8, 0.5]} />
                <meshStandardMaterial color="#000" />
            </mesh>
            {/* Headlight */}
            <mesh position={[0, 2, -3]}>
                <sphereGeometry args={[0.5]} />
                <meshBasicMaterial color="#fff" />
            </mesh>
        </group>
    );
};

const PalmTree = ({ position }) => {
    return (
        <group position={position}>
            {/* Trunk */}
            <mesh position={[0, 8, 0]}>
                <cylinderGeometry args={[0.4, 0.8, 16, 8]} />
                <meshStandardMaterial color="#4a2c1d" />
            </mesh>
            {/* Leaves */}
            {[...Array(6)].map((_, i) => (
                <mesh key={i} position={[0, 16, 0]} rotation={[0.5, i * 1, 0]}>
                    <coneGeometry args={[4, 1, 4]} />
                    <meshStandardMaterial color="darkgreen" />
                </mesh>
            ))}
        </group>
    );
};

const RealisticBuilding = ({ position, height, color }) => {
    return (
        <mesh position={position}>
            <boxGeometry args={[4, height, 4]} />
            <meshStandardMaterial color="#050505" emissive={color} emissiveIntensity={0.1} />
            {/* Windows detail */}
            {[...Array(Math.floor(height/4))].map((_, i) => (
                <mesh key={i} position={[0, -height/2 + i*4 + 2, 2.1]}>
                    <planeGeometry args={[3, 1]} />
                    <meshBasicMaterial color={color} transparent opacity={0.2} />
                </mesh>
            ))}
        </mesh>
    );
};

const ColomboLandmarks = () => {
    return (
        <group>
            {/* REALISTIC URBAN ASSETS FROM PROFESSIONAL CDNS */}
            
            {/* REALISTIC URBAN ASSETS (RELIABLE GEOMETRY) */}
            
            {/* Procedural Tuk Tuks around the hub */}
            <TukTuk position={[-15, 0, 15]} rotation={[0, Math.PI / 3, 0]} />
            <TukTuk position={[18, 0, 10]} rotation={[0, -Math.PI / 4, 0]} />
            <TukTuk position={[0, 0, -35]} rotation={[0, Math.PI, 0]} />

            {/* Procedural Palm Trees (Galle Face vibe) */}
            <PalmTree position={[-55, 0, -30]} />
            <PalmTree position={[-60, 0, -10]} />
            <PalmTree position={[-58, 0, 20]} />
            <PalmTree position={[-52, 0, 45]} />

            {/* Skyscrapers */}
            <RealisticBuilding position={[-30, 15, -45]} height={30} color="#00ffff" />
            <RealisticBuilding position={[-15, 20, -50]} height={40} color="#ff2a00" />
            <RealisticBuilding position={[35, 12, -30]} height={24} color="#00ff00" />

            {/* LOTUS TOWER - ENHANCED ARCHITECTURE */}
            <group position={[15, 0, -25]}>
                {/* Stem with segments */}
                {[...Array(6)].map((_, i) => (
                    <mesh key={i} position={[0, i * 5 + 2.5, 0]}>
                        <cylinderGeometry args={[1 - i*0.05, 1.2 - i*0.05, 5, 8]} />
                        <meshStandardMaterial color="#0a0a0a" metalness={1} roughness={0.1} />
                    </mesh>
                ))}
                
                {/* Mid-level observation deck */}
                <mesh position={[0, 20, 0]}>
                    <cylinderGeometry args={[2.5, 1, 1, 8]} />
                    <meshStandardMaterial color="#111" />
                </mesh>

                {/* The Lotus Bud - Improved Geometry */}
                <group position={[0, 30, 0]}>
                    <mesh>
                        <octahedronGeometry args={[5, 2]} />
                        <meshStandardMaterial 
                            color="#ff00ff" 
                            emissive="#ff00ff" 
                            emissiveIntensity={8}
                            wireframe
                        />
                    </mesh>
                    <mesh scale={0.9}>
                        <octahedronGeometry args={[5, 1]} />
                        <meshStandardMaterial 
                            color="#ff00ff" 
                            emissive="#ff00ff" 
                            emissiveIntensity={2} 
                            transparent
                            opacity={0.8}
                        />
                    </mesh>
                </group>

                <pointLight position={[0, 32, 0]} intensity={800} color="#ff00ff" distance={60} />
            </group>

            {/* PORT AREA (Detailed Containers) */}
            <group position={[-50, 0, -10]}>
                {[...Array(15)].map((_, i) => (
                    <mesh key={i} position={[Math.floor(i/3) * 6, 1.5, (i%3) * 4]}>
                        <boxGeometry args={[5, 3, 3]} />
                        <meshStandardMaterial 
                            color={i % 3 === 0 ? "#8b0000" : i % 3 === 1 ? "#00008b" : "darkgreen"} 
                            roughness={0.5} 
                        />
                    </mesh>
                ))}
            </group>
        </group>
    );
};

const CollectiveLandmark = ({ onClick }) => {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef();

  useFrame((state) => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    if (meshRef.current) {
        meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  const collective = members.find(m => m.id === 'rasthiyadu-padanama');

  return (
    <group position={[0, -0.6, 0]}>
      {/* Massive Base Glow */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0.1, 0]}>
          <ringGeometry args={[8, 12, 64]} />
          <meshBasicMaterial color="#ff2a00" transparent opacity={hovered ? 0.8 : 0.3} side={2} />
      </mesh>

      {/* Central Monolith */}
      <mesh 
        ref={meshRef}
        position={[0, 10, 0]} 
        onClick={(e) => { e.stopPropagation(); onClick(collective); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[4, 6, 20, 4]} />
        <meshStandardMaterial 
          color="#0a0a0a" 
          emissive="#ff2a00"
          emissiveIntensity={hovered ? 12 : 1}
          metalness={1}
          roughness={0}
        />
      </mesh>

      {/* Collective ID */}
      <Text
        position={[0, 22, 0]}
        fontSize={4}
        color="white"
        anchorY="bottom"
        fontStyle="italic"
        fontWeight="black"
        outlineWidth={0.2}
        outlineColor="#ff2a00"
      >
        RASTHIYADU_PADANAMA
      </Text>

      {hovered && (
        <Html position={[0, 10, 0]} center distanceFactor={15}>
          <div className="bg-primary/20 border-2 border-primary p-1 shadow-[0_0_100px_rgba(255,42,0,0.8)] animate-glitch min-w-[360px]">
             <div className="bg-black p-8">
                 <div className="flex justify-between items-center mb-6 pb-2 border-b border-primary/20">
                    <span className="text-mission text-primary font-black">CORE_SECTOR_PROTOCOL</span>
                    <span className="text-[10px] text-white/50 font-mono">CODE: RP_CMD</span>
                 </div>
                 <h3 className="text-white font-black text-4xl italic tracking-tighter uppercase mb-8 leading-none">
                     COLLECTIVE_ARCHIVE
                 </h3>
                 <button className="btn-system w-full py-5 text-sm font-black tracking-widest transition-colors">
                    ACCESS_HISTORY [ENTER]
                 </button>
             </div>
          </div>
        </Html>
      )}
    </group>
  );
};

const StreetLandmark = ({ position, member, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef();

  useFrame((state) => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    if (meshRef.current) {
        meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.4 + position[0]) * 0.08;
    }
  });

  if (member.id === 'rasthiyadu-padanama') return null;

  return (
    <group position={position}>
      {/* Beacon Base - Neon Circle */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI/2, 0, 0]}>
          <ringGeometry args={[3.5, 4.2, 32]} />
          <meshBasicMaterial color={member.aura} transparent opacity={hovered ? 1 : 0.4} />
      </mesh>

      {/* Main Sector Tower */}
      <mesh 
        ref={meshRef}
        position={[0, 6, 0]} 
        onClick={(e) => { e.stopPropagation(); onClick(member); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[4, 12, 4]} />
        <meshStandardMaterial 
          color="#010101" 
          emissive={member.aura}
          emissiveIntensity={hovered ? 15 : 1}
          roughness={0}
        />
      </mesh>

      {/* Vertical ID Text */}
      <Text
        position={[0, 13, 0]}
        fontSize={2}
        color="white"
        anchorY="bottom"
        fontStyle="italic"
        outlineWidth={0.15}
        outlineColor={member.aura}
      >
        {member.name.toUpperCase()}
      </Text>

      {hovered && (
        <Html position={[0, 6, 0]} center distanceFactor={15}>
          <div className="bg-black border-2 border-primary p-1 md:p-1 shadow-[0_0_80px_rgba(255,0,0,0.6)] animate-glitch min-w-[320px]">
             <div className="bg-black p-8">
                 <div className="flex justify-between items-center mb-6 pb-2 border-b border-primary/20">
                    <span className="text-mission text-primary">SECTOR_FOUND</span>
                    <span className="text-[10px] text-white/50 font-mono">CODE: {member.songId ? member.songId.substring(0,4) : 'RAST'}</span>
                 </div>
                 <h3 className="text-white font-black text-4xl italic tracking-tighter uppercase mb-8 leading-none">
                     {member.theme}
                 </h3>
                 <button className="btn-system w-full py-5 text-sm">
                    INFILTRATE_SYSTEM [CLICK]
                 </button>
             </div>
          </div>
        </Html>
      )}
    </group>
  );
};

const ColomboHub = ({ onEnterDoor }) => {
  // Use a relative path and disable transprency to ensure visibility
  const mapTexture = useTexture('/images/colombo_map.png');

  return (
    <group>
      <Sparkles count={60} scale={120} size={5} speed={0.5} opacity={0.3} color="#ffffff" />
      
      {/* 
          CENTRAL PLATFORM - FORCED VISIBILITY 
          Moved map texture up slightly to avoid z-fighting with the grid.
          Removed transparency to ensure it renders on all GPUs.
      */}
      <group position={[0, -0.8, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
            <planeGeometry args={[140, 140]} />
            <meshBasicMaterial 
              map={mapTexture} 
              transparent={false} 
              color="#ffffff"
              side={2}
            />
          </mesh>
          <mesh position={[0, -0.5, 0]}>
              <boxGeometry args={[141, 1, 141]} />
              <meshStandardMaterial color="#050505" />
          </mesh>
          <gridHelper args={[140, 40, "#ff2a00", "#111"]} position={[0, 0.1, 0]} />
      </group>

      <ScanningLines />
      <BackgroundCarousel />
      <ColomboLandmarks />
      <CollectiveLandmark onClick={onEnterDoor} />

      <pointLight position={[0, 40, 0]} intensity={1500} color="#ff3300" distance={200} />
      <pointLight position={[-60, 20, -60]} intensity={800} color="#00ffff" distance={200} />
      <pointLight position={[60, 20, 60]} intensity={800} color="#ff00ff" distance={200} />

      {members.map((member, i) => {
        const coords = [[0, 0, 0], [-45, 0, -35], [45, 0, -50], [-40, 0, 45], [50, 0, 35]];
        return (
          <StreetLandmark 
            key={member.id}
            position={coords[i]}
            member={member}
            onClick={onEnterDoor}
          />
        );
      })}
    </group>
  );
};

export default ColomboHub;

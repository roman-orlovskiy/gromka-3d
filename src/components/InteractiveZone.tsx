import React, { useState } from 'react';
import { Box, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface InteractiveZoneProps {
  position: [number, number, number];
  color: string;
  name: string;
  activity: string;
}

const InteractiveZone: React.FC<InteractiveZoneProps> = ({ 
  position, 
  color, 
  name, 
  activity 
}) => {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const meshRef = React.useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Пульсация при наведении
      if (hovered) {
        meshRef.current.scale.setScalar(1.1 + Math.sin(state.clock.elapsedTime * 5) * 0.05);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  return (
    <group position={position}>
      <Box
        ref={meshRef}
        args={[2, 0.1, 2]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
      >
        <meshStandardMaterial 
          color={hovered ? '#ffffff' : color} 
          emissive={clicked ? color : '#000000'}
          emissiveIntensity={clicked ? 0.3 : 0}
        />
      </Box>
      
      <Text
        position={[0, 0.5, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {name}
      </Text>
      
      {clicked && (
        <Text
          position={[0, 0.2, 0]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.01}
          outlineColor="#000000"
        >
          {activity}
        </Text>
      )}
    </group>
  );
};

export default InteractiveZone; 
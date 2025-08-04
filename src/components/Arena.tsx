import React from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Sphere, Cylinder, Text } from '@react-three/drei';
import * as THREE from 'three';

const Arena: React.FC = () => {
  const sphereRef = React.useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group>
      {/* Земля/пол арены - советский светлый двор */}
      <Box
        args={[30, 0.5, 30]}
        position={[0, -0.25, 0]}
      >
        <meshStandardMaterial color="#f5f5dc" />
      </Box>

      {/* Центральная площадка */}
      <Box
        args={[12, 0.1, 12]}
        position={[0, 0.05, 0]}
      >
        <meshStandardMaterial color="#e6e6fa" />
      </Box>

      {/* Декоративная сфера в центре */}
      <Sphere
        ref={sphereRef}
        args={[1.5, 16, 16]}
        position={[0, 1.5, 0]}
      >
        <meshStandardMaterial color="#ff6b6b" />
      </Sphere>

      {/* Столбы по углам */}
      <Cylinder
        args={[0.4, 0.4, 4, 8]}
        position={[-8, 2, -8]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>

      <Cylinder
        args={[0.4, 0.4, 4, 8]}
        position={[8, 2, -8]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>

      <Cylinder
        args={[0.4, 0.4, 4, 8]}
        position={[-8, 2, 8]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>

      <Cylinder
        args={[0.4, 0.4, 4, 8]}
        position={[8, 2, 8]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>

      {/* Название арены */}
      <Text
        position={[0, 3, 0]}
        fontSize={1.5}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        Громка Двор
      </Text>

      {/* Зоны активности с подписями */}
      <Box
        args={[3, 0.1, 3]}
        position={[-6, 0.1, 0]}
      >
        <meshStandardMaterial color="#ffd700" />
      </Box>

      <Text
        position={[-6, 0.8, 0]}
        fontSize={0.4}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        Игры
      </Text>

      <Box
        args={[3, 0.1, 3]}
        position={[6, 0.1, 0]}
      >
        <meshStandardMaterial color="#ff69b4" />
      </Box>

      <Text
        position={[6, 0.8, 0]}
        fontSize={0.4}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        Чат
      </Text>

      <Box
        args={[3, 0.1, 3]}
        position={[0, 0.1, -6]}
      >
        <meshStandardMaterial color="#00ced1" />
      </Box>

      <Text
        position={[0, 0.8, -6]}
        fontSize={0.4}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        Музыка
      </Text>

      <Box
        args={[3, 0.1, 3]}
        position={[0, 0.1, 6]}
      >
        <meshStandardMaterial color="#32cd32" />
      </Box>

      <Text
        position={[0, 0.8, 6]}
        fontSize={0.4}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        Творчество
      </Text>

      {/* Дополнительные элементы двора */}
      {/* Скамейки */}
      <Box
        args={[2, 0.3, 0.5]}
        position={[-10, 0.4, -5]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Box>

      <Box
        args={[2, 0.3, 0.5]}
        position={[10, 0.4, -5]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Box>

      {/* Деревья */}
      <Cylinder
        args={[0.2, 0.2, 2, 8]}
        position={[-12, 1, -10]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>

      <Sphere
        args={[1.5, 8, 8]}
        position={[-12, 3, -10]}
      >
        <meshStandardMaterial color="#228b22" />
      </Sphere>

      <Cylinder
        args={[0.2, 0.2, 2, 8]}
        position={[12, 1, -10]}
      >
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>

      <Sphere
        args={[1.5, 8, 8]}
        position={[12, 3, -10]}
      >
        <meshStandardMaterial color="#228b22" />
      </Sphere>
    </group>
  );
};

export default Arena; 
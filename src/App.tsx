import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky } from '@react-three/drei';
import Arena from './components/Arena';
import './App.css';

function App() {
  return (
    <div className="App">
      <Canvas
        camera={{ position: [10, 10, 10], fov: 75 }}
        style={{ width: '100vw', height: '100vh' }}
      >
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Arena />
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
      </Canvas>
    </div>
  );
}

export default App;

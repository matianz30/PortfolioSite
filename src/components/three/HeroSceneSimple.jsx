import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const HeroSceneSimple = ({ progress }) => {
  const pointsRef = useRef();
  const particleCount = 1000; // Reduced from 10000 for testing

  useEffect(() => {
    console.log('HeroSceneSimple mounted');
  }, []);

  // Generate particle positions
  const particles = useMemo(() => {
    console.log('Creating particles...');
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color('#8b5cf6'), // purple
      new THREE.Color('#ec4899'), // pink
      new THREE.Color('#06b6d4'), // cyan
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Distribute particles in a sphere
      const radius = Math.random() * 8 + 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Random color from palette
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    console.log('Particles created');
    return { positions, colors };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particles.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(particles.colors, 3));
    console.log('Geometry created');
    return geo;
  }, [particles]);

  useFrame((state) => {
    if (pointsRef.current) {
      // Simple rotation
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

export default HeroSceneSimple;

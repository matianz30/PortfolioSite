import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const HeroScene = ({ progress }) => {
  const pointsRef = useRef();
  const { pointer } = useThree();
  const particleCount = 3000;

  // Generate particle positions
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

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

      // Random scale
      scales[i] = Math.random() * 0.5 + 0.5;
    }

    return { positions, colors, scales };
  }, []);

  // Store original positions for mouse interaction
  const originalPositions = useMemo(() => {
    return new Float32Array(particles.positions);
  }, [particles.positions]);

  useFrame((state) => {
    if (!pointsRef.current || !pointsRef.current.geometry) return;

    const positionAttribute = pointsRef.current.geometry.attributes.position;
    if (!positionAttribute) return;

    const positions = positionAttribute.array;
    const time = state.clock.elapsedTime;

    // Mouse position in 3D space
    const mouseX = pointer.x * 10;
    const mouseY = pointer.y * 10;
    const mouseZ = 0;

    // Update particles at 30fps instead of 60fps to reduce lag
    if (state.clock.elapsedTime % 2 < 0.032) {
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Get original position
        const origX = originalPositions[i3];
        const origY = originalPositions[i3 + 1];
        const origZ = originalPositions[i3 + 2];

        // Calculate distance from mouse
        const dx = positions[i3] - mouseX;
        const dy = positions[i3 + 1] - mouseY;
        const dz = positions[i3 + 2] - mouseZ;
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

        // Repulsion force (inverse square law) - reduced intensity
        const repulsionRadius = 3;
        if (distance < repulsionRadius && distance > 0) {
          const force = (1 - distance / repulsionRadius) * 0.1;
          positions[i3] += (dx / distance) * force;
          positions[i3 + 1] += (dy / distance) * force;
          positions[i3 + 2] += (dz / distance) * force;
        }

        // Breathing animation - slower
        const breathe = Math.sin(time * 0.3 + i * 0.01) * 0.05;
        positions[i3] += breathe * 0.05;

        // Return to original position (spring force) - smoother
        positions[i3] += (origX - positions[i3]) * 0.03;
        positions[i3 + 1] += (origY - positions[i3 + 1]) * 0.03;
        positions[i3 + 2] += (origZ - positions[i3 + 2]) * 0.03;
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Very slow rotation
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = Math.sin(time * 0.08) * 0.1;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particles.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(particles.colors, 3));
    return geo;
  }, [particles]);

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export default HeroScene;

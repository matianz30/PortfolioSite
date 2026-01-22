import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '../../context/SceneContext';

const HeroToDNATransition = () => {
  const pointsRef = useRef();
  const { currentSection, scrollProgress } = useScene();
  const particleCount = 3000;

  // Generate both hero positions and DNA helix positions
  const { heroPositions, dnaPositions, colors } = useMemo(() => {
    const hero = new Float32Array(particleCount * 3);
    const dna = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#ec4899'),
      new THREE.Color('#06b6d4'),
    ];

    // DNA helix parameters
    const helixRadius = 1.5;
    const helixHeight = 8;
    const helixTurns = 4;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Hero positions - scattered sphere
      const radius = Math.random() * 8 + 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      hero[i3] = radius * Math.sin(phi) * Math.cos(theta);
      hero[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      hero[i3 + 2] = radius * Math.cos(phi);

      // DNA positions - double helix
      const t = (i / particleCount) * helixTurns * Math.PI * 2;
      const y = (i / particleCount) * helixHeight - helixHeight / 2;

      // Alternate between two strands
      const strand = i % 2;
      const angle = t + (strand * Math.PI);

      dna[i3] = Math.cos(angle) * helixRadius + 3;
      dna[i3 + 1] = y;
      dna[i3 + 2] = Math.sin(angle) * helixRadius;

      // Colors
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      cols[i3] = color.r;
      cols[i3 + 1] = color.g;
      cols[i3 + 2] = color.b;
    }

    return { heroPositions: hero, dnaPositions: dna, colors: cols };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(particleCount * 3), 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [colors]);

  useFrame((state) => {
    if (!pointsRef.current || !pointsRef.current.geometry) return;

    const positions = pointsRef.current.geometry.attributes.position.array;

    // Calculate transition progress
    let transitionProgress = 0;

    if (currentSection === 'hero') {
      transitionProgress = 0;
    } else if (currentSection === 'about') {
      transitionProgress = 1;
    } else {
      // Fade out for other sections
      transitionProgress = 1;
      pointsRef.current.visible = false;
      return;
    }

    pointsRef.current.visible = true;

    // Morph between hero and DNA positions
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Lerp between hero and DNA positions
      positions[i3] = THREE.MathUtils.lerp(heroPositions[i3], dnaPositions[i3], transitionProgress);
      positions[i3 + 1] = THREE.MathUtils.lerp(heroPositions[i3 + 1], dnaPositions[i3 + 1], transitionProgress);
      positions[i3 + 2] = THREE.MathUtils.lerp(heroPositions[i3 + 2], dnaPositions[i3 + 2], transitionProgress);
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Rotation
    if (currentSection === 'about') {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    } else {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.04}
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

export default HeroToDNATransition;

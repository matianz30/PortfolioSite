import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ContactScene = ({ progress }) => {
  const portalRef = useRef();
  const particlesRef = useRef();

  // Generate spiral particles
  const particles = useMemo(() => {
    const count = 1000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    const colorPalette = [
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#ec4899'),
      new THREE.Color('#06b6d4')
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = (i / count) * Math.PI * 10;
      const radius = (i / count) * 5;

      positions[i3] = Math.cos(t) * radius;
      positions[i3 + 1] = (i / count) * 4 - 2;
      positions[i3 + 2] = Math.sin(t) * radius;

      const color = colorPalette[i % colorPalette.length];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      scales[i] = Math.random() * 0.5 + 0.5;
    }

    return { positions, colors, scales, count };
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (portalRef.current) {
      portalRef.current.rotation.z = time * 0.5;
    }

    if (particlesRef.current && particlesRef.current.geometry) {
      particlesRef.current.rotation.y = time * 0.3;
      const positionAttribute = particlesRef.current.geometry.attributes.position;
      if (!positionAttribute) return;
      const positions = positionAttribute.array;

      for (let i = 0; i < particles.count; i++) {
        const i3 = i * 3;
        const t = (i / particles.count) * Math.PI * 10 + time;
        const radius = (i / particles.count) * 5;

        positions[i3] = Math.cos(t) * radius;
        positions[i3 + 2] = Math.sin(t) * radius;
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particles.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(particles.colors, 3));
    return geo;
  }, [particles]);

  return (
    <group>
      {/* Spiral particles */}
      <points ref={particlesRef} geometry={geometry}>
        <pointsMaterial
          size={0.1}
          vertexColors
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Portal rings */}
      <group ref={portalRef}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1 + i * 0.5, 0.05, 16, 50]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? '#8b5cf6' : '#ec4899'}
              transparent
              opacity={0.6 - i * 0.1}
            />
          </mesh>
        ))}
      </group>

      {/* Center glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Point lights */}
      <pointLight position={[0, 0, 0]} intensity={2} color="#8b5cf6" distance={6} />
    </group>
  );
};

export default ContactScene;

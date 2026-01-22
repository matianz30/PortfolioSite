import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const AboutScene = ({ progress }) => {
  const groupRef = useRef();
  const helixParams = {
    radius: 1.5,
    height: 8,
    turns: 4,
    pointsPerTurn: 20
  };

  // Generate DNA helix structure
  const helixData = useMemo(() => {
    const strand1Points = [];
    const strand2Points = [];
    const connections = [];
    const codeChars = ['0', '1']; // Only binary for DNA effect

    const totalPoints = helixParams.turns * helixParams.pointsPerTurn;

    for (let i = 0; i < totalPoints; i++) {
      const t = (i / totalPoints) * helixParams.turns * Math.PI * 2;
      const y = (i / totalPoints) * helixParams.height - helixParams.height / 2;

      // Strand 1
      const x1 = Math.cos(t) * helixParams.radius;
      const z1 = Math.sin(t) * helixParams.radius;
      strand1Points.push({
        position: [x1, y, z1],
        char: codeChars[Math.floor(Math.random() * codeChars.length)]
      });

      // Strand 2 (opposite side)
      const x2 = Math.cos(t + Math.PI) * helixParams.radius;
      const z2 = Math.sin(t + Math.PI) * helixParams.radius;
      strand2Points.push({
        position: [x2, y, z2],
        char: codeChars[Math.floor(Math.random() * codeChars.length)]
      });

      // Connection every few points
      if (i % 3 === 0) {
        connections.push({
          start: [x1, y, z1],
          end: [x2, y, z2]
        });
      }
    }

    return { strand1Points, strand2Points, connections };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[3, 0, 0]}>
      {/* Strand 1 */}
      {helixData.strand1Points.map((point, i) => (
        <Text
          key={`s1-${i}`}
          position={point.position}
          fontSize={0.15}
          color="#06b6d4"
          anchorX="center"
          anchorY="middle"
        >
          {point.char}
        </Text>
      ))}

      {/* Strand 2 */}
      {helixData.strand2Points.map((point, i) => (
        <Text
          key={`s2-${i}`}
          position={point.position}
          fontSize={0.15}
          color="#0891b2"
          anchorX="center"
          anchorY="middle"
        >
          {point.char}
        </Text>
      ))}

      {/* Connection lines */}
      {helixData.connections.map((conn, i) => {
        const lineGeo = new THREE.BufferGeometry();
        lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...conn.start, ...conn.end]), 3));
        return (
          <line key={`conn-${i}`} geometry={lineGeo}>
            <lineBasicMaterial color="#06b6d4" opacity={0.3} transparent />
          </line>
        );
      })}

      {/* Glow effect */}
      <pointLight position={[0, 0, 0]} intensity={1} color="#06b6d4" distance={6} />
    </group>
  );
};

export default AboutScene;

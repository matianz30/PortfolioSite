import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, QuadraticBezierLine } from '@react-three/drei';
import SkillOrbit from '../SkillOrbit';
import { skills, getSkillConnections } from '../../data/skills';
import * as THREE from 'three';

const SkillsScene = ({ progress }) => {
  const groupRef = useRef();
  const [time, setTime] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const { camera } = useThree();

  // Get all skill connections
  const connections = useMemo(() => getSkillConnections(), []);

  // Create connection line particles
  const connectionParticles = useMemo(() => {
    const particles = [];
    connections.forEach((conn, connIndex) => {
      for (let i = 0; i < 5; i++) {
        particles.push({
          connectionIndex: connIndex,
          progress: i / 5,
          speed: 0.5 + Math.random() * 0.5
        });
      }
    });
    return particles;
  }, [connections]);

  useFrame((state) => {
    setTime(state.clock.elapsedTime);

    // Very gentle rotation of the entire system
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
    }
  });

  // Calculate skill position at current time
  const getSkillPosition = (skill, currentTime) => {
    if (skill.orbitRadius === 0) {
      return new THREE.Vector3(0, 0, 0);
    }

    const angle = currentTime * skill.orbitSpeed + (skill.id.length * 0.5);
    return new THREE.Vector3(
      Math.cos(angle) * skill.orbitRadius,
      0,
      Math.sin(angle) * skill.orbitRadius
    );
  };

  return (
    <>
      {/* Camera controls - allow user to rotate the view */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={5}
        maxDistance={15}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
      />

      <group ref={groupRef}>
        {/* Core skills (non-orbiting) */}
        {skills.filter(s => s.category === 'core').map((skill, index) => {
          const angle = (index / skills.filter(s => s.category === 'core').length) * Math.PI * 2;
          const radius = 0.3;
          return (
            <group key={skill.id} position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}>
              <SkillOrbit
                skill={skill}
                time={time}
                onHover={setHoveredSkill}
                isHovered={hoveredSkill?.id === skill.id}
              />
            </group>
          );
        })}

        {/* Orbiting skills */}
        {skills.filter(s => s.category !== 'core').map(skill => (
          <SkillOrbit
            key={skill.id}
            skill={skill}
            time={time}
            onHover={setHoveredSkill}
            isHovered={hoveredSkill?.id === skill.id}
          />
        ))}

        {/* Connection lines between related skills */}
        {connections.map((conn, index) => {
          const fromPos = getSkillPosition(conn.fromSkill, time);
          const toPos = getSkillPosition(conn.toSkill, time);

          // Mid point for bezier curve (slightly elevated)
          const midX = (fromPos.x + toPos.x) / 2;
          const midY = 0.5;
          const midZ = (fromPos.z + toPos.z) / 2;

          // Highlight if either skill is hovered
          const isHighlighted =
            hoveredSkill?.id === conn.from || hoveredSkill?.id === conn.to;

          return (
            <QuadraticBezierLine
              key={`${conn.from}-${conn.to}`}
              start={[fromPos.x, fromPos.y, fromPos.z]}
              end={[toPos.x, toPos.y, toPos.z]}
              mid={[midX, midY, midZ]}
              color={isHighlighted ? '#ec4899' : '#8b5cf6'}
              lineWidth={isHighlighted ? 3 : 1.5}
              transparent
              opacity={isHighlighted ? 0.8 : 0.3}
            />
          );
        })}

        {/* Flowing particles along connection lines */}
        {connectionParticles.map((particle, i) => {
          const conn = connections[particle.connectionIndex];
          if (!conn) return null;

          const fromPos = getSkillPosition(conn.fromSkill, time);
          const toPos = getSkillPosition(conn.toSkill, time);

          // Calculate particle position along the curve
          const t = ((time * particle.speed + particle.progress) % 1);
          const midX = (fromPos.x + toPos.x) / 2;
          const midZ = (fromPos.z + toPos.z) / 2;

          // Quadratic bezier interpolation
          const x = (1 - t) * (1 - t) * fromPos.x + 2 * (1 - t) * t * midX + t * t * toPos.x;
          const y = (1 - t) * (1 - t) * fromPos.y + 2 * (1 - t) * t * 0.5 + t * t * toPos.y;
          const z = (1 - t) * (1 - t) * fromPos.z + 2 * (1 - t) * t * midZ + t * t * toPos.z;

          const isHighlighted =
            hoveredSkill?.id === conn.from || hoveredSkill?.id === conn.to;

          return (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshBasicMaterial
                color={isHighlighted ? '#ec4899' : '#8b5cf6'}
                transparent
                opacity={isHighlighted ? 1 : 0.6}
              />
            </mesh>
          );
        })}

        {/* Ambient particles for atmosphere */}
        {useMemo(() => {
          const ambientGeo = new THREE.BufferGeometry();
          const positions = new Float32Array(
            Array.from({ length: 200 * 3 }, () => (Math.random() - 0.5) * 12)
          );
          ambientGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          return (
            <points geometry={ambientGeo}>
              <pointsMaterial
                size={0.02}
                color="#8b5cf6"
                transparent
                opacity={0.3}
                sizeAttenuation
              />
            </points>
          );
        }, [])}
      </group>
    </>
  );
};

export default SkillsScene;

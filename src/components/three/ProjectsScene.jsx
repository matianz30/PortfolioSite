import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { useProject } from '../../context/ProjectContext';
import * as THREE from 'three';

const ProjectsScene = ({ progress }) => {
  const screen1Ref = useRef();
  const screen2Ref = useRef();
  const screen3Ref = useRef();
  const { hoveredProject } = useProject();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Screen 1
    if (screen1Ref.current) {
      const isHovered = hoveredProject === 0;
      const targetZ = isHovered ? 1 : 0;
      const targetScale = isHovered ? 1.2 : 1;

      screen1Ref.current.rotation.y = Math.sin(time * 0.2) * 0.2 - Math.PI / 6;
      screen1Ref.current.position.y = Math.sin(time * 0.3) * 0.15;
      screen1Ref.current.position.z += (targetZ - screen1Ref.current.position.z) * 0.08;
      screen1Ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    }

    // Screen 2
    if (screen2Ref.current) {
      const isHovered = hoveredProject === 1;
      const targetZ = isHovered ? 1 : 0;
      const targetScale = isHovered ? 1.2 : 1;

      screen2Ref.current.rotation.y = Math.sin(time * 0.2 + Math.PI / 3) * 0.2;
      screen2Ref.current.position.y = Math.sin(time * 0.3 + Math.PI / 3) * 0.15;
      screen2Ref.current.position.z += (targetZ - screen2Ref.current.position.z) * 0.08;
      screen2Ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    }

    // Screen 3
    if (screen3Ref.current) {
      const isHovered = hoveredProject === 2;
      const targetZ = isHovered ? 1 : 0;
      const targetScale = isHovered ? 1.2 : 1;

      screen3Ref.current.rotation.y = Math.sin(time * 0.2 + (Math.PI * 2) / 3) * 0.2 + Math.PI / 6;
      screen3Ref.current.position.y = Math.sin(time * 0.3 + (Math.PI * 2) / 3) * 0.15;
      screen3Ref.current.position.z += (targetZ - screen3Ref.current.position.z) * 0.08;
      screen3Ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    }
  });

  const screens = [
    { ref: screen1Ref, position: [-3, 0, 0], color: '#8b5cf6' },
    { ref: screen2Ref, position: [0, 0, 0], color: '#06b6d4' },
    { ref: screen3Ref, position: [3, 0, 0], color: '#ec4899' }
  ];

  return (
    <group>
      {screens.map((screen, i) => (
        <group key={i} ref={screen.ref} position={screen.position}>
          {/* Holographic screen */}
          <RoundedBox args={[2, 2.5, 0.1]} radius={0.05}>
            <meshPhysicalMaterial
              color={screen.color}
              transparent
              opacity={0.3}
              roughness={0.1}
              metalness={0.9}
              transmission={0.5}
              thickness={0.5}
            />
          </RoundedBox>

          {/* Screen border glow */}
          <RoundedBox args={[2.1, 2.6, 0.05]} radius={0.05}>
            <meshBasicMaterial color={screen.color} transparent opacity={0.4} />
          </RoundedBox>

          {/* Scanlines effect */}
          <mesh position={[0, 0, 0.06]}>
            <planeGeometry args={[1.8, 2.3, 20, 30]} />
            <meshBasicMaterial
              color={screen.color}
              transparent
              opacity={0.1}
              wireframe
            />
          </mesh>

          {/* Point light */}
          <pointLight color={screen.color} intensity={1.5} distance={4} />
        </group>
      ))}
    </group>
  );
};

export default ProjectsScene;

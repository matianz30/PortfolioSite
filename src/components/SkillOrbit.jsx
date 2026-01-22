import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import * as SiIcons from 'react-icons/si';

const iconMap = {
  java: SiIcons.SiOpenjdk,
  javascript: SiIcons.SiJavascript,
  python: SiIcons.SiPython,
  react: SiIcons.SiReact,
  springboot: SiIcons.SiSpring,
  nodejs: SiIcons.SiNodedotjs,
  typescript: SiIcons.SiTypescript,
  postgresql: SiIcons.SiPostgresql,
  mongodb: SiIcons.SiMongodb,
  sql: SiIcons.SiMysql,
  c: SiIcons.SiC,
};

const SkillOrbit = ({ skill, time, onHover, isHovered }) => {
  const meshRef = useRef();
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;

    // Calculate orbital position
    if (skill.orbitRadius > 0) {
      const angle = time * skill.orbitSpeed + (skill.id.length * 0.5);
      meshRef.current.position.x = Math.cos(angle) * skill.orbitRadius;
      meshRef.current.position.z = Math.sin(angle) * skill.orbitRadius;
    }

    // Hover effect - enlarge and glow
    const targetScale = hovered || isHovered ? 1.3 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  const proficiencyPercentage = skill.proficiency / 100;
  const Icon = iconMap[skill.id];

  return (
    <group>
      <mesh
        ref={meshRef}
        position={[0, 0, 0]}
        onPointerOver={() => {
          setHovered(true);
          onHover(skill);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
        }}
      >
        {/* Main skill sphere - semi-transparent */}
        <sphereGeometry args={[skill.size, 32, 32]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={hovered || isHovered ? 0.8 : 0.4}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.7}
        />

        {/* Logo inside the sphere */}
        <Html
          center
          distanceFactor={skill.size * 2}
          style={{
            pointerEvents: 'none',
            userSelect: 'none'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: `${skill.size * 40}px`,
            color: '#ffffff'
          }}>
            {Icon && <Icon />}
          </div>
        </Html>

        {/* Proficiency ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[skill.size * 1.4, skill.size * 1.5, 32, 1, 0, proficiencyPercentage * Math.PI * 2]}
          />
          <meshBasicMaterial color={skill.color} transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>

        {/* Point light for glow */}
        <pointLight
          intensity={hovered || isHovered ? 2 : 1}
          distance={2}
          color={skill.color}
        />
      </mesh>

      {/* Orbit path visualization (visible on hover) */}
      {(hovered || isHovered) && skill.orbitRadius > 0 && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[skill.orbitRadius - 0.02, skill.orbitRadius + 0.02, 64]} />
          <meshBasicMaterial color={skill.color} transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Tooltip on hover */}
      {(hovered || isHovered) && (
        <Html
          position={[0, skill.size + 0.6, 0]}
          center
          distanceFactor={8}
          style={{
            pointerEvents: 'none',
            userSelect: 'none'
          }}
        >
          <div className="backdrop-blur-lg bg-slate-900/90 px-3 py-2 rounded-lg border border-purple-500/50 text-white text-sm whitespace-nowrap">
            <div className="font-bold">{skill.name}</div>
            <div className="text-xs text-gray-300">Proficiency: {skill.proficiency}%</div>
            <div className="text-xs text-gray-400">{skill.experience}</div>
          </div>
        </Html>
      )}
    </group>
  );
};

export default SkillOrbit;

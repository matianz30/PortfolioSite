import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ExperienceScene = ({ progress }) => {
  const groupRef = useRef();

  // Generate timeline curve and stations
  const timelineData = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4, -2, 0),
      new THREE.Vector3(-2, 0, -2),
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(2, 0, 2),
      new THREE.Vector3(4, -1, 0)
    ]);

    const points = curve.getPoints(100);
    const positions = new Float32Array(points.length * 3);

    points.forEach((point, i) => {
      positions[i * 3] = point.x;
      positions[i * 3 + 1] = point.y;
      positions[i * 3 + 2] = point.z;
    });

    // Station positions (ADnovum and ZLI)
    const stations = [
      { position: curve.getPoint(0.3), name: 'ZLI', size: 0.3 },
      { position: curve.getPoint(0.7), name: 'ADnovum', size: 0.5 }
    ];

    return { positions, stations, curve };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
  });

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(timelineData.positions, 3));
    return geo;
  }, [timelineData]);

  return (
    <group ref={groupRef}>
      {/* Timeline path */}
      <line geometry={lineGeometry}>
        <lineBasicMaterial color="#8b5cf6" linewidth={3} />
      </line>

      {/* Stations */}
      {timelineData.stations.map((station, i) => (
        <group key={station.name} position={station.position.toArray()}>
          {/* Main station sphere */}
          <mesh>
            <sphereGeometry args={[station.size, 32, 32]} />
            <meshStandardMaterial
              color={i === 0 ? '#06b6d4' : '#ec4899'}
              emissive={i === 0 ? '#06b6d4' : '#ec4899'}
              emissiveIntensity={0.5}
            />
          </mesh>

          {/* Orbiting rings */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[station.size * 1.5, 0.02, 16, 50]} />
            <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
          </mesh>

          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[station.size * 1.3, 0.02, 16, 50]} />
            <meshBasicMaterial color="#ec4899" transparent opacity={0.6} />
          </mesh>

          {/* Glow */}
          <pointLight
            intensity={2}
            distance={3}
            color={i === 0 ? '#06b6d4' : '#ec4899'}
          />
        </group>
      ))}
    </group>
  );
};

export default ExperienceScene;

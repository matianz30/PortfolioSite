import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';

const SceneFade = ({ children, isActive }) => {
  const groupRef = useRef();
  const targetOpacity = useRef(isActive ? 1 : 0);
  const currentOpacity = useRef(isActive ? 1 : 0);
  const materialsCache = useRef(new Map());

  useEffect(() => {
    targetOpacity.current = isActive ? 1 : 0;
  }, [isActive]);

  useFrame(() => {
    // Very smooth, slow transition
    const diff = targetOpacity.current - currentOpacity.current;
    if (Math.abs(diff) > 0.005) {
      // Much slower interpolation for smoother effect
      currentOpacity.current += diff * 0.05;
    } else {
      currentOpacity.current = targetOpacity.current;
    }

    if (groupRef.current) {
      groupRef.current.traverse((child) => {
        if (child.material) {
          // Cache original material properties
          if (!materialsCache.current.has(child.uuid)) {
            materialsCache.current.set(child.uuid, {
              transparent: child.material.transparent,
              opacity: child.material.opacity
            });
          }

          // Make material transparent if needed
          if (!child.material.transparent) {
            child.material.transparent = true;
          }

          // Apply current opacity with easing
          const originalOpacity = materialsCache.current.get(child.uuid).opacity || 1;
          // Ease in/out curve for even smoother appearance
          const easedOpacity = currentOpacity.current * currentOpacity.current * (3 - 2 * currentOpacity.current);
          child.material.opacity = easedOpacity * originalOpacity;
        }
      });

      // Hide group when fully faded out for performance
      groupRef.current.visible = currentOpacity.current > 0.005;
    }
  });

  return <group ref={groupRef}>{children}</group>;
};

export default SceneFade;

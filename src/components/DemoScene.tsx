import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Box, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';

export function DemoScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <TorusKnot args={[1, 0.3, 128, 32]} position={[0, 0, 0]} castShadow receiveShadow>
          <MeshDistortMaterial
            color="#ff4e00"
            emissive="#ff4e00"
            emissiveIntensity={2}
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </TorusKnot>
      </Float>

      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <Sphere args={[0.5, 64, 64]} position={[-3, 1, -2]} castShadow receiveShadow>
          <meshStandardMaterial color="#00ffcc" roughness={0.1} metalness={0.9} />
        </Sphere>
      </Float>

      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2.5}>
        <Box args={[1, 1, 1]} position={[3, -1, 1]} castShadow receiveShadow>
          <meshStandardMaterial color="#cc00ff" roughness={0.3} metalness={0.7} />
        </Box>
      </Float>

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} metalness={0.2} />
      </mesh>
    </group>
  );
}

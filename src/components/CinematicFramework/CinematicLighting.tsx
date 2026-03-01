import { Environment, ContactShadows } from '@react-three/drei';

interface CinematicLightingProps {
  environmentPreset?: 'sunset' | 'dawn' | 'night' | 'warehouse' | 'forest' | 'apartment' | 'studio' | 'city' | 'park' | 'lobby';
  environmentIntensity?: number;
  directionalLightPosition?: [number, number, number];
  directionalLightIntensity?: number;
  directionalLightColor?: string;
  ambientLightIntensity?: number;
  showContactShadows?: boolean;
}

export function CinematicLighting({
  environmentPreset = 'city',
  environmentIntensity = 1,
  directionalLightPosition = [5, 5, 5],
  directionalLightIntensity = 2,
  directionalLightColor = '#ffffff',
  ambientLightIntensity = 0.2,
  showContactShadows = true,
}: CinematicLightingProps) {
  return (
    <>
      <Environment preset={environmentPreset} background blur={0.8} environmentIntensity={environmentIntensity} />
      
      <ambientLight intensity={ambientLightIntensity} />
      
      <directionalLight
        castShadow
        position={directionalLightPosition}
        intensity={directionalLightIntensity}
        color={directionalLightColor}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />

      {showContactShadows && (
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.8}
          scale={20}
          blur={2}
          far={4.5}
          resolution={1024}
          color="#000000"
        />
      )}
    </>
  );
}

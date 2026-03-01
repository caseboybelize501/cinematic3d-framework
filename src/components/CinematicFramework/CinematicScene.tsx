import { Canvas } from '@react-three/fiber';
import { Suspense, ReactNode } from 'react';
import { CinematicCamera } from './CinematicCamera';
import { CinematicLighting } from './CinematicLighting';
import { CinematicPostProcessing } from './CinematicPostProcessing';

interface CinematicSceneProps {
  children: ReactNode;
  cameraConfig?: any;
  lightingConfig?: any;
  postProcessingConfig?: any;
}

export function CinematicScene({
  children,
  cameraConfig,
  lightingConfig,
  postProcessingConfig,
}: CinematicSceneProps) {
  return (
    <Canvas shadows dpr={[1, 2]} gl={{ antialias: false, toneMappingExposure: 1.2 }}>
      <Suspense fallback={null}>
        <CinematicCamera {...cameraConfig} />
        <CinematicLighting {...lightingConfig} />
        {children}
        <CinematicPostProcessing {...postProcessingConfig} />
      </Suspense>
    </Canvas>
  );
}

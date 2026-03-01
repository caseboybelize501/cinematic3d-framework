import { EffectComposer, Bloom, DepthOfField, Vignette, Noise, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

interface CinematicPostProcessingProps {
  enableBloom?: boolean;
  bloomIntensity?: number;
  bloomLuminanceThreshold?: number;
  enableDOF?: boolean;
  dofFocusDistance?: number;
  dofFocalLength?: number;
  dofBokehScale?: number;
  enableVignette?: boolean;
  vignetteDarkness?: number;
  enableNoise?: boolean;
  noiseOpacity?: number;
  enableChromaticAberration?: boolean;
  chromaticAberrationOffset?: [number, number];
}

export function CinematicPostProcessing({
  enableBloom = true,
  bloomIntensity = 1.5,
  bloomLuminanceThreshold = 0.6,
  enableDOF = true,
  dofFocusDistance = 0.0,
  dofFocalLength = 0.02,
  dofBokehScale = 5,
  enableVignette = true,
  vignetteDarkness = 0.5,
  enableNoise = true,
  noiseOpacity = 0.05,
  enableChromaticAberration = true,
  chromaticAberrationOffset = [0.002, 0.002],
}: CinematicPostProcessingProps) {
  return (
    <EffectComposer multisampling={0}>
      {enableDOF && (
        <DepthOfField
          focusDistance={dofFocusDistance}
          focalLength={dofFocalLength}
          bokehScale={dofBokehScale}
          height={480}
        />
      )}
      
      {enableBloom && (
        <Bloom
          luminanceThreshold={bloomLuminanceThreshold}
          luminanceSmoothing={0.9}
          intensity={bloomIntensity}
          mipmapBlur
        />
      )}

      {enableChromaticAberration && (
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(chromaticAberrationOffset[0], chromaticAberrationOffset[1])}
        />
      )}

      {enableNoise && (
        <Noise
          premultiply
          blendFunction={BlendFunction.ADD}
          opacity={noiseOpacity}
        />
      )}

      {enableVignette && (
        <Vignette
          eskil={false}
          offset={0.1}
          darkness={vignetteDarkness}
          blendFunction={BlendFunction.NORMAL}
        />
      )}
    </EffectComposer>
  );
}

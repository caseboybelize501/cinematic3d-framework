import { PerspectiveCamera, CameraControls } from '@react-three/drei';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface CinematicCameraProps {
  position?: [number, number, number];
  fov?: number;
  makeDefault?: boolean;
  autoPan?: boolean;
  panSpeed?: number;
}

export function CinematicCamera({
  position = [0, 2, 10],
  fov = 35,
  makeDefault = true,
  autoPan = false,
  panSpeed = 0.5,
}: CinematicCameraProps) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const controlsRef = useRef<any>(null);

  useFrame((state, delta) => {
    if (autoPan && controlsRef.current) {
      controlsRef.current.azimuthAngle += panSpeed * delta * 0.1;
    }
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault={makeDefault}
        position={position}
        fov={fov}
        near={0.1}
        far={1000}
      />
      <CameraControls
        ref={controlsRef}
        camera={cameraRef.current || undefined}
        makeDefault
        dollySpeed={0.5}
        smoothTime={0.5}
        draggingSmoothTime={0.2}
      />
    </>
  );
}

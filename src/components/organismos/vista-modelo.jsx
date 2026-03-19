import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Model from '@/FCC_final';

/**
 * Vista del modelo 3D del campus.
 * Usa React Three Fiber para renderizar el modelo GLB.
 */
export function VistaModelo({ listaIdsModelo }) {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden sombra-neumorfica bg-gradient-to-br from-buap-navy-light to-buap-navy-dark">
      <Canvas
        camera={{ position: [0, 150, 200], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Suspense fallback={null}>
          <Model ids={listaIdsModelo} />
        </Suspense>
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          minDistance={50}
          maxDistance={500}
        />
      </Canvas>
    </div>
  );
}

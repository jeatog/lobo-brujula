import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Model from '@/FCC_final';
import { Loader2 } from 'lucide-react';

function IndicadorCarga() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <Loader2 className="size-8 text-buap-cyan animate-spin" />
    </div>
  );
}

/**
 * Vista del modelo 3D del campus.
 * Usa React Three Fiber para renderizar el modelo GLB.
 */
export function VistaModelo({ listaIdsModelo }) {
  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden sombra-neumorfica bg-gradient-to-br from-buap-navy-light to-buap-navy-dark">
      <Suspense fallback={<IndicadorCarga />}>
        <Canvas
          camera={{ position: [5, 8, 12], fov: 45, near: 0.1, far: 1000 }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 15, 10]} intensity={1.2} />
          <directionalLight position={[-5, 5, -5]} intensity={0.3} />
          <Model ids={listaIdsModelo} />
          <OrbitControls
            enablePan
            enableZoom
            enableRotate
            target={[0, 0, 0]}
            minDistance={3}
            maxDistance={50}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}

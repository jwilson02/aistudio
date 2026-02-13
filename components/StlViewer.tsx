
import React, { useState, useEffect, Suspense } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { STLLoader } from 'three-stdlib';

interface StlViewerProps {
  stlContent: string;
}

const Model = ({ url }: { url: string }) => {
  const geometry = useLoader(STLLoader, url);

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial color="#22d3ee" roughness={0.3} metalness={0.2} />
    </mesh>
  );
};

export const StlViewer: React.FC<StlViewerProps> = ({ stlContent }) => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const blob = new Blob([stlContent], { type: 'text/plain' });
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [stlContent]);

  if (!url) return <div className="w-full h-96 bg-gray-900 flex items-center justify-center text-gray-400">Loading viewer...</div>;

  return (
    <div className="w-full h-96 bg-gray-900 rounded-lg overflow-hidden border border-gray-700 relative">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 150], fov: 50 }}>
        <color attach="background" args={['#111827']} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6} adjustCamera={true}>
             <Model url={url} />
          </Stage>
        </Suspense>
        <OrbitControls makeDefault autoRotate />
      </Canvas>
      <div className="absolute bottom-2 right-2 text-xs text-gray-500 pointer-events-none">
        Click & Drag to Rotate
      </div>
    </div>
  );
};

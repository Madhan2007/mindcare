import { Component, Suspense, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { StillBloom } from './StillBloom';

interface HeroSceneProps {
  lowPower: boolean;
  paused: boolean;
  onReady: () => void;
  onError: () => void;
}

class SceneErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch() {
    this.props.onError();
  }

  override render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Isolated R3F Canvas chunk. Loaded only via React.lazy when WebGL is
 * available and reduced-motion is disabled so `three`/`r3f`/`drei` are never
 * part of the core bundle or non-WebGL render path.
 */
export function HeroScene({ lowPower, paused, onReady, onError }: HeroSceneProps) {
  const dprMax =
    lowPower || (typeof window !== 'undefined' && window.innerWidth < 768) ? 1.25 : 1.75;

  return (
    <SceneErrorBoundary onError={onError}>
      <Canvas
        shadows={!lowPower}
        camera={{ position: [0, 0.05, 6.4], fov: 40 }}
        gl={{
          powerPreference: lowPower ? 'low-power' : 'high-performance',
          antialias: !lowPower,
          alpha: true,
          preserveDrawingBuffer: false,
        }}
        frameloop={paused ? 'never' : 'always'}
        dpr={[1, dprMax]}
        onCreated={({ gl }) => {
          onReady();
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            onError();
          });
        }}
      >
        <Suspense fallback={null}>
          <StillBloom lowPower={lowPower} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}

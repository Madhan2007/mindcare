import { Suspense, lazy, useEffect, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import { HeroFallback } from './HeroFallback';
import { useWebGL } from './useWebGL';

const HeroScene = lazy(() =>
  import('./HeroScene').then((mod) => ({ default: mod.HeroScene })),
);

export interface HeroCanvasProps {
  className?: string;
  style?: CSSProperties;
}

/**
 * Wrapper around the 3D hero sculpture. Decides at runtime whether the browser
 * supports WebGL and allows motion, then lazily loads `HeroScene` (the sole
 * entry importing `three`, `@react-three/fiber`, and `@react-three/drei`) while
 * displaying the static `HeroFallback` SVG in DOM `<Suspense>` and on error.
 * Crossfades cleanly once the WebGL canvas is ready and pauses when offscreen
 * or when the browser tab is hidden.
 */
export function HeroCanvas({ className, style }: HeroCanvasProps = {}) {
  const { checked, available, lowPower, reduceMotion } = useWebGL();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false,
  );
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const canRender3D = checked && available && !reduceMotion && !sceneFailed;

  return (
    <div
      ref={wrapperRef}
      className={cn(
        'relative overflow-hidden bg-gradient-to-br from-sage-light via-cream to-cream-deep',
        className,
      )}
      style={style}
      aria-hidden="true"
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-500 ease-gentle',
          sceneReady && canRender3D ? 'opacity-0' : 'opacity-100',
        )}
      >
        <HeroFallback className="h-full w-full" />
      </div>

      {canRender3D ? (
        <div
          className={cn(
            'relative h-full w-full transition-opacity duration-500 ease-gentle',
            sceneReady ? 'opacity-100' : 'opacity-0',
          )}
        >
          <Suspense fallback={null}>
            <HeroScene
              lowPower={lowPower}
              paused={!inView || tabHidden}
              onReady={() => setSceneReady(true)}
              onError={() => {
                setSceneReady(false);
                setSceneFailed(true);
              }}
            />
          </Suspense>
        </div>
      ) : null}
    </div>
  );
}

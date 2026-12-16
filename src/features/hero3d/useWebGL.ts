import { useEffect, useState } from 'react';

export interface WebGLCapability {
  checked: boolean;
  available: boolean;
  lowPower: boolean;
  reduceMotion: boolean;
}

/**
 * Runtime capability check for the 3D hero:
 * - Verifies WebGL2 or WebGL1 context creation (and cleans up the probe context).
 * - Checks `prefers-reduced-motion: reduce`.
 * - Detects coarse pointers / low device memory so mobile devices use a lightweight matte material.
 */
export function useWebGL(): WebGLCapability {
  const [state, setState] = useState<WebGLCapability>({
    checked: false,
    available: false,
    lowPower: false,
    reduceMotion: false,
  });

  useEffect(() => {
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      if (cancelled) return;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const navWithMemory = navigator as Navigator & { deviceMemory?: number };
      const lowMemory =
        typeof navWithMemory.deviceMemory === 'number' && navWithMemory.deviceMemory <= 4;

      let available = false;
      if (!reduceMotion) {
        try {
          const canvas = document.createElement('canvas');
          const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
          available = Boolean(gl);
          if (gl && 'getExtension' in gl) {
            gl.getExtension('WEBGL_lose_context')?.loseContext();
          }
        } catch {
          available = false;
        }
      }

      setState({
        checked: true,
        available,
        lowPower: coarsePointer || lowMemory || window.innerWidth < 768,
        reduceMotion,
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  return state;
}

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface StillBloomProps {
  lowPower?: boolean;
}

const FOREST = 0x30483b;
const FOREST_DEEP = 0x24372d;
const SAGE = 0x718675;
const SAGE_MIST = 0xc5d3c4;
const CREAM = 0xf4ebdd;
const SAND = 0xd8bfa7;

function createBloomCurve(points: Array<[number, number, number]>) {
  return new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true,
    'centripetal',
  );
}

/**
 * Still Bloom — art-directed procedural 3D wellness sculpture.
 * Three sculpted, asymmetric organic petal ribbons cradle each other in 3D space
 * above a warm stone plinth and river pebbles. Zero external model/HDR downloads.
 */
export function StillBloom({ lowPower = false }: StillBloomProps) {
  const { pointer } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const loopRefs = useRef<Array<THREE.Mesh | null>>([]);
  const dampedPointer = useRef(new THREE.Vector2(0, 0));
  const elapsedRef = useRef(0);

  const assets = useMemo(() => {
    const tubularSegments = lowPower ? 72 : 120;
    const radialSegments = lowPower ? 14 : 24;

    // Sweeping outer petal ribbon tilted gracefully across depth (Z)
    const outerCurve = createBloomCurve([
      [-0.25, 1.48, 0.25],
      [1.08, 0.92, 0.58],
      [1.36, -0.22, 0.12],
      [0.72, -1.04, -0.42],
      [-0.32, -1.16, -0.35],
      [-1.18, -0.58, 0.18],
      [-1.34, 0.52, 0.45],
      [-0.86, 1.28, 0.34],
    ]);

    // Cradling middle champagne-sand ribbon angled orthogonally in depth
    const middleCurve = createBloomCurve([
      [0.36, 1.04, -0.28],
      [1.02, 0.34, 0.46],
      [0.72, -0.68, 0.54],
      [-0.18, -0.88, 0.08],
      [-0.94, -0.32, -0.46],
      [-0.88, 0.64, -0.34],
      [-0.18, 1.12, -0.18],
    ]);

    // Delicate inner forest heart ribbon
    const innerCurve = createBloomCurve([
      [0.05, 0.62, 0.35],
      [0.54, 0.28, 0.15],
      [0.44, -0.34, -0.26],
      [-0.14, -0.54, -0.18],
      [-0.54, -0.1, 0.24],
      [-0.36, 0.48, 0.38],
    ]);

    const outerGeo = new THREE.TubeGeometry(outerCurve, tubularSegments, 0.125, radialSegments, true);
    const middleGeo = new THREE.TubeGeometry(middleCurve, tubularSegments, 0.1, radialSegments, true);
    const innerGeo = new THREE.TubeGeometry(innerCurve, tubularSegments, 0.078, radialSegments, true);
    const plinthGeo = new THREE.CylinderGeometry(1.38, 1.54, 0.14, lowPower ? 36 : 56);
    const archGeo = new THREE.TorusGeometry(1.72, 0.042, lowPower ? 12 : 18, lowPower ? 48 : 72, Math.PI);
    const pebbleGeo = new THREE.SphereGeometry(0.28, lowPower ? 18 : 28, lowPower ? 14 : 20);

    const outerMat = lowPower
      ? new THREE.MeshStandardMaterial({ color: SAGE, roughness: 0.42, metalness: 0.06 })
      : new THREE.MeshPhysicalMaterial({
          color: SAGE_MIST,
          roughness: 0.18,
          metalness: 0.02,
          transmission: 0.68,
          thickness: 1.5,
          ior: 1.36,
          clearcoat: 0.55,
          clearcoatRoughness: 0.2,
        });

    const middleMat = lowPower
      ? new THREE.MeshStandardMaterial({ color: SAND, roughness: 0.45, metalness: 0.05 })
      : new THREE.MeshPhysicalMaterial({
          color: SAND,
          roughness: 0.24,
          metalness: 0.03,
          transmission: 0.48,
          thickness: 1.15,
          ior: 1.35,
          clearcoat: 0.4,
        });

    const innerMat = new THREE.MeshStandardMaterial({
      color: FOREST,
      roughness: 0.34,
      metalness: 0.08,
    });

    const plinthMat = new THREE.MeshStandardMaterial({
      color: CREAM,
      roughness: 0.72,
      metalness: 0.03,
    });

    const archMat = new THREE.MeshStandardMaterial({
      color: FOREST_DEEP,
      roughness: 0.6,
      metalness: 0.05,
      transparent: true,
      opacity: 0.22,
    });

    const pebbleMatA = new THREE.MeshStandardMaterial({
      color: FOREST_DEEP,
      roughness: 0.62,
      metalness: 0.05,
    });

    const pebbleMatB = new THREE.MeshStandardMaterial({
      color: SAGE,
      roughness: 0.56,
      metalness: 0.04,
    });

    return {
      geometries: [outerGeo, middleGeo, innerGeo, plinthGeo, archGeo, pebbleGeo],
      materials: [outerMat, middleMat, innerMat, plinthMat, archMat, pebbleMatA, pebbleMatB],
      outerGeo,
      middleGeo,
      innerGeo,
      plinthGeo,
      archGeo,
      pebbleGeo,
      outerMat,
      middleMat,
      innerMat,
      plinthMat,
      archMat,
      pebbleMatA,
      pebbleMatB,
    };
  }, [lowPower]);

  useEffect(() => {
    return () => {
      assets.geometries.forEach((g) => g.dispose());
      assets.materials.forEach((m) => m.dispose());
    };
  }, [assets]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const breath = 1 + Math.sin(t * 0.3) * 0.018;
    const yawDrift = Math.sin(t * 0.22) * 0.14 + 0.18;
    const floatY = Math.cos(t * 0.3) * 0.045;

    if (!lowPower) {
      dampedPointer.current.lerp(pointer, 0.06);
    } else {
      dampedPointer.current.set(0, 0);
    }

    if (groupRef.current) {
      groupRef.current.scale.setScalar(breath);
      groupRef.current.rotation.y = yawDrift + dampedPointer.current.x * 0.1;
      groupRef.current.rotation.x = 0.08 - dampedPointer.current.y * 0.07;
      groupRef.current.position.y = floatY + 0.18;
    }

    const [outer, middle, inner] = loopRefs.current;
    if (outer) outer.rotation.z = Math.sin(t * 0.18) * 0.05;
    if (middle) middle.rotation.y = Math.cos(t * 0.21) * 0.08 + 0.38;
    if (inner) inner.rotation.x = Math.sin(t * 0.24) * 0.06 - 0.14;
  });

  return (
    <>
      <Environment resolution={128} frames={1} environmentIntensity={0.9}>
        <Lightformer
          form="circle"
          intensity={2.6}
          color="#fffcf6"
          position={[-3, 5, 4]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#718675"
          position={[4, 2, -3]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#d8bfa7"
          position={[0, -4, 3]}
          scale={[4, 4, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.52} color="#fffcf6" />
      <directionalLight
        position={[-4, 6, 5]}
        intensity={1.45}
        color="#fffcf6"
        castShadow={!lowPower}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
      <pointLight position={[3.5, -1.5, 3]} intensity={0.9} color="#d8bfa7" />
      <pointLight position={[-3, 1.5, -3]} intensity={0.75} color="#718675" />

      <group ref={groupRef} position={[0, 0.18, 0]} rotation={[0.08, 0.18, 0]}>
        <mesh
          ref={(el) => {
            loopRefs.current[0] = el;
          }}
          geometry={assets.outerGeo}
          material={assets.outerMat}
          position={[0, 0.24, 0]}
          rotation={[0.14, 0.24, -0.08]}
          castShadow={!lowPower}
          receiveShadow={!lowPower}
        />
        <mesh
          ref={(el) => {
            loopRefs.current[1] = el;
          }}
          geometry={assets.middleGeo}
          material={assets.middleMat}
          position={[0.06, 0.22, 0.08]}
          rotation={[-0.18, 0.42, 0.14]}
          castShadow={!lowPower}
          receiveShadow={!lowPower}
        />
        <mesh
          ref={(el) => {
            loopRefs.current[2] = el;
          }}
          geometry={assets.innerGeo}
          material={assets.innerMat}
          position={[-0.04, 0.2, 0.22]}
          rotation={[-0.14, -0.22, 0.12]}
          castShadow={!lowPower}
          receiveShadow={!lowPower}
        />

        <mesh
          geometry={assets.archGeo}
          material={assets.archMat}
          position={[0, -0.32, -0.58]}
        />

        <mesh
          geometry={assets.plinthGeo}
          material={assets.plinthMat}
          position={[0, -1.42, 0]}
          receiveShadow={!lowPower}
        />

        <mesh
          geometry={assets.pebbleGeo}
          material={assets.pebbleMatA}
          position={[-0.84, -1.26, 0.34]}
          scale={[1.15, 0.56, 0.85]}
          rotation={[0, 0.4, 0.08]}
          castShadow={!lowPower}
        />
        <mesh
          geometry={assets.pebbleGeo}
          material={assets.pebbleMatB}
          position={[0.82, -1.28, 0.26]}
          scale={[1.28, 0.6, 0.92]}
          rotation={[0, -0.5, -0.05]}
          castShadow={!lowPower}
        />
        <mesh
          geometry={assets.pebbleGeo}
          material={assets.middleMat}
          position={[0.1, -1.31, 0.5]}
          scale={[0.82, 0.42, 0.72]}
          castShadow={!lowPower}
        />
      </group>
    </>
  );
}

export default StillBloom;

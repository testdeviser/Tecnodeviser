import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import AllowPageScroll from "./AllowPageScroll";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { Color, MeshPhysicalMaterial, MeshStandardMaterial } from "three";
import type { Group, Material } from "three";
import {
  ASSEMBLY_PART_DURATION,
  assemblyTimeline,
  legsOptions,
  shellOptions,
} from "./configurator.data";
import type { AssemblyStepId, ChairConfig } from "./configurator.data";
import { createUpholsteryBump, createWoodTexture } from "./textures";

// Procedural lounge chair. Loaded lazily on the client only, so three.js
// stays out of the main bundle and the prerendered HTML.

type Props = {
  config: ChairConfig;
  /** Increment to replay the assembly animation. */
  assemblyRun: number;
  animate: boolean;
  /** Called on the frame an assembly run actually starts. */
  onRunStart?: () => void;
  /** Render frames only while true (pause when the canvas is off screen). Default true. */
  active?: boolean;
  /** Idle auto-rotation. Defaults to `animate`. */
  autoRotate?: boolean;
  /** Extra Y rotation (radians) applied to the chair, read every frame — e.g. driven by scroll. */
  yawRef?: RefObject<number>;
  cameraPosition?: [number, number, number];
};

const BACK_TILT = -0.22;

/** Mutable assembly-run state shared by every part through a ref. */
type RunClock = {
  pending: boolean;
  start: number | null;
  onStart?: () => void;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function AssemblyPart({
  step,
  from,
  runRef,
  children,
}: {
  step: AssemblyStepId;
  from: [number, number, number];
  runRef: RefObject<RunClock>;
  children: ReactNode;
}) {
  const ref = useRef<Group>(null);

  useFrame(({ clock }) => {
    const group = ref.current;
    if (!group) return;
    const run = runRef.current;
    if (run.pending) {
      run.start = clock.elapsedTime;
      run.pending = false;
      run.onStart?.();
    }
    if (run.start === null) {
      group.visible = true;
      group.position.set(0, 0, 0);
      return;
    }
    const raw = (clock.elapsedTime - run.start - assemblyTimeline[step]) / ASSEMBLY_PART_DURATION;
    const t = Math.min(Math.max(raw, 0), 1);
    const eased = easeOutCubic(t);
    group.visible = raw > 0;
    group.position.set(from[0] * (1 - eased), from[1] * (1 - eased), from[2] * (1 - eased));
  });

  return <group ref={ref}>{children}</group>;
}

function useDisposable<T extends { dispose: () => void }>(value: T) {
  useEffect(() => () => value.dispose(), [value]);
  return value;
}

/** Tufting buttons laid out on a grid, in the parent's local space. */
function Buttons({ xs, ys, z, material }: { xs: number[]; ys: number[]; z: number; material: Material }) {
  return (
    <>
      {xs.flatMap((x) =>
        ys.map((y) => (
          <mesh key={`${x}-${y}`} position={[x, y, z]} material={material}>
            <sphereGeometry args={[0.016, 12, 12]} />
          </mesh>
        )),
      )}
    </>
  );
}

function Chair({ config, runRef }: { config: ChairConfig; runRef: RefObject<RunClock> }) {
  const bump = useDisposable(useMemo(() => createUpholsteryBump(config.material), [config.material]));

  const upholstery = useDisposable(
    useMemo(() => {
      const isLeather = config.material === "leather";
      const isBoucle = config.material === "boucle";
      return new MeshPhysicalMaterial({
        color: config.color,
        roughness: isLeather ? 0.42 : 0.95,
        bumpMap: bump,
        bumpScale: isLeather ? 0.5 : isBoucle ? 3 : 1.4,
        clearcoat: isLeather ? 0.25 : 0,
        clearcoatRoughness: 0.5,
        sheen: isLeather ? 0 : isBoucle ? 1 : 0.6,
        sheenRoughness: 0.8,
        sheenColor: new Color(config.color).lerp(new Color("#ffffff"), 0.35),
      });
    }, [bump, config.color, config.material]),
  );

  const buttons = useDisposable(
    useMemo(
      () => new MeshStandardMaterial({ color: new Color(config.color).multiplyScalar(0.55), roughness: 0.55 }),
      [config.color],
    ),
  );

  const shell = shellOptions.find((option) => option.id === config.shell)!;
  const woodMap = useDisposable(useMemo(() => createWoodTexture(shell.hex, shell.grain), [shell.hex, shell.grain]));
  const wood = useDisposable(useMemo(() => new MeshStandardMaterial({ map: woodMap, roughness: 0.45 }), [woodMap]));

  const legs = legsOptions.find((option) => option.id === config.legs)!;
  const metal = useDisposable(
    useMemo(
      () => new MeshStandardMaterial({ color: legs.hex, metalness: legs.metalness, roughness: legs.roughness }),
      [legs],
    ),
  );
  const glide = useDisposable(useMemo(() => new MeshStandardMaterial({ color: "#111", roughness: 0.7 }), []));

  const legAngles = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5 + Math.PI / 5);

  return (
    <group>
      {/* Base: five-star legs, hub, column and seat plate */}
      <AssemblyPart step="base" from={[0, -0.6, 0]} runRef={runRef}>
        {legAngles.map((angle) => (
          <group key={angle} rotation={[0, angle - Math.PI / 2, 0]}>
            <mesh position={[0.25, 0.075, 0]} rotation={[0, 0, 0.1]} material={metal}>
              <boxGeometry args={[0.5, 0.035, 0.055]} />
            </mesh>
            <mesh position={[0.49, 0.025, 0]} material={glide}>
              <cylinderGeometry args={[0.03, 0.032, 0.035, 20]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.1, 0]} material={metal}>
          <cylinderGeometry args={[0.07, 0.085, 0.07, 32]} />
        </mesh>
        <mesh position={[0, 0.25, 0]} material={metal}>
          <cylinderGeometry args={[0.032, 0.036, 0.26, 24]} />
        </mesh>
        <mesh position={[0, 0.385, 0]} material={metal}>
          <cylinderGeometry args={[0.13, 0.13, 0.025, 32]} />
        </mesh>
      </AssemblyPart>

      {/* Bent-wood shell: seat pan, arms, back and headrest panels */}
      <AssemblyPart step="shell" from={[-0.9, 0.5, 0]} runRef={runRef}>
        <RoundedBox args={[0.98, 0.1, 0.9]} radius={0.04} smoothness={4} position={[0, 0.45, 0]} material={wood} />
        {[-1, 1].map((side) => (
          <RoundedBox
            key={side}
            args={[0.08, 0.24, 0.78]}
            radius={0.035}
            smoothness={4}
            position={[side * 0.47, 0.57, 0.02]}
            material={wood}
          />
        ))}
        <RoundedBox
          args={[0.98, 0.64, 0.08]}
          radius={0.035}
          smoothness={4}
          position={[0, 0.87, -0.44]}
          rotation={[BACK_TILT, 0, 0]}
          material={wood}
        />
        <RoundedBox
          args={[0.86, 0.34, 0.07]}
          radius={0.03}
          smoothness={4}
          position={[0, 1.37, -0.56]}
          rotation={[BACK_TILT, 0, 0]}
          material={wood}
        />
        {/* Metal spine joining back and headrest */}
        <mesh position={[0, 1.2, -0.61]} rotation={[BACK_TILT, 0, 0]} material={metal}>
          <boxGeometry args={[0.07, 0.34, 0.025]} />
        </mesh>
      </AssemblyPart>

      {/* Seat cushion and arm pads */}
      <AssemblyPart step="seat" from={[0, 0.9, 0.4]} runRef={runRef}>
        <group position={[0, 0.585, 0.03]}>
          <RoundedBox args={[0.84, 0.17, 0.82]} radius={0.075} smoothness={6} material={upholstery} />
          <group rotation={[-Math.PI / 2, 0, 0]}>
            <Buttons xs={[-0.2, 0.2]} ys={[-0.18, 0.18]} z={0.083} material={buttons} />
          </group>
        </group>
        {[-1, 1].map((side) => (
          <RoundedBox
            key={side}
            args={[0.14, 0.08, 0.62]}
            radius={0.035}
            smoothness={5}
            position={[side * 0.465, 0.715, 0.06]}
            material={upholstery}
          />
        ))}
      </AssemblyPart>

      {/* Back and head cushions */}
      <AssemblyPart step="cushions" from={[0, 1.1, -0.2]} runRef={runRef}>
        <group position={[0, 0.93, -0.31]} rotation={[BACK_TILT, 0, 0]}>
          <RoundedBox args={[0.84, 0.6, 0.16]} radius={0.07} smoothness={6} material={upholstery} />
          <Buttons xs={[-0.2, 0.2]} ys={[-0.14, 0.14]} z={0.078} material={buttons} />
        </group>
        <group position={[0, 1.39, -0.455]} rotation={[BACK_TILT, 0, 0]}>
          <RoundedBox args={[0.78, 0.3, 0.15]} radius={0.065} smoothness={6} material={upholstery} />
          <Buttons xs={[-0.18, 0.18]} ys={[0]} z={0.073} material={buttons} />
        </group>
      </AssemblyPart>
    </group>
  );
}

/** Eases the chair toward the externally driven yaw each frame. */
function YawGroup({ yawRef, children }: { yawRef?: RefObject<number>; children: ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame(() => {
    if (!ref.current || !yawRef) return;
    ref.current.rotation.y += (yawRef.current - ref.current.rotation.y) * 0.12;
  });
  return <group ref={ref}>{children}</group>;
}

function Scene({ config, assemblyRun, animate, onRunStart, autoRotate: idleRotate = animate, yawRef }: Props) {
  const runRef = useRef<RunClock>({ pending: animate, start: null, onStart: onRunStart });
  useEffect(() => {
    runRef.current.onStart = onRunStart;
  }, [onRunStart]);

  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (animate) runRef.current.pending = true;
  }, [assemblyRun, animate]);

  // Auto-rotate until the visitor drags; resume after a pause.
  const [autoRotate, setAutoRotate] = useState(idleRotate);
  const resumeTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <directionalLight position={[-4, 2, -2]} intensity={0.4} color="#ffe9d6" />
      <Environment resolution={256}>
        <Lightformer intensity={2} position={[0, 4, 2]} scale={[6, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={1.2} position={[-4, 1.5, 1]} scale={[3, 3, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={0.8} position={[4, 1, -1]} scale={[3, 2, 1]} rotation-y={-Math.PI / 2} color="#fff1e0" />
      </Environment>

      <YawGroup yawRef={yawRef}>
        <Chair config={config} runRef={runRef} />
      </YawGroup>

      <ContactShadows position={[0, 0.001, 0]} scale={3.2} blur={2.4} opacity={0.45} far={1.6} />

      <OrbitControls
        makeDefault
        target={[0, 0.8, 0]}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={autoRotate}
        autoRotateSpeed={0.9}
        onStart={() => {
          window.clearTimeout(resumeTimer.current);
          setAutoRotate(false);
        }}
        onEnd={() => {
          if (!idleRotate) return;
          resumeTimer.current = window.setTimeout(() => setAutoRotate(true), 4000);
        }}
      />
      <AllowPageScroll />
    </>
  );
}

export default function ChairScene({ active = true, cameraPosition = [2.25, 1.55, 3.4], ...props }: Props) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: cameraPosition, fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", cursor: "grab" }}
      aria-label="Interactive 3D lounge chair. Drag to rotate."
    >
      <Scene {...props} />
    </Canvas>
  );
}

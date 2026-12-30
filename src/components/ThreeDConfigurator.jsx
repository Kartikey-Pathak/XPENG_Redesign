"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ArrowRight, RotateCcw, Sun, Compass, Eye } from "lucide-react";
import { PAINT_FINISHES, XPENG_MODELS } from "@/data/xpengModels";
import XpengVehicleMesh from "./XpengVehicleMesh";
import WritingText from "./WritingText";

const CAMERA_PRESETS = [
  { id: "hero", label: "3/4 View", pos: [-4.6, 1.85, 4.7] },
  { id: "side", label: "Profile", pos: [0, 1.15, 6.2] },
  { id: "front", label: "Front", pos: [-5.6, 1.35, 0.2] },
  { id: "top", label: "Overhead", pos: [-2.2, 5.1, 2.8] },
];

function CameraRig({ presetPos, cancelSignal }) {
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3(...presetPos));
  const animating = useRef(false);

  useEffect(() => {
    targetVec.current.set(...presetPos);
    animating.current = true;
  }, [presetPos]);

  useEffect(() => {
    if (cancelSignal > 0) {
      animating.current = false;
    }
  }, [cancelSignal]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    camera.position.lerp(targetVec.current, Math.min(1, delta * 4.5));
    camera.lookAt(0, 0.72, 0);
    if (camera.position.distanceTo(targetVec.current) < 0.04) {
      animating.current = false;
    }
  });

  return null;
}

export default function ThreeDConfigurator({
  selectedModelId,
  onSelectModel,
  onOpenTestDrive,
}) {
  const activeModel =
    XPENG_MODELS.find((m) => m.id === selectedModelId) || XPENG_MODELS[0];

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedPaint, setSelectedPaint] = useState(PAINT_FINISHES[0]);
  const [cameraPreset, setCameraPreset] = useState(CAMERA_PRESETS[0]);
  const [lightsOn, setLightsOn] = useState(true);
  const [isSpinning, setIsSpinning] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [cancelSignal, setCancelSignal] = useState(0);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    const match = PAINT_FINISHES.find(
      (p) => p.hex.toLowerCase() === activeModel.defaultColor.toLowerCase()
    );
    if (match) setSelectedPaint(match);
  }, [activeModel.id, activeModel.defaultColor]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="studio-3d"
      ref={sectionRef}
      className="perf-section relative bg-[#0c0d0f] py-16 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/10 pb-6 sm:pb-8">
          <div>
            <WritingText
              as="p"
              mode="chars"
              trigger="scroll"
              stagger={0.02}
              text="Bespoke 3D Studio"
              className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#b89b5e]"
            />
            <h2 className="mt-1.5 font-display text-3xl sm:text-6xl font-bold uppercase tracking-tight text-white">
              <WritingText
                key={`cfg-${activeModel.code}`}
                as="span"
                mode="words"
                trigger="mount"
                text={`CONFIGURE YOUR ${activeModel.code}`}
              />
            </h2>
          </div>

          <div className="flex w-full sm:w-auto items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {CAMERA_PRESETS.map((preset) => {
              const active = cameraPreset.id === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setCameraPreset(preset);
                    setAutoRotate(false);
                  }}
                  className={`btn-sweep ${
                    active ? "btn-sweep-gold border-[#b89b5e] bg-[#b89b5e]/15 text-[#b89b5e]" : "btn-sweep-white border-white/15 bg-white/[0.02] text-white/70"
                  } shrink-0 flex items-center gap-1.5 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] border`}
                >
                  <Eye className="h-3 w-3" />
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 grid gap-6 lg:grid-cols-12">
          {/* 3D Canvas appears first on mobile for immediate interaction */}
          <div className="order-1 lg:order-2 lg:col-span-8 relative h-[300px] sm:h-[480px] lg:h-[580px] overflow-hidden border border-white/12 bg-gradient-to-b from-[#13151a] via-[#0c0d10] to-[#08090b]">
            <div className="pointer-events-none absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-10 flex items-center justify-between text-[10px] sm:text-[11px] text-white/75">
              <span className="border border-white/15 bg-black/55 px-3 py-1 uppercase tracking-[0.16em]">
                Drag To Rotate 360°
              </span>
              <span className="hidden sm:inline-block border border-white/15 bg-black/55 px-3 py-1 uppercase tracking-[0.16em]">
                {activeModel.specs.architecture}
              </span>
            </div>

            <Suspense
              fallback={
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0b0c0f]">
                  <div className="h-[1px] w-36 overflow-hidden bg-white/10">
                    <div className="studio-loader-bar h-full w-1/2 bg-[#b89b5e]" />
                  </div>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/50">
                    Preparing 3D Studio
                  </p>
                </div>
              }
            >
              <Canvas
                frameloop={inView ? "always" : "never"}
                dpr={isMobile ? [1, 1.25] : [1, 1.5]}
                camera={{ position: [-4.6, 1.85, 4.7], fov: isMobile ? 42 : 38 }}
                gl={{ antialias: true, powerPreference: "high-performance" }}
                onCreated={() => {
                  requestAnimationFrame(() => setCanvasReady(true));
                }}
              >
                <color attach="background" args={["#0b0c0f"]} />
                <fog attach="fog" args={["#0b0c0f", 10, 24]} />

                <ambientLight intensity={0.5} />
                <directionalLight position={[-5, 8, 5]} intensity={1.9} color="#fffcf5" />
                <directionalLight position={[6, 5, -4]} intensity={1.2} color="#dce7f5" />

                <Environment frames={1} resolution={64}>
                  <group rotation={[-Math.PI / 3, 0, 1]}>
                    <Lightformer
                      form="rect"
                      intensity={3}
                      position={[0, 5, -9]}
                      scale={[10, 5, 1]}
                      color="#ffffff"
                    />
                    <Lightformer
                      form="rect"
                      intensity={1.8}
                      position={[-6, 3, 4]}
                      rotation-y={Math.PI / 2}
                      scale={[8, 2, 1]}
                      color="#e8eef7"
                    />
                    <Lightformer
                      form="ring"
                      intensity={1.5}
                      position={[6, 4, 2]}
                      rotation-y={-Math.PI / 2}
                      scale={[4, 4, 1]}
                      color="#f3ead3"
                    />
                  </group>
                </Environment>

                <XpengVehicleMesh
                  bodyType={activeModel.bodyType}
                  paint={selectedPaint}
                  lightsOn={lightsOn}
                  isSpinning={isSpinning}
                />

                <ContactShadows
                  frames={1}
                  resolution={256}
                  position={[0, 0.01, 0]}
                  opacity={0.7}
                  scale={11}
                  blur={2}
                  far={4}
                />

                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
                  <circleGeometry args={[3.4, 48]} />
                  <meshStandardMaterial color="#111317" roughness={0.35} metalness={0.55} />
                </mesh>
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
                  <ringGeometry args={[3.38, 3.41, 48]} />
                  <meshBasicMaterial color="#b89b5e" transparent opacity={0.4} />
                </mesh>

                <CameraRig presetPos={cameraPreset.pos} cancelSignal={cancelSignal} />
                <OrbitControls
                  enablePan={false}
                  enableZoom={!isMobile}
                  enableDamping
                  dampingFactor={0.075}
                  rotateSpeed={isMobile ? 0.7 : 0.85}
                  minDistance={3.4}
                  maxDistance={9.2}
                  maxPolarAngle={Math.PI / 2 - 0.06}
                  minPolarAngle={0.22}
                  autoRotate={autoRotate}
                  autoRotateSpeed={0.65}
                  target={[0, 0.72, 0]}
                  onStart={() => setCancelSignal((c) => c + 1)}
                />
              </Canvas>
            </Suspense>

            {/* Subtle Luxury Loader Overlay until first WebGL frame is ready */}
            <div
              className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0b0c0f] transition-opacity duration-500 ${
                canvasReady ? "opacity-0" : "opacity-100"
              }`}
              aria-hidden={canvasReady}
            >
              <div className="h-7 w-7 rounded-full border border-white/15 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b89b5e]" />
              </div>
              <div className="mt-4 h-[1px] w-36 overflow-hidden bg-white/10">
                <div className="studio-loader-bar h-full w-1/2 bg-[#b89b5e]" />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-white/50">
                Loading {activeModel.code} 3D Studio
              </p>
            </div>

            <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-10 flex items-center justify-between text-[11px] sm:text-xs">
              <span className="bg-black/65 border border-white/10 px-3 py-1.5 text-white/85">
                {activeModel.name} — {selectedPaint.name}
              </span>
              <span className="bg-black/65 border border-white/10 px-3 py-1.5 text-[#b89b5e]">
                {activeModel.priceUae}
              </span>
            </div>
          </div>

          {/* Left Controls Rail */}
          <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col justify-between gap-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-white/45 mb-2.5">
                Select Model
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                {XPENG_MODELS.map((model) => {
                  const active = model.id === activeModel.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => onSelectModel(model.id)}
                      className={`btn-sweep btn-sweep-soft flex items-center justify-between px-4 py-3 text-left ${
                        active
                          ? "clip-chamfer border border-white/60 bg-white/[0.08] text-white"
                          : "border border-white/10 bg-white/[0.015] text-white/60 hover:text-white"
                      }`}
                    >
                      <div>
                        <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide">
                          {model.name}
                        </span>
                        <p className="text-[11px] text-white/50 hidden sm:block">
                          {model.category} • {model.specs.range}
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-widest ${
                          active ? "text-[#b89b5e]" : "text-white/30"
                        }`}
                      >
                        {model.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.02] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.24em] text-white/50">
                  Exterior Paint
                </span>
                <span className="text-xs font-medium text-[#b89b5e]">
                  {selectedPaint.name}
                </span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-3">
                {PAINT_FINISHES.map((paint) => {
                  const active = paint.id === selectedPaint.id;
                  return (
                    <button
                      key={paint.id}
                      type="button"
                      onClick={() => setSelectedPaint(paint)}
                      aria-label={paint.name}
                      className={`tactile h-9 w-9 rounded-full border-2 ${
                        active
                          ? "scale-110 border-[#b89b5e] ring-2 ring-[#b89b5e]/40"
                          : "border-white/25 hover:scale-105"
                      }`}
                      style={{ backgroundColor: paint.hex }}
                    />
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setLightsOn((l) => !l)}
                  className={`btn-sweep btn-sweep-soft flex flex-col items-center gap-1 border px-2 py-2.5 text-[10px] uppercase tracking-wider ${
                    lightsOn
                      ? "border-[#b89b5e]/60 bg-[#b89b5e]/10 text-[#b89b5e]"
                      : "border-white/10 text-white/55"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  Lighting
                </button>
                <button
                  type="button"
                  onClick={() => setIsSpinning((s) => !s)}
                  className={`btn-sweep btn-sweep-soft flex flex-col items-center gap-1 border px-2 py-2.5 text-[10px] uppercase tracking-wider ${
                    isSpinning
                      ? "border-[#b89b5e]/60 bg-[#b89b5e]/10 text-[#b89b5e]"
                      : "border-white/10 text-white/55"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  Motion
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  className={`btn-sweep btn-sweep-soft flex flex-col items-center gap-1 border px-2 py-2.5 text-[10px] uppercase tracking-wider ${
                    autoRotate
                      ? "border-white/50 bg-white/10 text-white"
                      : "border-white/10 text-white/55"
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Turntable
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenTestDrive}
              className="btn-sweep btn-sweep-white group flex items-center justify-center gap-2.5 bg-[#b89b5e] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-black"
            >
              <span>Request This Specification</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

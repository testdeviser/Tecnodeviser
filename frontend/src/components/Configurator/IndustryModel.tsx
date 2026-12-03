import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import AllowPageScroll from "./AllowPageScroll";
import { Bounds, Center, ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import type { Material, Mesh, Object3D } from "three";

// Live 3D product for the Industries section. Loads a glTF model and switches its
// KHR_materials_variants colourway by name (same approach as three.js' variants example).

type VariantMapping = { material: number; variants: number[] };
type VariantExtension = { mappings?: VariantMapping[] };

function Model({ url, variant }: { url: string; variant: string }) {
  const gltf = useGLTF(url);

  useEffect(() => {
    const names: { name: string }[] = gltf.userData?.gltfExtensions?.KHR_materials_variants?.variants ?? [];
    const index = names.findIndex((v) => v.name.toLowerCase() === variant.toLowerCase());
    if (index < 0) return;
    let cancelled = false;
    gltf.scene.traverse((object: Object3D) => {
      const mesh = object as Mesh;
      const ext: VariantExtension | undefined = mesh.userData?.gltfExtensions?.KHR_materials_variants;
      if (!mesh.isMesh || !ext?.mappings) return;
      // Remember the default material once, so variants without a mapping fall back to it.
      if (!mesh.userData.defaultMaterial) mesh.userData.defaultMaterial = mesh.material;
      const mapping = ext.mappings.find((m) => m.variants.includes(index));
      if (!mapping) {
        mesh.material = mesh.userData.defaultMaterial as Material;
        return;
      }
      gltf.parser.getDependency("material", mapping.material).then((material: Material) => {
        if (!cancelled) mesh.material = material;
      });
    });
    return () => {
      cancelled = true;
    };
  }, [gltf, variant]);

  return <primitive object={gltf.scene} />;
}

export default function IndustryModel({ url, variant, active }: { url: string; variant: string; active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0.6, 3], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      aria-label="Interactive 3D product. Drag to rotate."
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 3]} intensity={1.2} />
      <Environment resolution={256}>
        <Lightformer intensity={2} position={[0, 4, 2]} scale={[6, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={1.2} position={[-4, 1.5, 1]} scale={[3, 3, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={0.8} position={[4, 1, -1]} scale={[3, 2, 1]} rotation-y={-Math.PI / 2} color="#fff1e0" />
      </Environment>
      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.15}>
          <Center top>
            <Model url={url} variant={variant} />
          </Center>
        </Bounds>
        <ContactShadows position={[0, 0.001, 0]} scale={6} blur={2.4} opacity={0.35} far={2} />
      </Suspense>
      <OrbitControls makeDefault enablePan={false} enableZoom={false} autoRotate={active} autoRotateSpeed={0.8} />
      <AllowPageScroll />
    </Canvas>
  );
}

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

// OrbitControls sets `touch-action: none` on the canvas, so on phones a swipe
// that starts on a 3D model never scrolls the page. Switching it to `pan-y`
// lets vertical swipes scroll the page while horizontal drags still rotate
// the model. Place it inside <Canvas>, after <OrbitControls makeDefault />.
export default function AllowPageScroll() {
  const controls = useThree((state) => state.controls);
  const connected = useThree((state) => state.events.connected) as HTMLElement | undefined;
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    const targets = [canvas, connected].filter(Boolean) as HTMLElement[];
    targets.forEach((el) => (el.style.touchAction = "pan-y"));
  }, [controls, connected, canvas]);

  return null;
}

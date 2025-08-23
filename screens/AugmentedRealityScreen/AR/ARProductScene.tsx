import React, { useRef, useState } from "react";

import {
  ViroAmbientLight,
  ViroARCamera,
  ViroARScene, ViroCamera, ViroTrackingStateConstants
} from "@reactvision/react-viro";
import { ARProductCard } from "./ARProductCard";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

interface ARProductSceneProps {
  onReady: () => void;
}

export const ARProductScene = React.memo(({ onReady }: ARProductSceneProps) => {
  const [ready, setReady] = useState<boolean>(false);

  const { selectedProduct } = useSelectedProductContext()

  const sceneRef = useRef<ViroARScene | null>(null);

  const onInitialized = (state: number) => {
    if (state === ViroTrackingStateConstants.TRACKING_NORMAL) {
      setReady(true);
      onReady();
    }
  };

  return (
    <ViroARScene
      ref={sceneRef}
      onTrackingUpdated={onInitialized}
      onCameraTransformUpdate={(camera) => { }}
    >
      <ViroAmbientLight color="#FFFFFF" intensity={250} />

      {/* <ViroARCamera position={[0, 0, 0]} active={true} /> */}
      <ViroARCamera />

      {ready && selectedProduct && <ARProductCard product={selectedProduct} />}
    </ViroARScene>
  );
});
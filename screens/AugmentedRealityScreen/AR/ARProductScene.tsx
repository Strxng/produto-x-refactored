import React, { useState } from "react";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

import {
  ViroARScene,
  ViroText,
  ViroTrackingStateConstants
} from "@reactvision/react-viro";
import { ARProductCard } from "./ARProductCard";

interface ARProductSceneProps {
  onReady: () => void;
}

export const ARProductScene = React.memo(({ onReady }: ARProductSceneProps) => {
  const [ready, setReady] = useState<boolean>(false);

  const { selectedProduct } = useSelectedProductContext()

  const onInitialized = (state: number) => {
    if (state === ViroTrackingStateConstants.TRACKING_NORMAL) {
      setReady(true);
      onReady();
    }
  };

  return (
    <ViroARScene
      onTrackingUpdated={onInitialized}
      onCameraTransformUpdate={(camera) => { }}
    >
      <ViroText text="Testando" position={[0, 0, -0.2]} />

      {ready && selectedProduct && <ARProductCard product={selectedProduct} />}
    </ViroARScene>
  );
});
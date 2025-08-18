import { ViroAmbientLight, ViroARScene, ViroTrackingStateConstants } from "@reactvision/react-viro";
import React, { useMemo, useRef, useState } from "react";

interface ARProductSceneProps {
  onReady: () => void;
}

export const ARProductScene = React.memo(({ onReady }: ARProductSceneProps) => {
  const [ready, setReady] = useState<boolean>(false);

  const sceneRef = useRef<ViroARScene | null>(null);

  const distance = useMemo(() => {
    return 3
  }, []);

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

      {/* {ready && <ProductArCard product={selectedProduct!} />} */}
    </ViroARScene>
  );
});
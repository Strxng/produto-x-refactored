import { memo, useMemo, useState } from "react";
import { ARProductCard } from "./ARProductCard";
import { useLocalSearchParams } from "expo-router";
import { useWorldAlignment } from "../hooks/useWorldAlignment";
import { ICameraTransform } from "@/interfaces/CameraTransform";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

import {
  ViroNode,
  ViroText,
  ViroARScene,
  ViroAmbientLight,
  ViroTrackingStateConstants,
} from "@reactvision/react-viro";

interface ARProductSceneProps {
  onReady: () => void;
}

export const ARProductScene = memo(({ onReady }: ARProductSceneProps) => {
  const [ready, setReady] = useState<boolean>(false);

  const { selectedProduct } = useSelectedProductContext()

  const params = useLocalSearchParams()

  const cameraTransform = useMemo((): ICameraTransform => {
    return JSON.parse(params.cameraTransform as string)
  }, [])

  const { onCameraTransformUpdate, worldRef } = useWorldAlignment(cameraTransform)

  const onInitialized = (state: number) => {
    if (state === ViroTrackingStateConstants.TRACKING_NORMAL) {
      setReady(true);
      onReady();
    }
  };

  return (
    <ViroARScene
      onTrackingUpdated={onInitialized}
      onCameraTransformUpdate={onCameraTransformUpdate}
    >
      <ViroNode ref={worldRef}>
        <ViroAmbientLight color="#ffffff" intensity={200} />
        {ready && selectedProduct && <ARProductCard />}
      </ViroNode>
    </ViroARScene>
  );
});
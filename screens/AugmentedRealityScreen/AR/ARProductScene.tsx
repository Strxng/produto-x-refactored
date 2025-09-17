import { ARProductCard } from "./ARProductCard";
import { useLocalSearchParams } from "expo-router";
import { memo, useEffect, useMemo, useState } from "react";
import { useWorldAlignment } from "../hooks/useWorldAlignment";
import { ICameraTransform } from "@/interfaces/CameraTransform";
import { useUserPositionContext } from "@/contexts/UserPositionContext";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

import {
  ViroNode,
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
  const { userPositionRef } = useUserPositionContext()

  const params = useLocalSearchParams()

  const cameraTransform = useMemo((): ICameraTransform => {
    return JSON.parse(params.cameraTransform as string)
  }, [])

  const {
    onCameraTransformUpdate,
    userPosition,
    worldRef,
  } = useWorldAlignment(cameraTransform)

  const onInitialized = (state: number) => {
    if (state === ViroTrackingStateConstants.TRACKING_NORMAL) {
      setReady(true);
      onReady();
    }
  };

  useEffect(() => {
    if (userPosition) {
      userPositionRef.current = userPosition
    }
  }, [userPosition])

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
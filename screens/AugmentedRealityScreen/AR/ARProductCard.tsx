import { useMemo } from "react";
import { Position } from "@/types/position";
import { calculateScale } from "../utils/calculateScale";
import { calculateDistance } from "../utils/calculateDistance";
import { ViroFlexView, ViroImage } from "@reactvision/react-viro";
import { useUserPositionObserver } from "@/contexts/UserPositionContext";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";
import { ViroScale } from "@reactvision/react-viro/dist/components/Types/ViroUtils";
import { useAugmentedRealityContext } from "@/contexts/AgumentedRealityContext";

export const ARProductCard = () => {
  const { selectedProduct, selectedProductCardImage } = useSelectedProductContext()
  const { analyzing } = useAugmentedRealityContext()

  const userPosition = useUserPositionObserver({
    interval: 100
  })

  const distance = useMemo(() => {
    if (!selectedProduct) return 0

    const productPosition: Position = [
      selectedProduct.coord_x,
      selectedProduct.coord_y,
      selectedProduct.coord_z
    ]

    return calculateDistance(userPosition, productPosition)
  }, [userPosition, selectedProduct])

  const scale = useMemo((): ViroScale => {
    const scaleNumber = calculateScale(distance)
    return [scaleNumber, scaleNumber, scaleNumber]
  }, [selectedProduct, userPosition, distance]);

  const cardToDisplay = useMemo(() => {
    return `data:image/png;base64,${selectedProductCardImage}`
  }, [selectedProductCardImage, selectedProduct])

  if (!selectedProduct) return null

  if (analyzing) return null

  return (
    <ViroFlexView
      position={[selectedProduct.coord_x, selectedProduct.coord_y, selectedProduct.coord_z]}
      transformBehaviors={"billboard"}
    >
      <ViroImage source={{ uri: cardToDisplay }} height={0.3} width={0.23} scale={scale} />
    </ViroFlexView>
  );
};
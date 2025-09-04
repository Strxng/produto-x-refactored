import { useMemo } from "react";
import { Position } from "@/types/position";
import { calculateScale } from "../utils/calculateScale";
import { calculateDistance } from "../utils/calculateDistance";
import { ViroFlexView, ViroImage } from "@reactvision/react-viro";
import { useUserPositionObserver } from "@/contexts/UserPositionContext";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";
import { ViroScale } from "@reactvision/react-viro/dist/components/Types/ViroUtils";

export const ARProductCard = () => {
  const { selectedProduct, selectedProductCardImage } = useSelectedProductContext()

  const userPosition = useUserPositionObserver({
    interval: 100
  })

  const scale = useMemo((): ViroScale => {
    if (!selectedProduct) return [1, 1, 1]

    const productPosition: Position = [
      selectedProduct.coord_x,
      selectedProduct.coord_y,
      selectedProduct.coord_z
    ]

    const distance = calculateDistance(userPosition, productPosition)

    const scaleNumber = calculateScale(distance)

    return [scaleNumber, scaleNumber, scaleNumber]
  }, [selectedProduct, userPosition]);

  const cardToDisplay = useMemo(() => {
    return `data:image/png;base64,${selectedProductCardImage}`
  }, [selectedProductCardImage, selectedProduct])

  if (!selectedProduct) return null

  return (
    <ViroFlexView
      position={[selectedProduct.coord_x, selectedProduct.coord_y, selectedProduct.coord_z]}
      transformBehaviors={"billboard"}
    >
      <ViroImage source={{ uri: cardToDisplay }} height={0.3} width={0.23} scale={scale} />
    </ViroFlexView>
  );
};
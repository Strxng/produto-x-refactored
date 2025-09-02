import { useMemo } from "react";
import { ViroFlexView, ViroImage } from "@reactvision/react-viro";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";
import { ViroScale } from "@reactvision/react-viro/dist/components/Types/ViroUtils";

export const ARProductCard = () => {
  const { selectedProduct, selectedProductCardImage } = useSelectedProductContext()

  const scale = useMemo((): ViroScale => {
    return [1, 1, 1]
  }, []);

  const cardToDisplay = useMemo(() => {
    return `data:image/png;base64,${selectedProductCardImage}`
  }, [selectedProductCardImage, selectedProduct])

  return (
    <ViroFlexView
      position={[0.1, 1.3, 0]}
      transformBehaviors={"billboard"}
    >
      <ViroImage source={{ uri: cardToDisplay }} height={0.3} width={0.23} scale={scale} />
    </ViroFlexView>
  );
};
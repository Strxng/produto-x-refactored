import { useModalState } from "@/hooks";
import { useRef } from "react";
import { StyleSheet, View } from "react-native"
import { SearchProductModal } from "@/components";
import { ARProductScene } from "./AR/ARProductScene";
import { ViroARSceneNavigator } from "@reactvision/react-viro"
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

export const AugmentedRealityScreen = () => {
  const { setSelectedProduct } = useSelectedProductContext()

  const qrcodeScanModal = useModalState()
  const searchProductModal = useModalState()

  const ref = useRef<ViroARSceneNavigator>(null);
  const firstTime = useRef(true)

  return (
    <View style={styles.screen}>
      <ViroARSceneNavigator
        ref={ref}
        style={{ flex: 1 }}
        initialScene={{
          scene: () =>
            <ARProductScene
              onReady={() => {
                if (firstTime.current) {
                  qrcodeScanModal.open()
                  firstTime.current = false
                }
              }}
            />,
        }}
      />

      <SearchProductModal
        visible={searchProductModal.visible}
        onRequestClose={searchProductModal.close}
        onPressProduct={(product) => {
          setSelectedProduct(product)
          searchProductModal.close()
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    width: "100%",
    flex: 1,
  }
})
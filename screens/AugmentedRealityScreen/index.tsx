import { useModalState } from "@/hooks";
import { StyleSheet, View } from "react-native"
import { SearchProductModal } from "@/components";
import { ARProductScene } from "./AR/ARProductScene";
import { ViroARSceneNavigator } from "@reactvision/react-viro"
import { useFullLoadingContext } from "@/contexts/FullLoadingContext";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

export const AugmentedRealityScreen = () => {
  const { stopLoading } = useFullLoadingContext()
  const { setSelectedProduct } = useSelectedProductContext()

  const productsModal = useModalState()

  return (
    <View style={styles.screen}>
      <ViroARSceneNavigator
        style={styles.flex}
        initialScene={{
          scene: () =>
            <ARProductScene
              onReady={() => {
                stopLoading()
                setTimeout(() => {
                  productsModal.open()
                }, 300);
              }}
            />
        }}
      />

      <SearchProductModal
        visible={productsModal.visible}
        onRequestClose={productsModal.close}
        onPressProduct={(product) => {
          setSelectedProduct(product)
          productsModal.close()
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    width: "100%",
    flex: 1,
  },
  flex: {
    flex: 1,
  }
})
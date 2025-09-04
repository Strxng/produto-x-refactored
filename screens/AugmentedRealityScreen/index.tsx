import { useState } from "react";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native"
import { SearchProductModal } from "@/components";
import { ARProductScene } from "./AR/ARProductScene";
import { ViroARSceneNavigator } from "@reactvision/react-viro"
import { useFullLoadingContext } from "@/contexts/FullLoadingContext";
import { useHapticFeedback, useModalState, useMotionGuard } from "@/hooks";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

import { FarProductView } from "./components/FarProductView";

import Toast from "react-native-toast-message";

export const AugmentedRealityScreen = () => {
  const [ready, setReady] = useState<boolean>(false)

  const productsModal = useModalState()

  const { vibrate } = useHapticFeedback()
  const { stopLoading } = useFullLoadingContext()

  const {
    selectedProduct,
    setSelectedProduct,
    setSelectedProductCardImage
  } = useSelectedProductContext()

  useMotionGuard({
    enabled: !ready,
    onExcessiveMotion: () => {
      stopLoading()
      vibrate("medium")
      router.replace("/qrcode")
      Toast.show({
        type: "error",
        text1: "Inicialização incorreta",
        text2: "Não mova a câmera durante a inicialização"
      })
    }
  })

  return (
    <View style={styles.screen}>
      <ViroARSceneNavigator
        style={styles.flex}
        initialScene={{
          scene: () =>
            <ARProductScene
              onReady={() => {
                setReady(true)
                stopLoading()
                setTimeout(() => {
                  productsModal.open()
                }, 300);
              }}
            />
        }}
      />

      {selectedProduct && (
        <FarProductView
          onCancel={() => {
            setSelectedProduct(null)
            productsModal.open()
          }}
        />
      )}

      <SearchProductModal
        visible={productsModal.visible}
        onRequestClose={productsModal.close}
        onPressProduct={(product, productCardImage) => {
          setSelectedProductCardImage(productCardImage)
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
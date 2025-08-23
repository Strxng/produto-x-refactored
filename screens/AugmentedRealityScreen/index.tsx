import { useModalState } from "@/hooks";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native"
import { SearchProductModal } from "@/components";
import { ARProductScene } from "./AR/ARProductScene";
import { ViroARSceneNavigator } from "@reactvision/react-viro"
import { useCameraPermission } from "react-native-vision-camera";
import { DeniedPermissionView } from "./components/DeniedPermissionView";
import { WithoutPermissionView } from "./components/WithoutPermissionView";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

export const AugmentedRealityScreen = () => {
  const [denied, setDenied] = useState<boolean>(false)

  const { setSelectedProduct } = useSelectedProductContext()
  const { hasPermission, requestPermission } = useCameraPermission()

  const qrcodeScanModal = useModalState()
  const searchProductModal = useModalState()

  const ref = useRef<ViroARSceneNavigator>(null);
  const firstTime = useRef(true)

  if (denied) {
    return (
      <DeniedPermissionView />
    )
  }

  if (!hasPermission) {
    return (
      <WithoutPermissionView
        onPressPermissionButton={() => {
          requestPermission()
            .then((allowed) => setDenied(!allowed))
            .catch((err) => console.log(err))
        }}
      />
    )
  }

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
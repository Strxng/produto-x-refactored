import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native"
import { ARProductScene } from "./AR/ARProductScene";
import { ViroARSceneNavigator } from "@reactvision/react-viro"
import { useCameraPermission } from "react-native-vision-camera";
import { WithoutPermissionView } from "./components/WithoutPermissionView";
import { DeniedPermissionView } from "./components/DeniedPermissionView";

export const AugmentedRealityScreen = () => {
  const [denied, setDenied] = useState<boolean>(false)
  const { hasPermission, requestPermission } = useCameraPermission()

  const ref = useRef<ViroARSceneNavigator>(null);

  if (denied) {
    return (
      <DeniedPermissionView />
    )
  }

  if (!hasPermission) {
    return (
      <WithoutPermissionView
        onPressPermissionButton={() => {
          requestPermission().then((allowed) => setDenied(!allowed)).catch((err) => console.log(err))
        }}
      />
    )
  }

  return (
    <View style={styles.screen}>
      <ViroARSceneNavigator
        ref={ref}
        initialScene={{
          scene: () => <ARProductScene onReady={() => console.log("cena pronta")} />,
        }}
        style={{ flex: 1 }}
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
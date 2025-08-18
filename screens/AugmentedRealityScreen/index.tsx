import { useRef } from "react";
import { StyleSheet, View } from "react-native"
import { ARProductScene } from "./scenes/ARProductScene";
import { ViroARSceneNavigator } from "@reactvision/react-viro"

export const AugmentedRealityScreen = () => {
  const ref = useRef<ViroARSceneNavigator>(null);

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
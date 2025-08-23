import { StyleSheet } from "react-native"
import { ViroARScene, ViroARSceneNavigator, ViroNode, ViroText } from "@reactvision/react-viro"
import { ARProductScene } from "./AR/ARProductScene";
import { useFullLoadingContext } from "@/contexts/FullLoadingContext";

function FirstScene() {
  return (
    <ViroARScene>
      <ViroNode>
        <ViroText
          text="Hello World"
          position={[1, 0, -0.5]}
          width={0.2}
          height={0.2}
        />
      </ViroNode>
    </ViroARScene>
  );
}

export const AugmentedRealityScreen = () => {
  const { stopLoading } = useFullLoadingContext()

  return (
    <ViroARSceneNavigator
      style={{ flex: 1 }}
      initialScene={{ scene: () => <ARProductScene onReady={stopLoading} /> }}
    />
  )
}

const styles = StyleSheet.create({
  screen: {
    width: "100%",
    flex: 1,
  }
})
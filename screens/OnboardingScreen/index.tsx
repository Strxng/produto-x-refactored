import { useState } from "react"
import { router } from "expo-router"
import { Button } from "@/components"
import { StyleSheet, View } from "react-native"
import { useConfigsContext } from "@/contexts/ConfigsContext"
import { useCameraPermission } from "react-native-vision-camera"
import { DeniedPermissionView } from "./components/DeniedPermissionView"
import { WithoutPermissionView } from "./components/WithoutPermissionView"

export const OnboardingScreen = () => {
  const [denied, setDenied] = useState<boolean>(false)

  const { hasPermission, requestPermission } = useCameraPermission()
  const { setCalibrating } = useConfigsContext()

  if (denied) {
    return <DeniedPermissionView />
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
      <Button
        text={"Encontrar produtos"}
        onPress={() => {
          router.replace("/qrcode")
        }}
      />
      <Button
        color="mutted"
        text={"Calibrar produtos"}
        onPress={() => {
          setCalibrating(true)
          router.replace("/qrcode")
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    padding: 40,
    gap: 20,
    flex: 1,
  }
})
import { useRef } from "react"
import { StyleSheet, View } from "react-native"
import { QRCodeSquareView } from "./components/QRCodeSquareView"
import { Camera, useCameraDevice, useCodeScanner } from "react-native-vision-camera"

export const QRCodeScreen = () => {
  const scanEnabled = useRef(true)

  const device = useCameraDevice("back")

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: (codes) => {
      if (codes.at(0)?.value && scanEnabled.current) {
        console.log("deu")
      }
    }
  })

  if (!device) return null

  return (
    <View style={styles.screen}>
      <Camera
        device={device}
        isActive={true}
        style={styles.camera}
        codeScanner={codeScanner}
      />
      <QRCodeSquareView />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  camera: {
    flex: 1,
    width: "100%",
  }
})
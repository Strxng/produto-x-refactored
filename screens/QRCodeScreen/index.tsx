import { router } from "expo-router"
import { StyleSheet, View } from "react-native"
import { useConfigsContext } from "@/contexts/ConfigsContext"
import { useQRCodeValidator } from "./hooks/useQRCodeValidator"
import { QRCodeSquareView } from "./components/QRCodeSquareView"
import { useFullLoadingContext } from "@/contexts/FullLoadingContext"
import { Camera, useCameraDevice, useCodeScanner } from "react-native-vision-camera"

export const QRCodeScreen = () => {
  const { startLoading } = useFullLoadingContext()
  const { calibrating } = useConfigsContext()

  const { scanEnabled, onQrCodeScanned } = useQRCodeValidator({
    onScanCorrectly: (cameraTransform) => {
      startLoading("Inicializando a Realidade Aumentada\nNão mova a câmera")
      router.replace({
        pathname: calibrating ? "/calibrate" : "/augmented-reality",
        params: {
          cameraTransform: JSON.stringify(cameraTransform)
        }
      })
    }
  })

  const device = useCameraDevice("back")

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: (codes, frame) => {
      if (scanEnabled.current) {
        onQrCodeScanned(codes, frame)
      }
    },
  })

  if (!device) return null

  return (
    <View style={styles.screen} >
      <Camera
        device={device}
        isActive={true}
        style={styles.camera}
        codeScanner={codeScanner}
        outputOrientation="device"
        resizeMode="cover"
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
    backgroundColor: "black"
  },
  camera: {
    flex: 1,
    width: "100%",
  },
})
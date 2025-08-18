import { Alert, Modal, StyleSheet } from "react-native"
import { FullLoadingModal } from "../FullLoadingModal"
import { useQRCodeScannerModalContext } from "@/contexts"
import { useCallback, useEffect, useRef, useState } from "react"
import { QRCodeSquareView } from "./components/QRCodeSquareView"

import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner
} from "react-native-vision-camera"

export const QRCodeScannerModal = () => {
  const [loading, setLoading] = useState<boolean>(false)

  const { visible } = useQRCodeScannerModalContext()
  const { hasPermission, requestPermission } = useCameraPermission()

  const device = useCameraDevice('back')
  const scanEnabled = useRef(true)

  const verifyCode = useCallback((code: string) => {
    scanEnabled.current = false
    setLoading(true)

    const [key, coords] = code.split("-")
    const [x, y, z] = coords.split(",").map(Number);

    if (key !== "produtox:camera") {
      setLoading(false)
      Alert.alert(
        "QRCode inválido",
        "O QRCode é inválido, por favor, tente novamente",
        [{
          onPress: () => scanEnabled.current = true
        }]
      )
      return
    }

    console.log({
      key,
      x,
      y,
      z
    })

    setTimeout(() => {
      scanEnabled.current = true
      setLoading(false)
    }, 3000);
  }, [])

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: (codes) => {
      if (codes.at(0)?.value && scanEnabled.current) {
        verifyCode(codes.at(0)!.value!)
      }
    }
  })

  useEffect(() => {
    if (!hasPermission) {
      requestPermission()
    }
  }, [])

  return (
    <Modal transparent visible={visible} >
      {device &&
        (
          <Camera
            device={device}
            isActive={true}
            style={styles.camera}
            codeScanner={codeScanner}
          />
        )
      }

      <QRCodeSquareView />

      <FullLoadingModal visible={loading} message="Ativando câmera" />
    </Modal >
  )
}

const styles = StyleSheet.create({
  camera: { ...StyleSheet.absoluteFillObject, backgroundColor: "black" },
})
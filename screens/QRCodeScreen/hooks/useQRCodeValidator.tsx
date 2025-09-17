import { useCallback, useRef } from "react"
import { Alert, useWindowDimensions } from "react-native";
import { ICameraTransform } from "@/interfaces/CameraTransform"
import { Code, CodeScannerFrame, Point } from "react-native-vision-camera"

const BOX_SIZE = 250

const VALID_QRCODE_KEY = "produtox-camera"

interface IQRCodeValidorParams {
  onScanCorrectly: (cameraTransform: ICameraTransform) => void
}

export const useQRCodeValidator = ({ onScanCorrectly }: IQRCodeValidorParams) => {
  const scanEnabled = useRef(true)

  const window = useWindowDimensions()

  const isCloseEnough = (p1: Point, p2: Point, tolerance: number): boolean => {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist <= tolerance;
  }

  const isInsideSquare = (code: Code, frame: CodeScannerFrame): boolean => {
    if (!code.corners) return false

    const screenWidth = window.width;
    const screenHeight = window.height;

    const frameWidth = Math.min(frame.width, frame.height);
    const frameHeight = Math.max(frame.width, frame.height);

    const scale = Math.max(
      screenWidth / frameWidth,
      screenHeight / frameHeight,
    );

    const displayWidth = frameWidth * scale;
    const displayHeight = frameHeight * scale;
    const offsetX = (screenWidth - displayWidth) / 2;
    const offsetY = (screenHeight - displayHeight) / 2;


    const screenPoints = code.corners.map((point) => ({
      y: point.x * scale + offsetX + 45,
      x: point.y * scale + offsetY - 45,
    }));

    const sum = screenPoints.reduce(
      (acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }),
      { x: 0, y: 0 }
    );

    const [p2, p3] = screenPoints

    const qrcodeHeight = p3.y - p2.y

    const qrcodeMiddlePoints = {
      x: sum.x / screenPoints.length,
      y: sum.y / screenPoints.length,
    }

    const screenMiddlePoints = {
      x: screenWidth / 2,
      y: screenHeight / 2
    }

    const isCloseToCenter = isCloseEnough(qrcodeMiddlePoints, screenMiddlePoints, 20)
    const isCloseToSize = qrcodeHeight > BOX_SIZE - 20 && qrcodeHeight < BOX_SIZE

    if (isCloseToCenter && isCloseToSize) {
      return true
    } else {
      return false
    }
  }

  const onQrCodeScanned = useCallback((codes: Code[], frame: CodeScannerFrame) => {
    const code = codes.at(0)
    if (!code || !code.value || !code.corners) return

    scanEnabled.current = false

    const [key, transforms] = code.value?.split(":")

    if (key !== VALID_QRCODE_KEY) {
      Alert.alert(
        "QRCode inválido",
        "O qrcode lido não é compatível com o app.",
        [{ onPress: () => { scanEnabled.current = true } }]
      )
      return
    }

    if (!isInsideSquare(code, frame)) {
      scanEnabled.current = true
      return
    }

    const [position, rotation] = transforms.split(";")
    const [x, y, z] = position.split(",").map(Number)
    const [roll, pitch, yaw] = rotation.split(",").map(Number)

    onScanCorrectly({
      position: [x, y, z],
      rotation: [roll, pitch, yaw]
    })
  }, [])

  return { onQrCodeScanned, scanEnabled }
}
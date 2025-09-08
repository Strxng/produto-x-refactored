import { Line } from "@/types/line";
import { router } from "expo-router";
import { Position } from "@/types/position";
import { SearchProductModal } from "@/components";
import { ARProductScene } from "./AR/ARProductScene";
import { Skia, SkImage } from "@shopify/react-native-skia";
import { useShelfAnalyzer } from "./hooks/useShelfAnalyzer";
import { calculateDistance } from "./utils/calculateDistance";
import { ViroARSceneNavigator } from "@reactvision/react-viro"
import { IImageDimensions } from "@/interfaces/ImageDimensions";
import { Image, Platform, StyleSheet, View } from "react-native"
import { useFullLoadingContext } from "@/contexts/FullLoadingContext";
import { useUserPositionObserver } from "@/contexts/UserPositionContext";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";
import { useHapticFeedback, useModalState, useMotionGuard, useSteps } from "@/hooks";

import { FarProductView } from "./components/FarProductView";
import { CloseProductView } from "./components/CloseProductView";

import Toast from "react-native-toast-message";
import { AnalyzedShelfView } from "./components/AnalyzedShelfView";

export const AugmentedRealityScreen = () => {
  const [ready, setReady] = useState<boolean>(false)
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [imageDimensions, setImageDimensions] = useState<IImageDimensions | null>(null)
  const [canvasImage, setCanvasImage] = useState<SkImage | null>(null)
  const [lines, setLines] = useState<Line[] | null>(null)

  const arRef = useRef<ViroARSceneNavigator>(null)

  const productsModal = useModalState()
  const stepController = useSteps()

  const { vibrate } = useHapticFeedback()
  const { predictImage } = useShelfAnalyzer()
  const { startLoading, stopLoading } = useFullLoadingContext()

  const {
    selectedProduct,
    setSelectedProduct,
    setSelectedProductCardImage
  } = useSelectedProductContext()

  const userPosition = useUserPositionObserver({
    interval: 100,
  })

  const distance = useMemo(() => {
    if (!selectedProduct) return 0
    const productPosition: Position = [
      selectedProduct.coord_x,
      selectedProduct.coord_y,
      selectedProduct.coord_z
    ]
    return calculateDistance(userPosition, productPosition)
  }, [userPosition, selectedProduct])

  const handleAnalyze = useCallback(async () => {
    try {
      startLoading("Analizando imagem");

      const { url } = await arRef.current?._takeScreenshot(
        "shelf-ar-image",
        false
      );

      const imageUri = Platform.OS === "ios" ? `file://${url}` : url;
      setScreenshot(imageUri);

      Image.getSize(imageUri, (w, h) => {
        setImageDimensions({ width: w, height: h })
      });

      const res = await predictImage(imageUri);
      const imageData = await Skia.Data.fromURI(imageUri);
      const cvImage = Skia.Image.MakeImageFromEncoded(imageData);

      setCanvasImage(cvImage);
      setLines(res.lines);
    } catch (error) {
      setScreenshot("");
      setLines([]);
    } finally {
      stopLoading();
    }
  }, [startLoading, stopLoading]);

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

  useEffect(() => {
    if (selectedProduct && distance < 2 && stepController.step === 1) {
      stepController.nextStep()
      vibrate("medium")
    }
  }, [selectedProduct, distance, stepController])

  return (
    <View style={styles.screen}>
      <ViroARSceneNavigator
        ref={arRef}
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

      {selectedProduct && stepController.step === 1 && (
        <FarProductView
          onCancel={() => {
            setSelectedProduct(null)
            productsModal.open()
          }}
        />
      )}

      {selectedProduct && stepController.step === 2 && (
        <CloseProductView
          onPressConfirm={handleAnalyze}
          onPressBack={() => {
            setSelectedProduct(null)
            stepController.previousStep()
            productsModal.open()
          }}
        />
      )}

      {screenshot && (
        <View style={styles.screenshot}>
          <Image source={{ uri: screenshot }} style={styles.screenshot} />
        </View>
      )}

      {lines && imageDimensions && canvasImage && (
        <AnalyzedShelfView
          lines={lines}
          canvasImage={canvasImage}
          imageDimensions={imageDimensions}
          onPressFound={() => {
            setLines(null)
            setScreenshot(null)
            setCanvasImage(null)
            setSelectedProduct(null)
            setImageDimensions(null)
            stepController.reset()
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
  },
  screenshot: {
    ...StyleSheet.absoluteFillObject,
  }
})
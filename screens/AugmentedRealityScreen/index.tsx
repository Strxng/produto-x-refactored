import { router } from "expo-router";
import { SearchProductModal } from "@/components";
import { detectShelfRows } from "@/services/shelf";
import { ARProductScene } from "./AR/ARProductScene";
import { useCallback, useRef, useState } from "react";
import { Skia, SkImage } from "@shopify/react-native-skia";
import { ViroARSceneNavigator } from "@reactvision/react-viro"
import { IImageDimensions } from "@/interfaces/ImageDimensions";
import { useAugmentedRealityContext } from "@/contexts/AgumentedRealityContext";
import { Image, InteractionManager, Platform, StyleSheet, View } from "react-native"
import { useHapticFeedback, useModalState, useMotionGuard, useSteps } from "@/hooks";

import { useFullLoadingContext } from "@/contexts/FullLoadingContext";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";

import { Line } from "@/types/line";

import { FarProductView } from "./components/FarProductView";
import { CloseProductView } from "./components/CloseProductView";
import { AnalyzedShelfView } from "./components/AnalyzedShelfView";

import Toast from "react-native-toast-message";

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
  const { startLoading, stopLoading } = useFullLoadingContext()
  const { setAnalyzing } = useAugmentedRealityContext()

  const {
    selectedProduct,
    setSelectedProduct,
    setSelectedProductCardImage
  } = useSelectedProductContext()

  const wait = (ms: number) => new Promise(res => setTimeout(res, ms));
  const nextFrame = () => new Promise<void>(res => requestAnimationFrame(() => res()));
  const settleUI = async () => {
    await InteractionManager.runAfterInteractions();
    await nextFrame();
    await nextFrame();
    await wait(16);
  };

  const handleAnalyze = useCallback(async () => {
    try {
      setAnalyzing(true)
      startLoading("Analizando imagem");

      await settleUI();

      const { url } = await arRef.current?._takeScreenshot(
        "shelf-ar-image",
        false
      );

      const imageUri = Platform.OS === "ios" ? `file://${url}` : url;
      setScreenshot(imageUri);

      Image.getSize(imageUri, (w, h) => {
        setImageDimensions({ width: w, height: h })
      });

      const res = await detectShelfRows(imageUri);
      const imageData = await Skia.Data.fromURI(imageUri);
      const cvImage = Skia.Image.MakeImageFromEncoded(imageData);

      setCanvasImage(cvImage);
      setLines(res.lines);
    } catch (error) {
      setScreenshot("");
      setLines([]);
    } finally {
      setAnalyzing(false)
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
          onGetClose={() => stepController.nextStep()}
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
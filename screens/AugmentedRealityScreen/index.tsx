import { router } from "expo-router";
import { SearchProductModal } from "@/components";
import { detectShelfRows } from "@/services/shelf";
import { ARProductScene } from "./AR/ARProductScene";
import { useCallback, useRef, useState } from "react";
import { ImageFormat, makeImageFromView, Path, Skia, SkImage } from "@shopify/react-native-skia";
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
import ViewShot, { captureRef } from "react-native-view-shot";

import { Directory, File, Paths, } from 'expo-file-system';

export const AugmentedRealityScreen = () => {
  const [ready, setReady] = useState<boolean>(false)
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [imageDimensions, setImageDimensions] = useState<IImageDimensions | null>(null)
  const [canvasImage, setCanvasImage] = useState<SkImage | null>(null)
  const [lines, setLines] = useState<Line[] | null>(null)

  const arRef = useRef<ViroARSceneNavigator>(null)
  const viewShotRef = useRef(null);

  const productsModal = useModalState()
  const stepController = useSteps()

  const { vibrate } = useHapticFeedback()
  const { startLoading, stopLoading } = useFullLoadingContext()
  const { setAnalyzing, analyzing } = useAugmentedRealityContext()

  const {
    selectedProduct,
    setSelectedProduct,
    setSelectedProductCardImage
  } = useSelectedProductContext()

  const wait = (ms: number) => new Promise(res => setTimeout(res, ms));
  const nextFrame = () => new Promise<void>(res => requestAnimationFrame(() => res()));
  const settleUI = async () => {
    await nextFrame();
    await nextFrame();
    await wait(16);
  };

  const resetInteractions = useCallback(() => {
    setLines(null)
    setScreenshot(null)
    setCanvasImage(null)
    setImageDimensions(null)
    setSelectedProduct(null)
    stepController.reset()
    productsModal.open()
  }, [stepController, productsModal])

  const handleAnalyze = useCallback(async () => {
    try {
      setAnalyzing(true)
      startLoading("Analizando imagem");
      await settleUI();

      let imageUrl = ""
      const imageName = "shelf"

      if (Platform.OS === "android") {
        const image = await makeImageFromView(viewShotRef)
        const base64 = image?.encodeToBase64(ImageFormat.PNG) ?? ""
        const file = new File(Paths.cache, imageName)
        file.write(base64!, { encoding: "base64" })
        imageUrl = file.uri
      } else {
        const { url } = await arRef.current?.arSceneNavigator.takeScreenshot(imageName, false)
        imageUrl = `file://${url}`
      }

      setScreenshot(imageUrl)

      Image.getSize(imageUrl, (w, h) => {
        setImageDimensions({ width: w, height: h })
      });

      console.log({ imageUrl })

      const res = await detectShelfRows(imageUrl, `${imageName}.png`);
      const imageData = await Skia.Data.fromURI(imageUrl);
      const cvImage = Skia.Image.MakeImageFromEncoded(imageData);

      setCanvasImage(cvImage);
      setLines(res.lines);
    } catch (error) {
      console.log(error)
      setScreenshot("");
      setLines([]);
    } finally {
      setAnalyzing(false)
      stopLoading();
    }
  }, [])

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

  console.log({ lines, imageDimensions, canvasImage })

  return (
    <View style={styles.screen}>
      <View collapsable={false} style={styles.screen} ref={viewShotRef}>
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
      </View>

      {selectedProduct && stepController.step === 1 && (
        <FarProductView
          onGetClose={() => stepController.nextStep()}
          onCancel={resetInteractions}
        />
      )}

      {selectedProduct && stepController.step === 2 && !analyzing && (
        <CloseProductView
          onPressConfirm={handleAnalyze}
          onPressBack={resetInteractions}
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
          onPressFound={resetInteractions}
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
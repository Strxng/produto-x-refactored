import { router } from "expo-router";
import { colors } from "@/constants/colors";
import { updateProduct } from "@/services/products";
import { useCallback, useRef, useState } from "react";
import { ProductInfoView } from "./components/ProductInfoView";
import { ViroARSceneNavigator } from "@reactvision/react-viro";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useFullLoadingContext } from "@/contexts/FullLoadingContext";
import { Button, SearchProductModal, SmallButton } from "@/components";
import { useUserPositionContext } from "@/contexts/UserPositionContext";
import { useHapticFeedback, useModalState, useMotionGuard } from "@/hooks";
import { ARProductScene } from "../AugmentedRealityScreen/AR/ARProductScene";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";
import { Alert, Modal, StyleSheet, Text, TextInput, View } from "react-native";

import Toast from "react-native-toast-message";

export const CalibrateScreen = () => {
  const [ready, setReady] = useState<boolean>(false)
  const [newProductShelf, setNewProductShelf] = useState<string>("")
  const newProductPositionRef = useRef<[number, number, number]>([0, 0, 0])

  const { vibrate } = useHapticFeedback()
  const { bottom, top } = useSafeAreaInsets()
  const { stopLoading } = useFullLoadingContext()
  const { userPositionRef } = useUserPositionContext()
  const { selectedProduct, setSelectedProduct, setSelectedProductCardImage } = useSelectedProductContext()

  const productsModal = useModalState()
  const shelfModal = useModalState()
  const queryClient = useQueryClient()

  const updateProductMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"]
      })
      setSelectedProduct(null)
      shelfModal.close()
      Toast.show({
        type: "success",
        text1: "Produto calibrado"
      })
      setTimeout(() => {
        productsModal.open()
      }, (1000));
    }
  })

  const handleCalibrate = useCallback(() => {
    if (!newProductShelf) {
      Alert.alert("Campo obrigatório", "informe a prateleira")
      return
    }

    updateProductMutation.mutate({
      ...selectedProduct!,
      coord_x: +newProductPositionRef.current[0].toFixed(2),
      coord_y: +newProductPositionRef.current[1].toFixed(2),
      coord_z: +newProductPositionRef.current[2].toFixed(2),
      prateleira: +newProductShelf,
    })
  }, [newProductShelf, selectedProduct, updateProductMutation])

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

      <ProductInfoView />

      <Text style={[styles.textBold, { marginBottom: bottom }]}>
        Posicione o dispositivo na mesma posição do produto e pressione "calibrar"
      </Text>

      <View style={[styles.buttonsContainer, { marginBottom: bottom }]}>
        <SmallButton
          icon={"chevron-left"}
          color="cancel"
          onPress={() => {
            setSelectedProduct(null)
            productsModal.open()
          }}
        />
        <Button
          text={"Calibrar"}
          style={{ flex: 1 }}
          onPress={() => {
            newProductPositionRef.current = userPositionRef.current
            shelfModal.open()
          }}
        />
      </View>

      <SearchProductModal
        visible={productsModal.visible}
        onRequestClose={productsModal.close}
        onPressProduct={(product, productCardImage) => {
          setSelectedProductCardImage(productCardImage)
          setSelectedProduct(product)
          productsModal.close()
        }}
      />

      <Modal visible={shelfModal.visible} onRequestClose={shelfModal.close}>
        <View style={[styles.modalContainer, { marginTop: top }]}>
          <Text style={styles.modalText}>
            Em qual prateleira o produto se encontra?
          </Text>
          <TextInput
            placeholder="0"
            value={newProductShelf}
            keyboardType="number-pad"
            onChangeText={(t) => setNewProductShelf(t.replace(/[^0-9]/g, ""))}
            style={styles.modalInput}
          />
          <View style={styles.row}>
            <SmallButton
              color="cancel"
              icon={"chevron-left"}
              onPress={() => {
                setNewProductShelf("")
                shelfModal.close()
              }}
            />
            <Button
              text={"Confirmar"}
              style={{ flex: 1 }}
              onPress={handleCalibrate}
            />
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
  },
  flex: {
    flex: 1,
  },
  textBold: {
    bottom: 80,
    fontSize: 22,
    width: "80%",
    fontWeight: "700",
    alignSelf: "center",
    textAlign: "center",
    position: "absolute",
    color: colors.textSecondary,
  },
  buttonsContainer: {
    position: "absolute",
    flexDirection: "row",
    paddingHorizontal: 20,
    bottom: 0,
    gap: 10,
    zIndex: 1,
  },
  modalContainer: {
    backgroundColor: colors.background,
    padding: 20,
    gap: 20,
    flex: 1,
  },
  modalText: {
    fontSize: 22,
    width: "80%",
    fontWeight: "700",
    color: colors.textPrimary,
  },
  modalInput: {
    width: "100%",
    height: 50,
    backgroundColor: colors.backdrop,
    borderRadius: 15,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: "row",
    gap: 20
  }
})
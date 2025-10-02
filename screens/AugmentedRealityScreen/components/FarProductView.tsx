import { Button } from "@/components"
import { Position } from "@/types/position"
import { colors } from "@/constants/colors"
import { useEffect, useMemo, useState } from "react"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { calculateDistance } from "../utils/calculateDistance"
import { SafeAreaView, StyleSheet, Text, View } from "react-native"
import { useUserPositionObserver } from "@/contexts/UserPositionContext"
import { useSelectedProductContext } from "@/contexts/SelectedProductContext"

interface IFarProductViewProps {
  onCancel: VoidFunction
  onGetClose: VoidFunction
}

export const FarProductView = ({ onCancel, onGetClose }: IFarProductViewProps) => {
  const [callClose, setCallClose] = useState<boolean>(false)

  const { selectedProduct } = useSelectedProductContext()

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

  useEffect(() => {
    if (distance <= 2 && !callClose) {
      setCallClose(true)
      onGetClose()
    }
  }, [distance, callClose])

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <Text style={styles.text}>Produto selecionado:</Text>
          <Text style={styles.textBold} numberOfLines={1}>{selectedProduct?.nome}</Text>
          <View style={styles.distanceContainer}>
            <Text>{`${distance.toFixed(1)} metros`}</Text>
          </View>
        </View>

        <View style={styles.bottomContainer}>
          <View style={styles.center}>
            <MaterialCommunityIcons name="rotate-360" size={40} color={colors.textSecondary} />
            <Text style={styles.textBold}>{"Olhe ao redor e procure\npelo indicador do produto"}</Text>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              color="cancel"
              text="Cancelar busca"
              onPress={onCancel}
            />
          </View>
        </View>
      </View>
    </SafeAreaView >
  )
}

const styles = StyleSheet.create({
  screen: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    zIndex: 1,
    flex: 1,
  },
  center: {
    alignItems: "center",
  },
  topContainer: {
    gap: 10,
    alignItems: "center",
    width: "100%",
  },
  bottomContainer: {
    gap: 20,
    alignItems: "center",
    width: "100%",
  },
  buttonContainer: {
    width: "80%",
  },
  text: {
    fontSize: 20,
    fontWeight: "300",
    color: colors.textSecondary,
    textAlign: "center",
  },
  textBold: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.textSecondary,
    textAlign: "center",
  },
  distanceContainer: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: colors.backdrop,
    borderRadius: 10,
  }
})
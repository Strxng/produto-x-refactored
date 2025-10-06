import { StyleSheet, Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useSelectedProductContext } from "@/contexts/SelectedProductContext"
import { colors } from "@/constants/colors"

export const ProductInfoView = () => {
  const { selectedProduct } = useSelectedProductContext()
  const { top } = useSafeAreaInsets()

  return (
    <View style={[styles.container, { marginTop: top }]}>
      <Text style={styles.textBold}>
        {selectedProduct?.nome}
      </Text>
      <Text style={styles.textRegular}>
        {`Coordenada\nX: ${selectedProduct?.coord_x}\nY: ${selectedProduct?.coord_y}\nZ: ${selectedProduct?.coord_z}`}
      </Text>
      <Text style={styles.textRegular}>
        {`Prateleira: ${selectedProduct?.prateleira}`}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    alignItems: "center",
    width: "100%",
    gap: 10,
  },
  textBold: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.textSecondary,
    textAlign: "center",
  },
  textRegular: {
    fontSize: 16,
    fontWeight: "500",
    color: colors.textSecondary,
    textAlign: "center",
  }
})
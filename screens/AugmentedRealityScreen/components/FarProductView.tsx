import { Button } from "@/components"
import { colors } from "@/constants/colors"
import { DistanceCard } from "./DistanceCard"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { SafeAreaView, StyleSheet, Text, View } from "react-native"
import { useSelectedProductContext } from "@/contexts/SelectedProductContext"

interface IFarProductViewProps {
  onCancel: VoidFunction
}

export const FarProductView = ({ onCancel }: IFarProductViewProps) => {
  const { selectedProduct } = useSelectedProductContext()

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <Text style={styles.text}>Produto selecionado:</Text>
          <Text style={styles.textBold} numberOfLines={1}>{selectedProduct?.nome}</Text>
          <DistanceCard />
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
  }
})
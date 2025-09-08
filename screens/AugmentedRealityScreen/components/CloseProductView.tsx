import { colors } from "@/constants/colors"
import { Button, SmallButton } from "@/components"
import { MaterialIcons } from "@expo/vector-icons"
import { SafeAreaView, StyleSheet, Text, View } from "react-native"

interface ICloseProductViewProps {
  onPressBack: VoidFunction
  onPressConfirm: VoidFunction
}

export const CloseProductView = ({ onPressBack, onPressConfirm }: ICloseProductViewProps) => {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.bottomContainer}>

        <View style={styles.infoContainer}>
          <MaterialIcons name="shelves" size={40} color={colors.textSecondary} />
          <Text style={styles.textBold}>
            Aponte a câmera para as prateleiras para localizarmos o produto
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <SmallButton icon={"chevron-left"} color="cancel" onPress={onPressBack} />
          <Button text={"Pronto"} style={{ flex: 1 }} onPress={onPressConfirm} />
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
    flex: 1,
  },
  bottomContainer: {
    marginTop: "auto",
    width: "100%",
    padding: 20,
    gap: 20,
  },
  infoContainer: {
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
  buttonsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
  }
})
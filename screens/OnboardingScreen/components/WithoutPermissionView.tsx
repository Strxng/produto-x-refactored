import { Button } from "@/components"
import { colors } from "@/constants/colors"
import { StyleSheet, Text, View } from "react-native"

interface IWithoutPermissionViewProps {
  onPressPermissionButton: VoidFunction
}

export const WithoutPermissionView = ({ onPressPermissionButton }: IWithoutPermissionViewProps) => {
  return (
    <View style={styles.screen}>
      <Text style={styles.largeText}>
        Olá!
      </Text>
      <Text style={styles.smallText}>
        Para utilizar o aplicativo é necessário conceder a permissão de utilização da câmera do dispositivo
      </Text>

      <Button text={"Dar permissão"} onPress={onPressPermissionButton} />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 40,
    gap: 20,
    flex: 1,
  },
  smallText: {
    fontWeight: 300,
    fontSize: 18,
    color: colors.textPrimary,
    textAlign: "center"
  },
  largeText: {
    fontWeight: 300,
    fontSize: 22,
    color: colors.textPrimary,
    textAlign: "center"
  },
})
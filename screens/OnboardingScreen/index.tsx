import { Button } from "@/components"
import { router } from "expo-router"
import { StyleSheet, View } from "react-native"

export const OnboardingScreen = () => {
  return (
    <View style={styles.screen}>
      <View style={styles.buttonContainer}>
        <Button text={"Continuar"} onPress={() => router.replace("/qrcode")} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center"
  },
  buttonContainer: {
    width: "80%",
  }
})
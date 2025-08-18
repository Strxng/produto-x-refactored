import { colors } from "@/constants/colors"
import { Image, StyleSheet, Text, View } from "react-native"

export const QRCodeSquareView = () => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.smallText}>
          Olá!
        </Text>
        <Text style={styles.largeText}>
          {"Vamos te ajudar a\nencontrar o produto desejado"}
        </Text>
      </View>

      <Image
        resizeMode="contain"
        style={styles.qrcodeSquare}
        source={require("@/assets/images/qrcode.png")}
      />

      <Text style={styles.largeText}>
        {"Leia o QRCode para liberar a\npesquisa por produtos"}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    flex: 1,
    gap: 50,
  },
  textContainer: {
    alignItems: "center",
    width: "100%",
    gap: 5,
  },
  qrcodeSquare: {
    height: 250,
    width: 250,
  },
  smallText: {
    fontWeight: 300,
    fontSize: 22,
    color: colors.textSecondary,
    textAlign: "center"
  },
  largeText: {
    fontWeight: 500,
    fontSize: 26,
    color: colors.textSecondary,
    textAlign: "center"
  },
})
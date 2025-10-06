import { colors } from "@/constants/colors"
import { useConfigsContext } from "@/contexts/ConfigsContext";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native"

const BOX_SIZE = 250;

export const QRCodeSquareView = () => {
  const { calibrating } = useConfigsContext()

  const texts = useMemo(() => {
    if (calibrating) {
      return {
        top: "Vamos te ajudar a\ncalibrar a posição do produto",
        bottom: "Leia o QRCode para liberar a\npesquisa e selecionar\num produto",
      }
    } else {
      return {
        top: "Vamos te ajudar a\nencontrar o produto desejado",
        bottom: "Leia o QRCode para liberar a\npesquisa por produtos",
      }
    }
  }, [calibrating])

  return (
    <View style={styles.container}>
      {/* Overlay */}
      <View style={styles.overlay}>
        <View style={styles.verticalOverlay} />

        <View style={{ flexDirection: "row", height: BOX_SIZE }}>
          <View style={styles.horizontalOverlay} />
          <View style={styles.square} />
          <View style={styles.horizontalOverlay} />
        </View>

        <View style={styles.verticalOverlay} />
      </View>

      {/* Textos */}
      <View style={styles.textContainer}>
        <Text style={styles.smallText}>Olá!</Text>
        <Text style={styles.largeText}>
          {texts.top}
        </Text>
      </View>
      <Text style={styles.largeText}>
        {texts.bottom}
      </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 48,
    paddingTop: 32,
    gap: BOX_SIZE + 100,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  verticalOverlay: {
    width: "100%",
    flex: 1,
    backgroundColor: "#00000099",
  },
  horizontalOverlay: {
    backgroundColor: "#00000099",
    flex: 1,
  },
  square: {
    width: BOX_SIZE,
    height: "100%",
    borderWidth: 3,
    borderColor: "white"
  },
  textContainer: {
    alignItems: "center",
    width: "100%",
    gap: 5,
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
  row: {
    flexDirection: "row",
    flex: 1,
  },
})
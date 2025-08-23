import { colors } from "@/constants/colors"
import { useFullLoadingContext } from "@/contexts/FullLoadingContext"
import { ActivityIndicator, Modal, StyleSheet, Text, View } from "react-native"

export const FullLoading = () => {
  const { visible, loadingMessage } = useFullLoadingContext()

  return (
    <Modal
      visible={visible}
      onRequestClose={() => { }}
      transparent
    >
      <View style={styles.container}>
        <ActivityIndicator size={20} color={colors.textSecondary} />
        <Text style={styles.text}>{loadingMessage}</Text>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#00000090",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  text: {
    fontSize: 18,
    color: colors.textSecondary,
    textAlign: "center"
  },
})
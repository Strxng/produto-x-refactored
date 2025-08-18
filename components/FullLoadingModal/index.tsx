import { colors } from "@/constants/colors"
import { ActivityIndicator, Modal, StyleSheet, Text, View } from "react-native"

interface IFullLoadingModalProps {
  visible: boolean
  message?: string
}

export const FullLoadingModal = ({ message, visible }: IFullLoadingModalProps) => {
  return (
    <Modal transparent visible={visible}>
      <View style={styles.container}>
        <ActivityIndicator size={30} color={colors.textSecondary} />
        <Text style={styles.text}>{message || "Carregando..."}</Text>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#00000090",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    gap: 10,
    flex: 1,
  },
  text: {
    color: colors.textSecondary,
    fontSize: 18
  }
})
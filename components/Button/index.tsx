import { colors } from "@/constants/colors"
import { useHapticFeedback } from "@/hooks"
import { StyleSheet, Text, TouchableOpacity } from "react-native"

interface IButtonProps {
  text: string
  onPress: VoidFunction
  color?: "confirm" | "cancel" | "mutted"
}

export const Button = ({ color = "confirm", text, onPress }: IButtonProps) => {
  const { withImpact } = useHapticFeedback()

  const backgroundColor = color === "confirm" ? colors.buttonConfirm : color === "cancel" ? colors.buttonCancel : colors.buttonMutted

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }]}
      onPress={withImpact(onPress, "heavy")}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    width: "100%",
    height: 60,
  },
  text: {
    fontWeight: 500,
    fontSize: 18,
    color: colors.textSecondary
  }
})
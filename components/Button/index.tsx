import { colors } from "@/constants/colors"
import { useHapticFeedback } from "@/hooks"

import {
  Text,
  StyleSheet,
  DimensionValue,
  TouchableOpacity,
  StyleProp,
  ViewStyle
} from "react-native"

interface IButtonProps {
  text: string
  onPress: VoidFunction
  color?: "confirm" | "cancel" | "mutted"
  style?: StyleProp<ViewStyle>
}

export const Button = ({ color = "confirm", text, style, onPress }: IButtonProps) => {
  const { withImpact } = useHapticFeedback()

  const backgroundColor = color === "confirm" ? colors.buttonConfirm : color === "cancel" ? colors.buttonCancel : colors.buttonMutted

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }, style]}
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
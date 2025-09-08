import { colors } from "@/constants/colors"
import { useHapticFeedback } from "@/hooks"
import { MaterialIcons } from "@expo/vector-icons"

import {
  StyleSheet,
  TouchableOpacity
} from "react-native"

type MaterialIconName = React.ComponentProps<typeof MaterialIcons>["name"];

interface ISmallButtonProps {
  icon: MaterialIconName
  onPress: VoidFunction
  color?: "confirm" | "cancel" | "mutted"
}

export const SmallButton = ({ color = "confirm", icon, onPress }: ISmallButtonProps) => {
  const { withImpact } = useHapticFeedback()

  const backgroundColor = color === "confirm" ? colors.buttonConfirm : color === "cancel" ? colors.buttonCancel : colors.buttonMutted

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }]}
      onPress={withImpact(onPress, "heavy")}
      activeOpacity={0.8}
    >
      <MaterialIcons name={icon} size={30} color={colors.textSecondary} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    width: 60,
    height: 60,
  },
  text: {
    fontWeight: 500,
    fontSize: 18,
    color: colors.textSecondary
  }
})
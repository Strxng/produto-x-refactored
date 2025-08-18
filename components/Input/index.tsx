import { useCallback } from "react"
import { colors } from "@/constants/colors"
import { useHapticFeedback } from "@/hooks"
import { AntDesign } from "@expo/vector-icons"
import { StyleSheet, TextInput, TextInputProps, TouchableOpacity, View } from "react-native"

interface IInputProps extends TextInputProps {
  icon?: JSX.Element
}

export const Input = ({ icon, ...props }: IInputProps) => {
  const { withImpact } = useHapticFeedback()

  const handleClear = useCallback(() => {
    props?.onChangeText?.("")
  }, [props.onChangeText])

  return (
    <View style={styles.container}>
      {Boolean(icon) && icon}
      <TextInput placeholderTextColor={colors.placeholder} style={styles.input} {...props} />
      {props.value && (
        <TouchableOpacity onPress={withImpact(handleClear, "light")}>
          <AntDesign name="close" size={24} color={colors.placeholder} />
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backdrop,
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 10,
    borderRadius: 10,
    height: 50,
    flex: 1,
  },
  input: {
    paddingHorizontal: 10,
    flex: 1,
  }
})
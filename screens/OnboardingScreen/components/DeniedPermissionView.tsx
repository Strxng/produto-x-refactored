import { Button } from "@/components"
import { colors } from "@/constants/colors"
import { Feather } from "@expo/vector-icons"
import { StyleSheet, Text, View } from "react-native"

import * as Linking from "expo-linking"

export const DeniedPermissionView = () => {
  return (
    <View style={styles.screen}>
      <Feather name="camera-off" size={24} color={colors.textPrimary} />
      <Text style={styles.largeText}>
        Permissão não concedida
      </Text>
      <Text style={styles.smallText}>
        A permissão de camera deve ser concedida manualmente nas configurações do dispositivo
      </Text>

      <Button text={"Configurações"} onPress={() => Linking.openSettings()} color="mutted" />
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
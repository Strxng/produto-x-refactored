import { useMemo } from "react"
import { colors } from "@/constants/colors"
import { Position } from "@/types/position"
import { StyleSheet, Text, View } from "react-native"
import { calculateDistance } from "../utils/calculateDistance"
import { useUserPositionObserver } from "@/contexts/UserPositionContext"
import { useSelectedProductContext } from "@/contexts/SelectedProductContext"

export const DistanceCard = () => {
  const { selectedProduct } = useSelectedProductContext()

  const userPosition = useUserPositionObserver({
    interval: 100,
  })

  const distance = useMemo(() => {
    if (!selectedProduct) return 0

    const productPosition: Position = [
      selectedProduct.coord_x,
      selectedProduct.coord_y,
      selectedProduct.coord_z
    ]

    return calculateDistance(userPosition, productPosition).toFixed(1)
  }, [userPosition, selectedProduct])

  return (
    <View style={styles.container}>
      <Text>{`${distance} metros`}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: colors.backdrop,
    borderRadius: 10,
  }
})
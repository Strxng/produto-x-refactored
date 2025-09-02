import { useHapticFeedback } from "@/hooks";
import { colors } from "@/constants/colors";
import { IProduct } from "@/models/Product";
import { useCallback, useMemo, useRef } from "react";
import { makeImageFromView } from "@shopify/react-native-skia";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface IProductCardProps {
  product: IProduct;
  onPress: (productCardImage: string) => void
}

export const ProductCard = ({ onPress, product }: IProductCardProps) => {
  const { withImpact } = useHapticFeedback()

  const viewRef = useRef<View>(null)

  const handlePress = useCallback(async () => {
    const snapshot = await makeImageFromView(viewRef)
    const base64Image = snapshot?.encodeToBase64()
    onPress(base64Image!)
  }, [onPress])

  const price = useMemo(() => {
    return Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: 'EUR'
    }).format(product.preco)
  }, [product.preco])

  return (
    <TouchableOpacity onPress={withImpact(handlePress, "medium")} activeOpacity={0.6}>
      <View ref={viewRef} collapsable={false} style={styles.container}>
        <Image source={{ uri: product.imagem }} style={styles.productImage} resizeMode="contain" />
        <View style={styles.textContainer}>
          <Text numberOfLines={1} style={styles.nameText}>{product.nome}</Text>
          <Text style={styles.priceText}>{price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backdrop,
    borderRadius: 20,
    padding: 20,
    width: "100%",
    height: "100%",
    gap: 20,
  },
  productImage: {
    width: "100%",
    height: 100
  },
  textContainer: {
    gap: 5,
  },
  nameText: {
    fontWeight: 700,
    fontSize: 18,
    color: colors.textPrimary
  },
  priceText: {
    fontSize: 14,
    color: colors.textMutted
  }
});
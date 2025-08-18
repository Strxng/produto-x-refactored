import { useMemo } from "react";
import { colors } from "@/constants/colors";
import { IProduct } from "@/models/Product";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface IProductCardProps {
  product: IProduct;
  onPress: VoidFunction
}

export const ProductCard = ({ product, onPress }: IProductCardProps) => {
  const price = useMemo(() => {
    return Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: 'EUR'
    }).format(product.preco)
  }, [product.preco])

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.6}>
      <Image source={{ uri: product.imagem }} style={styles.productImage} resizeMode="contain" />
      <View style={styles.textContainer}>
        <Text numberOfLines={1} style={styles.nameText}>{product.nome}</Text>
        <Text style={styles.priceText}>{price}</Text>
      </View>
    </TouchableOpacity>
  );
};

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
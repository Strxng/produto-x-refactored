import { IProduct } from "@/models/Product";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getAllProducts } from "@/services/products";
import { ProductCard } from "./components/ProductCard";
import Animated, { FadeInDown } from "react-native-reanimated";
import { FlatList, ListRenderItem, StyleSheet, View } from "react-native";

export const HomeScreen = () => {
  const [products, setProducts] = useState<IProduct[]>([]);

  const productsToShow = useMemo(() => {
    if(products.length % 2 !== 0) {
      return [...products, null]
    } else {
      return products
    }
  }, [products])

  const handlePressProduct = useCallback((product: IProduct) => {
    console.log(product)
  }, [])

  const renderItem: ListRenderItem<IProduct | null> = ({item, index}) => {
    return (
      <Animated.View style={styles.itemContainer} entering={FadeInDown.delay(80 * index)}>
        {item && <ProductCard onPress={() => handlePressProduct(item)} product={item} />}
      </Animated.View>
    );
  };

  useEffect(() => {
    getAllProducts().then((products) => {
      setProducts(products);
    });
  }, []);

  return (
    <View style={styles.screen}>
      <FlatList
        numColumns={2}
        data={productsToShow} 
        renderItem={renderItem} 
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
  },
  listContainer: {
    paddingHorizontal: 10,
  },
  itemContainer: {
    flex: 1/2,
    padding: 10,
    height: 230,
  }
});
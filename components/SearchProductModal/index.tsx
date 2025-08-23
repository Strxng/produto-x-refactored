import { Input } from "../Input";
import { Feather } from "@expo/vector-icons"
import { IProduct } from "@/models/Product";
import { colors } from "@/constants/colors";
import { useHapticFeedback } from "@/hooks";
import { getAllProducts } from "@/services/products";
import { ProductCard } from "./components/ProductCard";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  FlatList,
  ListRenderItem,
  Modal,
  SafeAreaView,
  StyleSheet,
  View
} from "react-native";

interface ISearchProductModalProps {
  visible: boolean
  onRequestClose: VoidFunction
  onPressProduct: (product: IProduct) => void
}

export const SearchProductModal = ({ visible, onPressProduct }: ISearchProductModalProps) => {
  const [search, setSearch] = useState<string>("")
  const [products, setProducts] = useState<IProduct[]>([]);

  const { withImpact } = useHapticFeedback()

  const productsToShow = useMemo(() => {
    if (products.length % 2 !== 0) {
      return [...products, null]
    } else {
      return products
    }
  }, [products])

  const handlePressProduct = useCallback((product: IProduct) => {
    onPressProduct(product)
  }, [])

  const renderItem: ListRenderItem<IProduct | null> = ({ item, index }) => {
    return (
      <Animated.View style={styles.itemContainer} entering={FadeInDown.delay(80 * index)}>
        {item && (
          <ProductCard
            onPress={withImpact(() => handlePressProduct(item), "medium")}
            product={item}
          />
        )}
      </Animated.View>
    );
  };

  useEffect(() => {
    getAllProducts().then((products) => {
      setProducts(products);
    });
  }, []);

  return (
    <Modal visible={visible}>
      <SafeAreaView style={styles.screen}>
        <FlatList
          numColumns={2}
          data={productsToShow}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          ListHeaderComponent={
            <View style={styles.inputContainer}>
              <Input
                value={search}
                onChangeText={setSearch}
                placeholder="Nome do produto"
                icon={
                  <Feather
                    name="search"
                    size={24}
                    color={colors.placeholder}
                  />
                }
              />
            </View>
          }
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
    backgroundColor: colors.background
  },
  listContainer: {
    padding: 10,
  },
  itemContainer: {
    flex: 1 / 2,
    padding: 10,
    height: 230,
  },
  inputContainer: {
    paddingHorizontal: 10,
    marginBottom: 10,
    marginTop: 10,
  }
});
import { Button } from "@/components";
import { useSelectedProductContext } from "@/contexts/SelectedProductContext";
import { IImageDimensions } from "@/interfaces/ImageDimensions";
import { Line } from "@/types/line";
import { Canvas, Image, Rect, SkImage } from "@shopify/react-native-skia";
import { useMemo } from "react";
import { Alert, Dimensions, StyleSheet, View } from "react-native";

const { scale, height: screenHeight } = Dimensions.get("screen")

interface IAnalyzedShelfViewProps {
  lines: Line[]
  canvasImage: SkImage
  imageDimensions: IImageDimensions
  onPressFound: VoidFunction
}

export const AnalyzedShelfView = ({ canvasImage, imageDimensions, lines, onPressFound }: IAnalyzedShelfViewProps) => {
  const { selectedProduct } = useSelectedProductContext()

  const squareSizes = useMemo(() => {
    if (!selectedProduct || !lines.length) return null;

    const reversedLines = lines.reverse();

    const arr = reversedLines.slice(
      selectedProduct.prateleira - 1,
      selectedProduct.prateleira + 1
    );

    // caso identifique menos linhas que o número da prateleira
    if (!arr.length) {
      Alert.alert(
        "Erro",
        "Não foi possível identificar a prateleira do produto"
      );
      return null;
    }

    // caso seja o ultimo andar
    if (arr.length < 2) {
      const [line1] = arr;

      const x = line1[0];
      const y = line1[1];
      const width = line1[2] - line1[0];
      const height = Math.abs(screenHeight - line1[1]);

      return { x, y, width, height };
    }

    const [line1, line2] = arr;

    const x = line1[0];
    const y = Math.min(line1[1], line2[1]);
    const width = line1[2] - line1[0];
    const height = Math.abs(line2[1] - line1[1]);

    return { x, y, width, height };
  }, [lines, selectedProduct]);


  return (
    <View style={styles.screen}>
      <Canvas
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
        }}
      >
        <Image
          image={canvasImage}
          x={0}
          y={0}
          width={imageDimensions.width / scale}
          height={imageDimensions.height / scale}
          fit={"contain"}
        />

        {Boolean(squareSizes) && (
          <Rect
            x={squareSizes!.x / scale}
            y={squareSizes!.y / scale}
            width={squareSizes!.width / scale}
            height={squareSizes!.height / scale}
            color="rgba(0, 255, 0, 0.4)"
          />
        )}
      </Canvas>

      <View style={styles.buttonsContainer}>
        <Button
          text={"Encontrei"}
          color={"confirm"}
          style={{ width: "80%" }}
          onPress={onPressFound}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  buttonsContainer: {
    alignItems: "center",
    marginTop: "auto",
    width: "100%",
    padding: 20,
    marginBottom: 20,
  }
})
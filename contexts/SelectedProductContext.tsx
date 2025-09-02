import { IProduct } from "@/models/Product";

import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface SelectedProductProviderProps {
  children?: JSX.Element;
}

export type SelectedProductContextData = {
  selectedProduct: IProduct | null
  selectedProductCardImage: string
  setSelectedProduct: React.Dispatch<React.SetStateAction<IProduct | null>>
  setSelectedProductCardImage: React.Dispatch<React.SetStateAction<string>>
};

const SelectedProductContext = createContext<SelectedProductContextData>({} as SelectedProductContextData);

export function SelectedProductProvider({ children }: SelectedProductProviderProps): JSX.Element {
  const [selectedProductCardImage, setSelectedProductCardImage] = useState<string>("")
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  const contextValue: SelectedProductContextData = useMemo(
    () => ({
      selectedProduct,
      selectedProductCardImage,
      setSelectedProduct,
      setSelectedProductCardImage,
    }),
    [selectedProduct, setSelectedProduct],
  );

  return (
    <SelectedProductContext.Provider value={contextValue}>
      {children}
    </SelectedProductContext.Provider>
  );
}

export const useSelectedProductContext = (): SelectedProductContextData => useContext(SelectedProductContext);
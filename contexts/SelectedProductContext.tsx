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
  setSelectedProduct: React.Dispatch<React.SetStateAction<IProduct | null>>
};

const SelectedProductContext = createContext<SelectedProductContextData>({} as SelectedProductContextData);

export function SelectedProductProvider({ children }: SelectedProductProviderProps): JSX.Element {
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  const contextValue: SelectedProductContextData = useMemo(
    () => ({
      selectedProduct,
      setSelectedProduct,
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
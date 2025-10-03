import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface AugmentedRealityProviderProps {
  children?: JSX.Element | JSX.Element[];
}

export type AugmentedRealityContextData = {
  analyzing: boolean
  setAnalyzing: React.Dispatch<React.SetStateAction<boolean>>
};

const AugmentedRealityContext = createContext<AugmentedRealityContextData>({} as AugmentedRealityContextData);

export function AugmentedRealityProvider({ children }: AugmentedRealityProviderProps): JSX.Element {
  const [analyzing, setAnalyzing] = useState(false)

  const contextValue: AugmentedRealityContextData = useMemo(
    () => ({
      analyzing,
      setAnalyzing
    }),
    [analyzing, setAnalyzing],
  );

  return (
    <AugmentedRealityContext.Provider value={contextValue}>
      {children}
    </AugmentedRealityContext.Provider>
  );
}

export const useAugmentedRealityContext = (): AugmentedRealityContextData => useContext(AugmentedRealityContext);
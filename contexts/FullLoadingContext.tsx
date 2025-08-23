import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface FullLoadingProviderProps {
  children?: JSX.Element | JSX.Element[];
}

export type FullLoadingContextData = {
  visible: boolean
  loadingMessage: string
  startLoading: (message?: string) => void
  stopLoading: () => void
};

const FullLoadingContext = createContext<FullLoadingContextData>({} as FullLoadingContextData);

export function FullLoadingProvider({ children }: FullLoadingProviderProps): JSX.Element {
  const [visible, setVisible] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>("")

  const startLoading = useCallback((message?: string) => {
    setLoadingMessage(message ?? "")
    setVisible(true)
  }, [])

  const stopLoading = useCallback(() => {
    setVisible(false)
    setLoadingMessage("")
  }, [])

  const contextValue: FullLoadingContextData = useMemo(
    () => ({
      visible,
      loadingMessage,
      startLoading,
      stopLoading,
    }),
    [visible, startLoading, stopLoading],
  );

  return (
    <FullLoadingContext.Provider value={contextValue}>
      {children}
    </FullLoadingContext.Provider>
  );
}

export const useFullLoadingContext = (): FullLoadingContextData => useContext(FullLoadingContext);
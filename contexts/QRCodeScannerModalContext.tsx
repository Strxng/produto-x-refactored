import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface QRCodeScannerModalProviderProps {
  children?: JSX.Element | JSX.Element[]
}

export type QRCodeScannerModalContextData = {
  visible: boolean
  open: VoidFunction
  close: VoidFunction
};

const QRCodeScannerModalContext = createContext<QRCodeScannerModalContextData>({} as QRCodeScannerModalContextData);

export function QRCodeScannerModalProvider({ children }: QRCodeScannerModalProviderProps): JSX.Element {
  const [visible, setVisible] = useState<boolean>(false);

  const open = useCallback(() => {
    setVisible(true);
  }, []);

  const close = useCallback(() => {
    setVisible(false);
  }, []);

  const contextValue: QRCodeScannerModalContextData = useMemo(
    () => ({
      visible,
      open,
      close,
    }),
    [visible, open, close],
  );

  return (
    <QRCodeScannerModalContext.Provider value={contextValue}>
      {children}
    </QRCodeScannerModalContext.Provider>
  );
}

export const useQRCodeScannerModalContext = (): QRCodeScannerModalContextData => useContext(QRCodeScannerModalContext);
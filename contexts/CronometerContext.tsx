import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
} from "react";

interface CronometerProviderProps {
  children?: JSX.Element | JSX.Element[];
}

export type CronometerContextData = {
  startCronometer: () => void
  stopCronometer: (message?: string) => void
};

const CronometerContext = createContext<CronometerContextData>({} as CronometerContextData);

export function CronometerProvider({ children }: CronometerProviderProps): JSX.Element {
  const initialTime = useRef<number>(new Date().getTime())


  const startCronometer = useCallback(() => {
    initialTime.current = new Date().getTime()
  }, [])

  const stopCronometer = useCallback((message?: string) => {
    const elapsed = new Date().getTime() - initialTime.current
    console.log(`${message} - ${elapsed}ms`)
  }, [])

  const contextValue: CronometerContextData = useMemo(
    () => ({
      startCronometer,
      stopCronometer
    }),
    [startCronometer, stopCronometer],
  );

  return (
    <CronometerContext.Provider value={contextValue}>
      {children}
    </CronometerContext.Provider>
  );
}

export const useCronometerContext = (): CronometerContextData => useContext(CronometerContext);
import React, {
  createContext,
  useContext,
  useState,
  useMemo,
} from "react";

interface ConfigsProviderProps {
  children?: JSX.Element | JSX.Element[];
}

export type ConfigsContextData = {
  calibrating: boolean
  setCalibrating: React.Dispatch<React.SetStateAction<boolean>>
};

const ConfigsContext = createContext<ConfigsContextData>({} as ConfigsContextData);

export function ConfigsProvider({ children }: ConfigsProviderProps): JSX.Element {
  const [calibrating, setCalibrating] = useState<boolean>(false);

  const contextValue: ConfigsContextData = useMemo(
    () => ({
      calibrating,
      setCalibrating,
    }),
    [calibrating, setCalibrating],
  );

  return (
    <ConfigsContext.Provider value={contextValue}>
      {children}
    </ConfigsContext.Provider>
  );
}

export const useConfigsContext = (): ConfigsContextData => useContext(ConfigsContext);
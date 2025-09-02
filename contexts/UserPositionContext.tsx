import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface UserPositionProviderProps {
  children?: JSX.Element | JSX.Element[];
}

export type UserPositionContextData = {
  position: [number, number, number]
  setPosition: React.Dispatch<React.SetStateAction<[number, number, number]>>
};

const UserPositionContext = createContext<UserPositionContextData>({} as UserPositionContextData);

export function UserPositionProvider({ children }: UserPositionProviderProps): JSX.Element {
  const [position, setPosition] = useState<[number, number, number]>([0, 0, 0]);

  const contextValue: UserPositionContextData = useMemo(
    () => ({
      position,
      setPosition
    }),
    [position, setPosition],
  );

  return (
    <UserPositionContext.Provider value={contextValue}>
      {children}
    </UserPositionContext.Provider>
  );
}

export const useUserPositionContext = (): UserPositionContextData => useContext(UserPositionContext);
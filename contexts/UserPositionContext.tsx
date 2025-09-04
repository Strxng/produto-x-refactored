import { Position } from "@/types/position";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

interface UseUserPositionObserver {
  interval: number
}

interface UserPositionProviderProps {
  children?: JSX.Element | JSX.Element[];
}

export type UserPositionContextData = {
  userPositionRef: React.MutableRefObject<[number, number, number]>
};

const UserPositionContext = createContext<UserPositionContextData>({} as UserPositionContextData);

export function UserPositionProvider({ children }: UserPositionProviderProps): JSX.Element {
  const userPositionRef = useRef<[number, number, number]>([0, 0, 0])

  const contextValue: UserPositionContextData = useMemo(
    () => ({
      userPositionRef,
    }),
    [userPositionRef],
  );

  return (
    <UserPositionContext.Provider value={contextValue}>
      {children}
    </UserPositionContext.Provider>
  );
}

export const useUserPositionContext = (): UserPositionContextData => useContext(UserPositionContext);

export const useUserPositionObserver = ({ interval }: UseUserPositionObserver) => {
  const [userPosition, setUserPosition] = useState<Position>([0, 0, 0])

  const { userPositionRef } = useUserPositionContext()

  useEffect(() => {
    const intervalId = setInterval(() => {
      const pos = userPositionRef.current
      setUserPosition(pos)
    }, interval);

    return () => clearInterval(intervalId)
  }, [interval])

  return userPosition
}
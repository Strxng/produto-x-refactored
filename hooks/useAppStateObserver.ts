import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { AppState } from "react-native";

export const useAppStateObserver = () => {
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === "active"
      ) {
        router.replace("/qrcode")
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return null
}
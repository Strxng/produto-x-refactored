import { useCallback } from 'react';
import { Vibration } from "react-native"
import * as Haptics from 'expo-haptics';

type ImpactStrength = "light" | "medium" | "heavy";
type VibrationTime = "short" | "medium" | "long";

export const useHapticFeedback = () => {
  const vibrate = useCallback((strength: VibrationTime) => {
    let time = 50
    switch (strength) {
      case "medium":
        time = 100
        break;
      case "long":
        time = 200
        break;
      default:
        time = 50
        break;
    }

    Vibration.vibrate(time, false)
  }, [])

  const withImpact = useCallback(
    <T extends (...args: any[]) => void>(
      callback: T,
      strength: ImpactStrength = "light"
    ) => {
      return (...args: Parameters<T>) => {
        let style = Haptics.ImpactFeedbackStyle.Light
        switch (strength) {
          case "medium":
            Haptics.ImpactFeedbackStyle.Medium
            break;
          case "heavy":
            Haptics.ImpactFeedbackStyle.Heavy
            break;
          default:
            Haptics.ImpactFeedbackStyle.Light
            break;
        }

        Haptics.impactAsync(style)
        callback(...args);
      };
    },
    []
  );

  return { vibrate, withImpact }
}
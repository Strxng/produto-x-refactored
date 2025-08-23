import { useEffect } from "react";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { FullLoading } from "@/components";
import { colors } from "@/constants/colors";
import { useAppStateObserver } from "@/hooks";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { FullLoadingProvider } from "@/contexts/FullLoadingContext";
import { SelectedProductProvider } from "@/contexts/SelectedProductContext";

import * as SplashScreen from "expo-splash-screen";

import "react-native-reanimated";

export { ErrorBoundary } from "expo-router";

export const unstable_settings = {
  initialRouteName: "index",
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <SelectedProductProvider>
      <FullLoadingProvider>
        <RootLayoutNav />
        <FullLoading />
      </FullLoadingProvider>
    </SelectedProductProvider>
  );
}

function RootLayoutNav() {
  useAppStateObserver()

  return (
    <Stack screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: colors.background }
    }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="qrcode" />
      <Stack.Screen name="augmented-reality" />
    </Stack>
  );
}

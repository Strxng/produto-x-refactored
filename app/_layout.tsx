import { useEffect } from "react";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { FullLoading } from "@/components";
import { colors } from "@/constants/colors";
import { toastConfig } from "@/configs/toast";
import { useAppStateObserver } from "@/hooks";
import { queryClient } from "@/configs/query";
import { QueryClientProvider } from "@tanstack/react-query";
import { ConfigsProvider } from "@/contexts/ConfigsContext";
import { CronometerProvider } from "@/contexts/CronometerContext";
import { FullLoadingProvider } from "@/contexts/FullLoadingContext";
import { UserPositionProvider } from "@/contexts/UserPositionContext";
import { SelectedProductProvider } from "@/contexts/SelectedProductContext";

import Toast from "react-native-toast-message";
import FontAwesome from "@expo/vector-icons/FontAwesome";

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
    <ConfigsProvider>
      <SelectedProductProvider>
        <FullLoadingProvider>
          <CronometerProvider>
            <QueryClientProvider client={queryClient}>
              <UserPositionProvider>
                <RootLayoutNav />
                <FullLoading />
                <Toast config={toastConfig} />
              </UserPositionProvider>
            </QueryClientProvider>
          </CronometerProvider>
        </FullLoadingProvider>
      </SelectedProductProvider>
    </ConfigsProvider>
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
      <Stack.Screen name="calibrate" />
      <Stack.Screen name="augmented-reality" />
    </Stack>
  );
}

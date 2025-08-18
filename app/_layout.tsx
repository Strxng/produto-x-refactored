import { useEffect } from "react";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { colors } from "@/constants/colors";
import FontAwesome from "@expo/vector-icons/FontAwesome";

import "react-native-reanimated";

export { ErrorBoundary } from "expo-router";

import * as SplashScreen from "expo-splash-screen";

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

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}

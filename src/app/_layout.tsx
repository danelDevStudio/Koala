import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useColorScheme, View, StatusBar } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import KoalaHeader from "@/components/KoalaHeader";
import ForestBackground from "@/components/ForestBackground";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    const hideSplash = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await SplashScreen.hideAsync();
    };

    hideSplash();
  }, []);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <ForestBackground>
        <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
        <View style={{ flex: 1 }}>
          {/* HEADER GLOBAL */}
          <KoalaHeader />

          {/* APP NAVIGATION */}
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }} />
        </View>
      </ForestBackground>
    </ThemeProvider>
  );
}

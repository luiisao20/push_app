import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { useThemeColor } from "@/hooks/use-theme-color";
import { OneSignal, LogLevel } from "react-native-onesignal";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const backgroundColor = useThemeColor({}, "background");

  OneSignal.Debug.setLogLevel(LogLevel.Verbose);
  OneSignal.initialize("ea504b73-d9d6-41ab-8f29-1da4ee87b742");
  OneSignal.Notifications.requestPermission(false);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: backgroundColor,
          },
        }}
      >
        <Stack.Screen name="index" options={{ title: "PushApp" }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { AlertNotificationRoot } from "react-native-alert-notification";
import SetUp from "./SetUp";

import * as Notifications from "expo-notifications";
import { Provider } from "react-redux";
import { store } from "./redux/store";

Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    const type = notification.request.content.data?.type;

    return {
      shouldShowBanner: type === "SYSTEM",
      shouldShowList: type === "SYSTEM",
      shouldPlaySound: type === "SYSTEM",
      shouldSetBadge: false,
    };
  },
});

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    Ibrand: require("../assets/fonts/ibrand.otf"),
    PoppinsBlack: require("../assets/fonts/poppins/Poppins-Black.ttf"),
    PoppinsBlackItalic: require("../assets/fonts/poppins/Poppins-BlackItalic.ttf"),
    PoppinsBold: require("../assets/fonts/poppins/Poppins-Bold.ttf"),
    PoppinsBoldItalic: require("../assets/fonts/poppins/Poppins-BoldItalic.ttf"),
    PoppinsExtraBold: require("../assets/fonts/poppins/Poppins-ExtraBold.ttf"),
    PoppinsExtraBoldItalic: require("../assets/fonts/poppins/Poppins-ExtraBoldItalic.ttf"),
    PoppinsExtraLight: require("../assets/fonts/poppins/Poppins-ExtraLight.ttf"),
    PoppinsExtraLightItalic: require("../assets/fonts/poppins/Poppins-ExtraLightItalic.ttf"),
    PoppinsItalic: require("../assets/fonts/poppins/Poppins-Italic.ttf"),
    PoppinsLight: require("../assets/fonts/poppins/Poppins-Light.ttf"),
    PoppinsLightItalic: require("../assets/fonts/poppins/Poppins-LightItalic.ttf"),
    PoppinsMedium: require("../assets/fonts/poppins/Poppins-Medium.ttf"),
    PoppinsMediumItalic: require("../assets/fonts/poppins/Poppins-MediumItalic.ttf"),
    PoppinsRegular: require("../assets/fonts/poppins/Poppins-Regular.ttf"),
    PoppinsSemiBold: require("../assets/fonts/poppins/Poppins-SemiBold.ttf"),
    PoppinsSemiBoldItalic: require("../assets/fonts/poppins/Poppins-SemiBoldItalic.ttf"),
    PoppinsThin: require("../assets/fonts/poppins/Poppins-Thin.ttf"),
    PoppinsThinItalic: require("../assets/fonts/poppins/Poppins-ThinItalic.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }
  const colors = {};

  const customColors = {
    label: "white", // Color for text or labels
    card: "black", // General background color
    overlay: "rgba(0, 0, 0, 0.5)", // Overlay color
    success: "#4E1E58", // Success color
    danger: "#FF0000", // Danger color
    warning: "#FFA500", // Warning color
    info: "blue",
  };

  return (
    <Provider store={store}>
      <AlertNotificationRoot
        theme="light"
        colors={[customColors, customColors]}
      >
        <SetUp />
      </AlertNotificationRoot>
      <StatusBar style="dark" />
    </Provider>
  );
}

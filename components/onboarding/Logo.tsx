import logo from "@/assets/images/hydrapay.png"
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, View } from "react-native";
export const Logo = () => {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.image}   resizeMode="contain" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 190,
  },
});

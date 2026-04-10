import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";

import React, { useEffect } from "react";
// import splashImage from "@/assets/images/hydrapay.png"

const CustomSplash = () => {
  return (
    <View style={styles.container}>
      <Image
        style={{ width: 300, height: 130 }}
        // source={splashImage}
        transition={1000}
      />
    </View>
  );
};

export default CustomSplash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
});

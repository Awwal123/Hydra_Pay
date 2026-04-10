import React from "react";
import { TouchableOpacity, Text, StyleSheet, Image, View } from "react-native";

interface SocialButtonProps {
  icon: any;
  title: string;
  onPress: () => void;
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  icon,
  title,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        {icon}
        <Text style={styles.text}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "white",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "space-evenly",
    textAlign: "left"
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  text: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
  },
});

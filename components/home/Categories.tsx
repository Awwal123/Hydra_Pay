import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";

import water from "@/assets/images/Water.png";
import wallet from "@/assets/images/wallet.png"
import usage from "@/assets/images/usage.png"
import support from "@/assets/images/help-desk.png"
import { useRouter } from "expo-router";


type Category = {
  id: string;
  title: string;
  icon: any;
  color: string;
  isComingSoon?: boolean;
};
const categories: Category[] = [
  {
    id: "restaurant",
    title: "Dispense Water",
    icon: water,
    color: "#D6E6FF",
  },
  {
    id: "grocery",
    title: "Fund Wallet",
    icon: wallet,
    color: "#FFD6F3",
    // isComingSoon: true,
  },
  {
    id: "doc_consult",
    title: "Usage History",
    icon: usage,
    color: "#E6F3FF",
   // isComingSoon: true,
    
  },
  {
    id: "med_tech",
    title: "Support",
    icon: support,
    color: "#D6FFE1",
  },
  // {
  //   id: "logistics",
  //   title: "Logistics",
  //   icon: logistics,
  //   color: "#FFF6D6",
  // },
  // {
  //   id: "cushy_ai",
  //   title: "Cushy AI",
  //   icon: cushyAI,
  //   color: "#F0E6FF",
  //   // isComingSoon: true,
  // },
];

export function Categories() {
  const router = useRouter();

const handleCategoryPress = (id: string, title: string) => {
    console.log("SelectedCategory:", id);
    if (id.toLowerCase() === "logistics") {
      // router.push("/(logistics)");
    } else if (id.toLowerCase() === "doc_consult") {
      // router.push("/(doc-consult)/CategorySelection")
    } else if (id.toLowerCase() === "cushy_ai") {
      // router.push("/(medicalAi)");
    } else {
      // router.push(`/(menu)/CategoryStores?title=${id}`);
    }
  };

  return (
    <View style={styles.grid}>
      {categories.map((category) => (
        <Pressable
          key={category.id}
          style={[
            styles.category,
            { backgroundColor: category.color },
            category.isComingSoon && styles.disabledCategory,
          ]}
          onPress={() => handleCategoryPress(category.id, category.title)}
          disabled={category.isComingSoon}
        >
          <View style={styles.categoryContent}>
            <Image
              source={category.icon}
              style={[
                styles.image,
                category.isComingSoon && styles.disabledImage,
              ]}
            />
            <Text
              style={[
                styles.categoryTitle,
                category.isComingSoon && styles.disabledText,
              ]}
            >
              {category.title}
            </Text>
            {category.isComingSoon && (
              <View style={styles.comingSoonTag}>
                <Text style={styles.comingSoonText}>Coming Soon!</Text>
              </View>
            )}
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    paddingVertical: 8,
  },
  category: {
    width: "32%",
    aspectRatio: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    marginRight: 4,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  categoryContent: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  categoryTitle: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    color: "#333",
  },
  image: {
    height: 40,
    width: 40,
  },
  disabledCategory: {
    opacity: 0.6,
  },
  disabledImage: {
    opacity: 0.5,
  },
  disabledText: {
    color: "#666",
  },
  comingSoonTag: {
    position: "absolute",
    bottom: 4,
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  comingSoonText: {
    color: "white",
    fontSize: 10,
    fontWeight: "600",
  },
});

import {
  useWindowDimensions,
  View,
  Image,
  Text,
  StyleSheet,
} from "react-native";
import { OnboardingScreenProps } from "./types";

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ item }) => {
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.container, { width }]}>
      <Image
        source={item.image}
        style={[styles.image, { width: width * 0.8, resizeMode: "contain" }]}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  image: {
    flex: 0.7,
    height: 30,
    width: 30,
    justifyContent: "center",
  },
  content: {
    flex: 0.33,
    alignItems: "center",
  },
  title: {
    fontWeight: "700",
    fontSize: 24,
    fontFamily: "Ibrand",
    // marginBottom: 10,
    color: "#000",
    textAlign: "center",
  },
  description: {
    fontWeight: "300",
    color: "#62656b",
    textAlign: "center",
    paddingHorizontal: 64,
    fontFamily: "PoppinsRegular",
  },
});

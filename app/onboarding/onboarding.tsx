import { useRouter } from "expo-router";
import React from "react";
import {
    Image,
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Onboarding() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require("@/assets/images/unsplash_-GFCYhoRe48.png")}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={{ width: "100%" }}>
          <Image
            source={require("@/assets/images/Logo SVG 1.png")}
            style={styles.logo}
          />
        </View>
        <View style={styles.content}>
          <Text style={styles.text}>Taking Orders for Fast Deliveries</Text>
          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={() => router.push("/onboarding/role")}
          >
            <Text style={styles.getStartedButtonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 20,
  },
  text: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
    // textAlign: "center",
  },
  logo: {
    width: 150,
    height: 150,
    top: 15,
    display: "flex",
    alignSelf: "flex-end",
  },
  getStartedButton: {
    backgroundColor: "#228B22",
    width: "90%",
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 30,
    alignSelf: "center",
    borderRadius: 15,
  },
  getStartedButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Role() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("@/assets/images/Logo SVG 1.png")}
          style={styles.logo}
        />
        <Text style={styles.logoTitle}>PICKEAT PICKIT</Text>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          paddingHorizontal: 34,
          marginBottom: 20,
        }}
      >
        {["User", "Vendor", "Rider", "Admin"].map((role) => (
          <TouchableOpacity
            key={role}
            style={{
              width: "100%",
              backgroundColor: "#F5F5F5",
              borderRadius: 8,
              padding: 18,
              alignItems: "center",
            }}
            onPress={() => router.push("/onboarding/signup")}
          >
            <Text style={{ color: "#228B22", fontWeight: 900 }}>{role}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* <View style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => router.push("/onboarding/signup")}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "space-around",
  },
  logoContainer: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
  },
  logoTitle: {
    fontSize: 24,
    color: "#228B22",
    fontWeight: "bold",
  },
  continueButton: {
    backgroundColor: "#228B22",
    width: "90%",
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 30,
    alignSelf: "center",
    borderRadius: 15,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

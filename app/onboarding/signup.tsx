import PhoneInputWithCountry from "@/components/phoneInput";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Signup() {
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
      <View>
        <PhoneInputWithCountry />
      </View>
      <View style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 2,
            paddingHorizontal: 4,
          }}
        >
          <Text style={{ fontSize: 11, color: "#767676" }}>
            By continuing you agree to our
          </Text>
          <Text style={{ fontSize: 11, color: "#228B22", fontWeight: "900" }}>
            Terms
          </Text>
          <Text style={{ fontSize: 11, color: "#767676" }}>and</Text>
          <Text style={{ fontSize: 11, color: "#228B22", fontWeight: "900" }}>
            condition
          </Text>
          <Text style={{ fontSize: 11, color: "#767676" }}>and the</Text>
          <Text style={{ fontSize: 11, color: "#228B22", fontWeight: "900" }}>
            privacy policy.
          </Text>
        </View>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => router.push("/onboarding/enterCode")}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "space-between",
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

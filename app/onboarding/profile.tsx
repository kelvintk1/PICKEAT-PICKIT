import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const isFormComplete = () => {
    return (
      firstName.trim() !== "" && lastName.trim() !== "" && email.trim() !== ""
    );
  };

  const handleContinue = () => {
    if (isFormComplete()) {
      console.log("Profile completed:", { firstName, lastName, email });
      // Navigate to next screen
      router.push("/onboarding/profileAddress");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContent}>
        <View style={styles.topContainer}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButtonWrapper}
          >
            <Image
              source={require("@/assets/images/Vector.png")}
              style={styles.backButton}
            />
          </TouchableOpacity>
          <Text style={styles.title}>Complete Profile</Text>
        </View>

        <Text style={styles.subtitle}>
          Let us know how to properly address you
        </Text>

        <View style={styles.contentContainer}>
          <View
            style={[
              styles.inputContainer,
              focusedField === "firstName" && styles.inputContainerFocused,
            ]}
          >
            <Text style={styles.inputLabel}>First name</Text>
            <TextInput
              style={styles.inputField}
              placeholder="Enter first name"
              placeholderTextColor="#999"
              value={firstName}
              onChangeText={setFirstName}
              onFocus={() => setFocusedField("firstName")}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          <View
            style={[
              styles.inputContainer,
              focusedField === "lastName" && styles.inputContainerFocused,
            ]}
          >
            <Text style={styles.inputLabel}>Last name</Text>
            <TextInput
              style={styles.inputField}
              placeholder="Enter last name"
              placeholderTextColor="#999"
              value={lastName}
              onChangeText={setLastName}
              onFocus={() => setFocusedField("lastName")}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          <View
            style={[
              styles.inputContainer,
              focusedField === "email" && styles.inputContainerFocused,
            ]}
          >
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.inputField}
              placeholder="Enter email address"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.continueButton,
          !isFormComplete() && styles.continueButtonDisabled,
        ]}
        onPress={handleContinue}
        disabled={!isFormComplete()}
      >
        <Text style={styles.continueButtonText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    justifyContent: "space-between",
  },
  mainContent: {
    paddingHorizontal: 20,
    flex: 1,
    marginBottom: 8,
  },
  topContainer: {
    width: "100%",
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 4,
  },
  backButtonWrapper: {
    position: "absolute",
    left: -8,
    padding: 8,
    zIndex: 1,
  },
  backButton: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
    color: "#000",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
    marginTop: 4,
  },
  contentContainer: {
    flex: 1,
    gap: 16,
  },
  inputContainer: {
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 4,
    borderWidth: 2,
    borderColor: "transparent",
  },
  inputContainerFocused: {
    borderColor: "#228B22",
    backgroundColor: "#ffffff",
  },
  inputLabel: {
    color: "#666",
    fontSize: 14,
    fontWeight: "400",
    marginBottom: 2,
  },
  inputField: {
    backgroundColor: "transparent",
    paddingVertical: 8,
    fontSize: 16,
    color: "#000",
    borderWidth: 0,
  },
  continueButton: {
    backgroundColor: "#228B22",
    width: "90%",
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 30,
    alignSelf: "center",
    borderRadius: 15,
    marginTop: 10,
  },
  continueButtonDisabled: {
    backgroundColor: "#A5D6A7",
    opacity: 0.7,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

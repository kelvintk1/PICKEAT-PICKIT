import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EnterCode() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", ""]);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  // Auto-focus the first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0]?.focus();
    }
  }, []);

  const handleCodeChange = (text: string, index: number) => {
    // Only allow digits
    const digit = text.replace(/[^0-9]/g, "").slice(0, 1);

    if (digit) {
      const newCode = [...code];
      newCode[index] = digit;
      setCode(newCode);
      setActiveIndex(index);

      // Auto-advance to next input
      if (index < 3 && digit) {
        inputRefs.current[index + 1]?.focus();
        setActiveIndex(index + 1);
      }
    } else {
      // If user clears the input
      const newCode = [...code];
      newCode[index] = "";
      setCode(newCode);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Move to previous input on backspace if current input is empty
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setActiveIndex(index - 1);
    }
  };

  const handleFocus = (index: number) => {
    setActiveIndex(index);
  };

  const isCodeComplete = () => {
    return code.every((digit) => digit !== "");
  };

  return (
    <SafeAreaView
      style={{
        backgroundColor: "white",
        paddingHorizontal: 6,
        flex: 1,
        justifyContent: "space-between",
      }}
    >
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
        <Text style={styles.title}>Enter Code</Text>
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.codeContainer}>
          {[0, 1, 2, 3].map((index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.codeField,
                activeIndex === index && styles.activeCodeField,
              ]}
              value={code[index]}
              onChangeText={(text) => handleCodeChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              onFocus={() => handleFocus(index)}
              keyboardType="numeric"
              maxLength={1}
              textAlign="center"
              fontSize={20}
              fontWeight="600"
              selectionColor="#228B22"
              caretHidden={false}
            />
          ))}
        </View>

        <Text style={styles.instructionText}>
          Enter the four digit code sent to
        </Text>
        <Text style={styles.phoneNumberText}>+2330538471936</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.continueButton,
          !isCodeComplete() && styles.continueButtonDisabled,
        ]}
        onPress={() => {
          if (isCodeComplete()) {
            const fullCode = code.join("");
            console.log("Code entered:", fullCode);
            router.push("/onboarding/profile");
          }
        }}
        disabled={!isCodeComplete()}
      >
        <Text style={styles.continueButtonText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topContainer: {
    width: "100%",
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  backButtonWrapper: {
    position: "absolute",
    left: 4,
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
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  codeField: {
    backgroundColor: "#F5F5F5",
    width: 55,
    height: 55,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "transparent",
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    color: "#000",
  },
  activeCodeField: {
    borderColor: "#228B22",
    backgroundColor: "#F0FFF0",
  },
  instructionText: {
    color: "gray",
    textAlign: "center",
    fontSize: 14,
  },
  phoneNumberText: {
    color: "gray",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "500",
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

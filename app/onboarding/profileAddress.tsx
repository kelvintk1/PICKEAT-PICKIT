import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

type DeliveryOption = "hand_directly" | "hand_available" | "leave_at_door";

// Ikeja, Lagos coordinates
const LAT = 6.6018;
const LNG = 3.3515;

const MAP_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body, #map { width: 100%; height: 100%; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const map = L.map('map', { zoomControl: false, attributionControl: false })
      .setView([${LAT}, ${LNG}], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    const marker = L.marker([${LAT}, ${LNG}], { draggable: true }).addTo(map);
    marker.on('dragend', function(e) {
      const { lat, lng } = e.target.getLatLng();
      window.ReactNativeWebView.postMessage(JSON.stringify({ lat, lng }));
    });
  </script>
</body>
</html>
`;

export default function SetDeliveryAddress() {
  const router = useRouter();

  const [buildingType, setBuildingType] = useState("Office");
  const [aptSuiteFloor, setAptSuiteFloor] = useState("");
  const [buildingName, setBuildingName] = useState("");
  const [deliveryOption, setDeliveryOption] =
    useState<DeliveryOption>("hand_directly");
  const [instructions, setInstructions] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSetAddress = () => {
    console.log("Address set:", {
      buildingType,
      aptSuiteFloor,
      buildingName,
      deliveryOption,
      instructions,
    });
    // router.push("/onboarding/nextScreen");
  };

  const RadioButton = ({
    value,
    label,
  }: {
    value: DeliveryOption;
    label: string;
  }) => (
    <TouchableOpacity
      style={styles.radioRow}
      onPress={() => setDeliveryOption(value)}
      activeOpacity={0.7}
    >
      <View style={styles.radioOuter}>
        {deliveryOption === value && <View style={styles.radioInner} />}
      </View>
      <Text
        style={[
          styles.radioLabel,
          deliveryOption === value && styles.radioLabelSelected,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
            <Image source={require("@/assets/images/Vector.png")} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Set delivery address</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Map via WebView — works in Expo Go, no native module needed */}
        <View style={styles.mapContainer}>
          <WebView
            source={{ html: MAP_HTML }}
            style={styles.map}
            scrollEnabled={false}
            onMessage={(e) => {
              const { lat, lng } = JSON.parse(e.nativeEvent.data);
              console.log("Pin moved to:", lat, lng);
            }}
          />
        </View>

        <Text style={styles.mapHint}>
          Move the pin to your building entrance to help your courier find you
          faster
        </Text>

        {/* Form */}
        <View style={styles.formContainer}>
          {/* Building Type */}
          <View
            style={[
              styles.inputContainer,
              styles.inputContainerFilled,
              focusedField === "buildingType" && styles.inputContainerFocused,
            ]}
          >
            <Text style={styles.inputLabel}>Building type</Text>
            <TextInput
              style={styles.inputField}
              value={buildingType}
              onChangeText={setBuildingType}
              onFocus={() => setFocusedField("buildingType")}
              onBlur={() => setFocusedField(null)}
              placeholderTextColor="#999"
            />
          </View>

          {/* Apt / Suite / Floor */}
          <View
            style={[
              styles.inputContainer,
              focusedField === "apt" && styles.inputContainerFocused,
            ]}
          >
            <Text style={styles.inputLabelMuted}>Apt / Suite / Floor</Text>
            <TextInput
              style={styles.inputField}
              placeholder="e.g 1208"
              placeholderTextColor="#BDBDBD"
              value={aptSuiteFloor}
              onChangeText={setAptSuiteFloor}
              onFocus={() => setFocusedField("apt")}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Business / Building name */}
          <View
            style={[
              styles.inputContainer,
              focusedField === "buildingName" && styles.inputContainerFocused,
            ]}
          >
            <Text style={styles.inputLabelMuted}>Business / Building name</Text>
            <TextInput
              style={styles.inputField}
              placeholder="e.g Central Tower"
              placeholderTextColor="#BDBDBD"
              value={buildingName}
              onChangeText={setBuildingName}
              onFocus={() => setFocusedField("buildingName")}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>

        {/* Delivery Options */}
        <View style={styles.deliverySection}>
          <RadioButton value="hand_directly" label="Hand it to me Directly" />
          <View style={styles.divider} />
          <RadioButton
            value="hand_available"
            label="Hand to me or who's available"
          />
          <View style={styles.divider} />
          <RadioButton value="leave_at_door" label="Leave it at my door" />
          <View style={styles.divider} />
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsLabel}>
            Instructions for delivery person
          </Text>
          <TextInput
            style={styles.instructionsField}
            placeholder="Example: Please knock instead of using the doorbell"
            placeholderTextColor="#BDBDBD"
            multiline
            numberOfLines={3}
            value={instructions}
            onChangeText={setInstructions}
            textAlignVertical="top"
          />
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Set Address Button */}
      <TouchableOpacity style={styles.setButton} onPress={handleSetAddress}>
        <Text style={styles.setButtonText}>Set address</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 12,
    padding: 8,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },

  // Map
  mapContainer: {
    height: 180,
    width: "100%",
  },
  map: {
    flex: 1,
  },
  mapHint: {
    fontSize: 13,
    color: "#555",
    paddingHorizontal: 20,
    paddingVertical: 12,
    lineHeight: 18,
  },

  // Form inputs
  formContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  inputContainer: {
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
  },
  inputContainerFilled: {
    borderColor: "#228B22",
    backgroundColor: "#F7FBF7",
  },
  inputContainerFocused: {
    borderColor: "#228B22",
    backgroundColor: "#F7FBF7",
  },
  inputLabel: {
    fontSize: 12,
    color: "#228B22",
    marginBottom: 2,
    fontWeight: "500",
  },
  inputLabelMuted: {
    fontSize: 12,
    color: "#999",
    marginBottom: 2,
    fontWeight: "500",
  },
  inputField: {
    fontSize: 15,
    color: "#000",
    padding: 0,
  },

  // Delivery options
  deliverySection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#228B22",
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#228B22",
  },
  radioLabel: {
    fontSize: 15,
    color: "#333",
  },
  radioLabelSelected: {
    color: "#228B22",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#F0F0F0",
  },

  // Instructions
  instructionsContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  instructionsLabel: {
    fontSize: 13,
    color: "#555",
    marginBottom: 8,
    fontWeight: "500",
  },
  instructionsField: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#000",
    minHeight: 80,
    backgroundColor: "#FAFAFA",
  },

  // Button
  setButton: {
    backgroundColor: "#228B22",
    width: "90%",
    paddingVertical: 16,
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 15,
    marginVertical: 16,
  },
  setButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});
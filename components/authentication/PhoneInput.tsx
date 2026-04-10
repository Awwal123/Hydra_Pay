// PhoneInput.tsx
import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import CountryPicker from "react-native-country-picker-modal";
import { SafeAreaView } from "react-native-safe-area-context";

interface PhoneInputProps {
  countryCode: string;
  callingCode: string;
  phoneNumber: string;
  onPhoneNumberChange: (text: string) => void;
  onCountryChange: (countryCode: string, callingCode: string) => void;
  phoneNumberError: string;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  countryCode,
  callingCode,
  phoneNumber,
  onPhoneNumberChange,
  onCountryChange,
  phoneNumberError,
}) => {
  const [showCountryPicker, setShowCountryPicker] = React.useState(false);

  return (
    <>
      <View style={styles.phoneInputContainer}>
        <TouchableOpacity
          style={styles.countryPicker}
          onPress={() => setShowCountryPicker(true)}
        >
          <CountryPicker
            countryCode={countryCode as any}
            withFilter
            withFlag
            withCallingCode
            withCountryNameButton={false}
            visible={showCountryPicker}
            onSelect={(country) => {
              onCountryChange(country.cca2, country.callingCode[0]);
              setShowCountryPicker(false);
            }}
            onClose={() => setShowCountryPicker(false)}
          />
          <Text style={styles.callingCode}>+{callingCode}</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.phoneInput}
          placeholder="801234567"
          value={phoneNumber}
          onChangeText={onPhoneNumberChange}
          keyboardType="phone-pad"
          placeholderTextColor="#6B7280"
          maxLength={10}
        />
      </View>
      {phoneNumberError && (
        <Text style={styles.errorText}>{phoneNumberError}</Text>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  phoneInputContainer: {
    flexDirection: "row",
  },
  countryPicker: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    marginRight: 8,
    marginTop: 10,
  },
  callingCode: {
    marginLeft: 4,
    color: "#111827",
  },
  phoneInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 8,
    fontSize: 16,
    color: "#111827",
    marginTop: 10,
  },
  errorText: {
    color: "#EF4444",
    fontSize: 12,
    marginTop: 4,
  },
});

export default PhoneInput;

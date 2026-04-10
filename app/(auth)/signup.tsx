import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Linking,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";

import { Logo } from "@/components/onboarding/Logo";
import PhoneInput from "@/components/authentication/PhoneInput";
import PasswordInput from "@/components/authentication/PasswordInput";

const RegisterScreen = () => {
  const [countryCode, setCountryCode] = useState<string>("NG");
  const [callingCode, setCallingCode] = useState("234");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [fullName, setFullName] = useState("");
  const [fullNameError, setFullNameError] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);



  function validateEmail() {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return emailRegex.test(email?.trim());
  }

  const hasError = () => {
    const error = {
      emailError: "",
      phoneNumberError: "",
      fullNameError: "",
      passwordError: "",
      confirmPasswordError: "",
    };

    if (email.length === 0) {
      error.emailError = "Email is required";
    } else if (!validateEmail()) {
      error.emailError = "Invalid email address";
    }

    if (phoneNumber.length != 10) {
      error.phoneNumberError = "Invalid Phone number pattern '915****907'";
    }

    const fullNameArray = fullName?.trim().split(" ");
    if (fullName.length == 0) {
      error.fullNameError = "Full Name is required";
    } else if (fullNameArray.length < 2) {
      error.fullNameError = "Both first & last name is required";
    }

    if (password.length < 6) {
      error.passwordError = "Min of six character";
    }

    if (confirmPassword !== password) {
      error.confirmPasswordError = "Passwords don't match";
    }

    setFullNameError(error.fullNameError);
    setPhoneNumberError(error.phoneNumberError);
    setEmailError(error.emailError);
    setPasswordError(error.passwordError);
    setConfirmPasswordError(error.confirmPasswordError);

    return Object.values(error).some((item) => item.length !== 0);
  };

  const handleRegister =  () => {
    router.replace("/(tabs)")

  };

  const navigateToSignIn = () => {
    router.replace("/(auth)/signin");
  };

    const openTermsAndConditions = () => {
    Linking.openURL("https://cushyaccess.com/terms-and-conditions/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView style={styles.keyboardView}>
        <View style={styles.content}>
          <Logo />

          <Text style={styles.title}>Welcome</Text>

          <View style={styles.accountPrompt}>
            <Text style={styles.promptText}>Already have an account? </Text>
            <TouchableOpacity onPress={navigateToSignIn}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>
              Phone number <Text style={styles.required}>*</Text>
            </Text>
            <PhoneInput
              countryCode={countryCode}
              callingCode={callingCode}
              phoneNumber={phoneNumber}
              onPhoneNumberChange={setPhoneNumber}
              onCountryChange={(code, calling) => {
                setCountryCode(code);
                setCallingCode(calling);
              }}
              phoneNumberError={phoneNumberError}
            />
            <Text style={styles.label}>
              Email address <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="example@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#6B7280"
              />
              <Feather
                name="mail"
                size={20}
                color="#6B7280"
                style={styles.inputIcon}
              />
            </View>
            {emailError && <Text style={styles.required}>{emailError}</Text>}
            <Text style={styles.label}>
              Full name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="enter first name"
              value={fullName}
              onChangeText={setFullName}
              placeholderTextColor="#6B7280"
            />
            {fullNameError && (
              <Text style={styles.required}>{fullNameError}</Text>
            )}

            <Text style={styles.label}>
              Password <Text style={styles.required}>*</Text>
            </Text>
            <PasswordInput
              password={password}
              setPassword={setPassword}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              errorText={passwordError}
            />

            <Text style={styles.label}>
              Re-type Password <Text style={styles.required}>*</Text>
            </Text>
            <PasswordInput
              password={confirmPassword}
              setPassword={setConfirmPassword}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              errorText={confirmPasswordError}
            />

            <View style={styles.termsContainer}>
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setAgreedToTerms(!agreedToTerms)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    agreedToTerms && styles.checkboxChecked,
                  ]}
                >
                  {agreedToTerms && (
                    <Feather name="check" size={16} color="#FFFFFF" />
                  )}
                </View>
                <View style={styles.termsTextContainer}>
                  <Text style={styles.termsText}>I agree to the </Text>
                  <TouchableOpacity onPress={openTermsAndConditions}>
                    <Text style={styles.termsLink}>Terms and Conditions</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.registerButton,
                !agreedToTerms && styles.registerButtonDisabled,
              ]}
              onPress={handleRegister}
              activeOpacity={0.8}
              disabled={!agreedToTerms || isLoading}
            >
              <Text style={[styles.registerButtonText]}>
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  "Create your account"
                )}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingBottom: 30,
  },

  vendorPrompt: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },
  vendorLink: {
    color: "#1C0770",
    fontSize: 14,
    fontWeight: "500",
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  accountPrompt: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 19,
  },
  promptText: {
    color: "#6B7280",
    fontSize: 14,
  },
  loginLink: {
    color: "#1C0770",
    fontSize: 14,
    fontWeight: "500",
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
    marginTop: 16,
  },
  required: {
    color: "#EF4444",
  },
  phoneInputContainer: {
    flexDirection: "row",
    marginBottom: 3,
  },
  countryPicker: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    marginRight: 8,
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
  },
  inputContainer: {
    // marginBottom: 16,
    position: "relative",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 11,
    fontSize: 16,
    color: "#111827",
    // marginBottom: 16,
  },
  inputIcon: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  registerButton: {
    backgroundColor: "#1C0770",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginTop: 8,
  },
  registerButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  guestButton: {
    alignItems: "center",
    marginTop: 16,
  },
  guestButtonText: {
    color: "#1C0770",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    paddingTop: 10,
  },
  termsContainer: {
    marginBottom: 20,
  marginTop: 10,
  },
  
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 4,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#1C0770",
    borderColor: "#1C0770",
    marginTop: 8,
  },
  termsTextContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    flex: 1,
    marginTop: 8,
  },
  termsText: {
    fontSize: 14,
    color: "#6B7280",
  },
  termsLink: {
    fontSize: 14,
    color: "#7C3AED",
    textDecorationLine: "underline",
  },
  registerButtonDisabled: {
    opacity: 0.5,
  },
});

export default RegisterScreen;

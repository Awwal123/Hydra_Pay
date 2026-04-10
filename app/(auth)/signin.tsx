import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import { Logo } from "@/components/onboarding/Logo";
import { SafeAreaView } from "react-native-safe-area-context";

enum Options {
  EMAIL = "EMAIL",
  MOBILE = "MOBILE",
  SOCIAL_LOGIN = "SOCIAL_LOGIN",
}

const LoginScreen = () => {
  const [emailOrPhoneNumber, setEmailOrPhoneNumber] = useState("");
  const [emailOrPhoneNumberError, setEmailOrPhoneNumberError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [signInOption, setSignInOption] = useState<Options>(Options.EMAIL);
  const [isLoading, setIsLoading] = useState(false);

  function validateEmail() {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(emailOrPhoneNumber?.trim());
  }
  const anyError = () => {
    let errorExists = false;

    if (signInOption === Options.EMAIL && !validateEmail()) {
      setEmailOrPhoneNumberError("Invalid email address");
      errorExists = true;
    } else if (
      signInOption === Options.MOBILE &&
      emailOrPhoneNumber.length !== 10
    ) {
      setEmailOrPhoneNumberError("Invalid phone number format");
      errorExists = true;
    }

    if (password.length === 0) {
      setPasswordError("Password is required");
      errorExists = true;
    }

    return errorExists;
  };

  const handleLogin = () => {
    router.replace("/(tabs)")
  };

  const navigateToSignUp = () => {
    router.replace("/(auth)/signup");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <View style={styles.content}>
            <Logo />

            <Text style={styles.title}>Welcome</Text>

            <View style={styles.accountPrompt}>
              <Text style={styles.promptText}>Don't have an account? </Text>
              <TouchableOpacity onPress={navigateToSignUp}>
                <Text style={styles.registerLink}>Register</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder={`Enter your ${
                    signInOption == Options.EMAIL ? "Email" : "Phone Number"
                  }`}
                  value={emailOrPhoneNumber}
                  onChangeText={setEmailOrPhoneNumber}
                  keyboardType={
                    signInOption == Options.EMAIL
                      ? "email-address"
                      : "phone-pad"
                  }
                  placeholderTextColor="#6B7280"
                />
                {emailOrPhoneNumberError && (
                  <Text style={styles.errorText}>
                    {emailOrPhoneNumberError}
                  </Text>
                )}
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder={"Password"}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholderTextColor="#6B7280"
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Feather
                    name={showPassword ? "eye" : "eye-off"}
                    size={20}
                    color="#6B7280"
                  />
                </TouchableOpacity>
                {passwordError && (
                  <Text style={styles.errorText}>{passwordError}</Text>
                )}
              </View>

              <TouchableOpacity
                style={styles.loginButton}
                onPress={handleLogin}
                activeOpacity={0.8}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.loginButtonText}>Log in</Text>
                )}
              </TouchableOpacity>

              <View style={styles.rememberContainer}>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => setRememberMe(!rememberMe)}
                >
                  {rememberMe && (
                    <Feather name="check" size={14} color="#1C0770" />
                  )}
                </TouchableOpacity>
                <Text style={styles.rememberText}>Remember me</Text>
                <TouchableOpacity style={styles.resetContainer}>
                  <Text style={styles.resetText}>Reset password?</Text>
                </TouchableOpacity>
              </View>

              {/* <View style={styles.dividerContainer}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.divider} />
              </View> */}
              {/* 
              <SocialButton
                icon={<AntDesign name="google" size={24} color="black" />}
                title="Continue with Google"
                onPress={() => {}}
              />

              <SocialButton
                icon={
                  signInOption == Options.MOBILE ? (
                    <AntDesign name="mail" size={24} color="black" />
                  ) : (
                    <AntDesign name="phone" size={24} color="black" />
                  )
                }
                title={`Continue with ${
                  signInOption == Options.EMAIL ? "Phone Number" : "Email"
                }`}
                onPress={() =>
                  setSignInOption((opt) =>
                    opt == Options.EMAIL ? Options.MOBILE : Options.EMAIL
                  )
                }
              /> */}

              <View style={styles.footerContainer}>
                <Text style={styles.footerText}>Are you new here? </Text>
                <TouchableOpacity onPress={navigateToSignUp}>
                  <Text style={styles.createAccountLink}>
                    Create new account
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Add vendor sign-in prompt */}
              {/*<View style={styles.vendorPrompt}>*/}
              {/*  <Text style={styles.promptText}>Are you a vendor? </Text>*/}
              {/*  <TouchableOpacity onPress={navigateToVendorSignIn}>*/}
              {/*    <Text style={styles.vendorLink}>Sign in as a vendor</Text>*/}
              {/*  </TouchableOpacity>*/}
              {/*</View>*/}
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingBottom: 30,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  accountPrompt: {
    flexDirection: "row",
    marginBottom: 24,
  },
  promptText: {
    color: "#6B7280",
    fontSize: 14,
  },
  registerLink: {
    color: "#1C0770",
    fontSize: 14,
    fontWeight: "500",
  },
  form: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: 16,
    position: "relative",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: "#111827",
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  loginButton: {
    backgroundColor: "#1C0770",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
    marginTop: 8,
  },
  loginButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 24,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 4,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rememberText: {
    color: "#6B7280",
    fontSize: 14,
  },
  resetContainer: {
    marginLeft: "auto",
  },
  resetText: {
    color: "#1C0770",
    fontSize: 14,
    fontWeight: "500",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  dividerText: {
    color: "#6B7280",
    paddingHorizontal: 16,
    fontSize: 14,
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  footerText: {
    color: "#6B7280",
    fontSize: 14,
  },
  createAccountLink: {
    color: "#1C0770",
    fontSize: 14,
    fontWeight: "500",
  },
  errorText: {
    color: "#EF4444",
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
});

export default LoginScreen;

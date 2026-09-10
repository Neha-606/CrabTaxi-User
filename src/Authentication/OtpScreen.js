import React, { useRef, useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

import { ThemeContext } from "../Theme/ThemeContext";
import { verifyEmailOtp, resendVerificationOtp } from "../api/AuthApi";

const OtpScreen = ({ navigation, route }) => {
  const { theme } = useContext(ThemeContext);

  // Email should be passed from Register screen
  const email = route?.params?.email;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const inputs = useRef([]);

  const handleChange = (text, index) => {
    // Allow only numbers
    const number = text.replace(/[^0-9]/g, "");

    const newOtp = [...otp];
    newOtp[index] = number;
    setOtp(newOtp);

    // Move to next input
    if (number && index < 5) {
      inputs.current[index + 1]?.focus();
    }

    // DO NOT navigate here
    // Backend verification must happen first
  };

  const handleBackspace = (key, index) => {
    if (
      key === "Backspace" &&
      otp[index] === "" &&
      index > 0
    ) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter the complete 6-digit OTP.");
      return;
    }

    if (!email) {
      Alert.alert(
        "Email missing",
        "Unable to verify email. Please register again."
      );
      return;
    }

    try {
      setLoading(true);

      console.log("VERIFY EMAIL:", email);
      console.log("VERIFY OTP:", enteredOtp);

      const response = await verifyEmailOtp(email, enteredOtp);

      console.log("VERIFY OTP RESPONSE:", response);

      Alert.alert(
        "Success",
        "Your email has been verified successfully.",
        [
          {
            text: "OK",
            onPress: () => navigation.replace("Main"),
          },
        ]
      );
    } catch (error) {
      console.log(
        "VERIFY OTP ERROR:",
        error.response?.data || error.message
      );

      const message =
        error.response?.data?.message ||
        "Invalid or expired OTP. Please try again.";

      Alert.alert("Verification Failed", message);

      // Clear OTP after failed verification
      setOtp(["", "", "", "", "", ""]);

      inputs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      Alert.alert(
        "Email missing",
        "Unable to resend OTP. Please register again."
      );
      return;
    }

    try {
      setResending(true);

      console.log("RESENDING OTP TO:", email);

      const response = await resendVerificationOtp(email);

      console.log("RESEND OTP RESPONSE:", response);

      Alert.alert(
        "OTP Sent",
        "A new verification code has been sent to your email."
      );

      // Clear old OTP
      setOtp(["", "", "", "", "", ""]);

      inputs.current[0]?.focus();
    } catch (error) {
      console.log(
        "RESEND OTP ERROR:",
        error.response?.data || error.message
      );

      const message =
        error.response?.data?.message ||
        "Unable to resend OTP. Please try again.";

      Alert.alert("Resend Failed", message);
    } finally {
      setResending(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <Text
        style={[
          styles.title,
          { color: theme.text },
        ]}
      >
        Please enter your{"\n"}
        One Time Password (OTP)
      </Text>

      {email && (
        <Text
          style={[
            styles.emailText,
            { color: theme.text },
          ]}
        >
          OTP sent to {email}
        </Text>
      )}

      <View style={styles.otpContainer}>
        {otp.map((value, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              inputs.current[index] = ref;
            }}
            style={[
              styles.otpBox,
              {
                color: theme.text,
                backgroundColor: theme.background,
              },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={value}
            onChangeText={(text) =>
              handleChange(text, index)
            }
            onKeyPress={({ nativeEvent }) =>
              handleBackspace(nativeEvent.key, index)
            }
            editable={!loading}
          />
        ))}
      </View>

      <TouchableOpacity
        style={[
          styles.verifyBtn,
          loading && styles.disabledBtn,
        ]}
        onPress={handleVerify}
        disabled={loading}
      >
        <Text
          style={[
            styles.verifyText,
            { color: theme.background },
          ]}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.resendBtn,
          resending && styles.disabledBtn,
        ]}
        onPress={handleResend}
        disabled={resending}
      >
        <Text
          style={[
            styles.resendText,
            { color: theme.background },
          ]}
        >
          {resending ? "Sending..." : "Resend code"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "500",
    marginTop: 40,
    marginBottom: 15,
    textAlign: "center",
  },

  emailText: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 30,
  },

  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  otpBox: {
    width: 45,
    height: 50,
    borderWidth: 1.5,
    borderColor: "#00bf63",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 18,
  },

  verifyBtn: {
    backgroundColor: "#00bf63",
    alignSelf: "center",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    marginBottom: 15,
  },

  verifyText: {
    fontSize: 16,
    fontWeight: "600",
  },

  resendBtn: {
    backgroundColor: "#00bf63",
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },

  resendText: {
    fontSize: 16,
    fontWeight: "500",
  },

  disabledBtn: {
    opacity: 0.6,
  },
});
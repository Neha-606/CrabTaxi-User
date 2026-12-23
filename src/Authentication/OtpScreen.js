
import React, { useRef, useState, useContext } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import { ThemeContext } from '../Theme/ThemeContext';

import {
  verifyEmailOtp,
  resendVerificationOtp,
} from '../api/AuthApi';

const OtpScreen = ({ navigation, route }) => {
  const { theme } = useContext(ThemeContext);

  // Email passed from Register screen
  const email = route?.params?.email;

  const [otp, setOtp] = useState([
    '',
    '',
    '',
    '',
    '',
    '',
  ]);

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const inputs = useRef([]);

  const handleChange = (text, index) => {
    // Allow only numbers
    const number = text.replace(/[^0-9]/g, '');

    const newOtp = [...otp];
    newOtp[index] = number;

    setOtp(newOtp);

    // Move to next input
    if (number && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (key, index) => {
    if (
      key === 'Backspace' &&
      otp[index] === '' &&
      index > 0
    ) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const enteredOtp = otp.join('');

    if (enteredOtp.length !== 6) {
      Alert.alert(
        'Invalid OTP',
        'Please enter the complete 6-digit OTP.'
      );
      return;
    }

    if (!email) {
      Alert.alert(
        'Email missing',
        'Unable to verify email. Please register again.'
      );
      return;
    }

    try {
      setLoading(true);

      console.log('VERIFY EMAIL:', email);
      console.log('VERIFY OTP:', enteredOtp);

      const response = await verifyEmailOtp(
        email,
        enteredOtp
      );

      console.log('VERIFY OTP RESPONSE:', response);

      Alert.alert(
        'Success',
        'Your email has been verified successfully.',
        [
          {
            text: 'Continue',
            onPress: () => navigation.replace('Main'),
          },
        ]
      );
    } catch (error) {
      console.log(
        'VERIFY OTP ERROR:',
        error?.response?.data || error?.message
      );

      const message =
        error?.response?.data?.message ||
        'Invalid or expired OTP. Please try again.';

      Alert.alert(
        'Verification Failed',
        message
      );

      // Clear OTP after failed verification
      setOtp([
        '',
        '',
        '',
        '',
        '',
        '',
      ]);

      inputs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      Alert.alert(
        'Email missing',
        'Unable to resend OTP. Please register again.'
      );
      return;
    }

    try {
      setResending(true);

      console.log(
        'RESENDING OTP TO:',
        email
      );

      const response =
        await resendVerificationOtp(email);

      console.log(
        'RESEND OTP RESPONSE:',
        response
      );

      Alert.alert(
        'OTP Sent',
        'A new verification code has been sent to your email.'
      );

      // Clear old OTP
      setOtp([
        '',
        '',
        '',
        '',
        '',
        '',
      ]);

      inputs.current[0]?.focus();
    } catch (error) {
      console.log(
        'RESEND OTP ERROR:',
        error?.response?.data || error?.message
      );

      const message =
        error?.response?.data?.message ||
        'Unable to resend OTP. Please try again.';

      Alert.alert(
        'Resend Failed',
        message
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ================= HEADER ICON ================= */}

          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor:
                  theme.primary,
              },
            ]}
          >
            <Ionicons
              name="mail-open-outline"
              size={38}
              color={theme.buttonText}
            />
          </View>

          {/* ================= TITLE ================= */}

          <Text
            style={[
              styles.title,
              {
                color: theme.text,
              },
            ]}
          >
            Verify your email
          </Text>

          <Text
            style={[
              styles.subtitle,
              {
                color:
                  theme.secondaryText ||
                  '#777777',
              },
            ]}
          >
            We've sent a 6-digit verification
            code to your email address.
          </Text>

          {/* ================= EMAIL CARD ================= */}

          {email && (
            <View
              style={[
                styles.emailCard,
                {
                  backgroundColor:
                    theme.card ||
                    theme.surface ||
                    '#F5F5F5',
                },
              ]}
            >
              <View
                style={[
                  styles.emailIcon,
                  {
                    backgroundColor:
                      theme.primary + '18',
                  },
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={theme.primary}
                />
              </View>

              <View style={styles.emailContent}>
                <Text
                  style={[
                    styles.emailLabel,
                    {
                      color:
                        theme.secondaryText ||
                        '#777777',
                    },
                  ]}
                >
                  Verification code sent to
                </Text>

                <Text
                  style={[
                    styles.emailText,
                    {
                      color: theme.text,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {email}
                </Text>
              </View>
            </View>
          )}

          {/* ================= OTP SECTION ================= */}

          <View style={styles.otpSection}>
            <Text
              style={[
                styles.sectionTitle,
                {
                  color: theme.text,
                },
              ]}
            >
              Enter verification code
            </Text>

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
                      backgroundColor:
                        theme.card ||
                        theme.surface ||
                        theme.background,
                      borderColor: value
                        ? theme.primary
                        : theme.border ||
                          '#D9D9D9',
                    },
                  ]}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={value}
                  onChangeText={(text) =>
                    handleChange(
                      text,
                      index
                    )
                  }
                  onKeyPress={({
                    nativeEvent,
                  }) =>
                    handleBackspace(
                      nativeEvent.key,
                      index
                    )
                  }
                  editable={!loading}
                  selectTextOnFocus
                />
              ))}
            </View>

            <Text
              style={[
                styles.otpHint,
                {
                  color:
                    theme.secondaryText ||
                    '#777777',
                },
              ]}
            >
              Enter the code you received in
              your email
            </Text>
          </View>

          {/* ================= VERIFY BUTTON ================= */}

          <TouchableOpacity
            activeOpacity={0.85}
            style={[
              styles.verifyBtn,
              {
                backgroundColor:
                  theme.primary,
              },
              loading &&
                styles.disabledBtn,
            ]}
            onPress={handleVerify}
            disabled={loading}
          >
            {loading ? (
              <>
                <ActivityIndicator
                  size="small"
                  color={theme.buttonText}
                />

                <Text
                  style={[
                    styles.verifyText,
                    {
                      color:
                        theme.buttonText,
                    },
                  ]}
                >
                  Verifying...
                </Text>
              </>
            ) : (
              <>
                <Text
                  style={[
                    styles.verifyText,
                    {
                      color:
                        theme.buttonText,
                    },
                  ]}
                >
                  Verify Email
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={theme.buttonText}
                />
              </>
            )}
          </TouchableOpacity>

          {/* ================= RESEND ================= */}

          <View style={styles.resendSection}>
            <Text
              style={[
                styles.resendLabel,
                {
                  color:
                    theme.secondaryText ||
                    '#777777',
                },
              ]}
            >
              Didn't receive the code?
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleResend}
              disabled={resending || loading}
            >
              <Text
                style={[
                  styles.resendText,
                  {
                    color:
                      theme.primary,
                  },
                  (resending ||
                    loading) &&
                    styles.resendDisabled,
                ]}
              >
                {resending
                  ? 'Sending...'
                  : 'Resend code'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* ================= SECURITY INFO ================= */}

          <View
            style={[
              styles.securityBox,
              {
                backgroundColor:
                  theme.primary + '10',
                borderColor:
                  theme.primary + '25',
              },
            ]}
          >
            <View
              style={[
                styles.securityIcon,
                {
                  backgroundColor:
                    theme.primary + '18',
                },
              ]}
            >
              <Ionicons
                name="shield-checkmark-outline"
                size={21}
                color={theme.primary}
              />
            </View>

            <View
              style={styles.securityContent}
            >
              <Text
                style={[
                  styles.securityTitle,
                  {
                    color: theme.text,
                  },
                ]}
              >
                Your account is secure
              </Text>

              <Text
                style={[
                  styles.securityText,
                  {
                    color:
                      theme.secondaryText ||
                      '#777777',
                  },
                ]}
              >
                Never share your verification
                code with anyone.
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  /* ================= SAFE AREA ================= */

  safeArea: {
    flex: 1,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 35,
    paddingBottom: 30,
  },

  /* ================= ICON ================= */

  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 24,

    alignSelf: 'center',

    alignItems: 'center',
    justifyContent: 'center',

    marginBottom: 22,

    elevation: 5,

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.15,
    shadowRadius: 7,
  },

  /* ================= TITLE ================= */

  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.4,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',

    marginTop: 8,

    paddingHorizontal: 15,
  },

  /* ================= EMAIL ================= */

  emailCard: {
    width: '100%',

    flexDirection: 'row',

    alignItems: 'center',

    borderRadius: 16,

    padding: 14,

    marginTop: 25,
  },

  emailIcon: {
    width: 42,
    height: 42,

    borderRadius: 13,

    alignItems: 'center',
    justifyContent: 'center',
  },

  emailContent: {
    flex: 1,
    marginLeft: 12,
  },

  emailLabel: {
    fontSize: 11,
    fontWeight: '500',

    marginBottom: 3,
  },

  emailText: {
    fontSize: 14,
    fontWeight: '700',
  },

  /* ================= OTP ================= */

  otpSection: {
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 13,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  otpBox: {
    width: 48,
    height: 56,

    borderWidth: 1.5,

    borderRadius: 14,

    textAlign: 'center',

    fontSize: 21,
    fontWeight: '700',

    elevation: 1,

    shadowOffset: {
      width: 0,
      height: 1,
    },

    shadowOpacity: 0.04,
    shadowRadius: 2,
  },

  otpHint: {
    fontSize: 12,

    textAlign: 'center',

    marginTop: 12,
  },

  /* ================= VERIFY BUTTON ================= */

  verifyBtn: {
    width: '100%',
    minHeight: 56,

    borderRadius: 16,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 28,

    gap: 10,

    elevation: 4,

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  verifyText: {
    fontSize: 16,
    fontWeight: '800',
  },

  disabledBtn: {
    opacity: 0.6,
  },

  /* ================= RESEND ================= */

  resendSection: {
    flexDirection: 'row',

    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 20,

    gap: 5,
  },

  resendLabel: {
    fontSize: 13,
  },

  resendText: {
    fontSize: 13,
    fontWeight: '800',
  },

  resendDisabled: {
    opacity: 0.5,
  },

  /* ================= SECURITY ================= */

  securityBox: {
    flexDirection: 'row',

    alignItems: 'center',

    width: '100%',

    borderRadius: 16,

    borderWidth: 1,

    padding: 14,

    marginTop: 28,
  },

  securityIcon: {
    width: 42,
    height: 42,

    borderRadius: 13,

    alignItems: 'center',
    justifyContent: 'center',
  },

  securityContent: {
    flex: 1,
    marginLeft: 12,
  },

  securityTitle: {
    fontSize: 13,
    fontWeight: '700',

    marginBottom: 3,
  },

  securityText: {
    fontSize: 11,
    lineHeight: 17,
  },
});


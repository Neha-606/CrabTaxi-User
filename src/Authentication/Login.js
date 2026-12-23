import React, { useState, useContext } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { loginUser, forgotPassword } from '../api/AuthApi';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../Theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation }) => {
  const { setUser } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = value =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  /* =========================
     FORGOT PASSWORD
  ========================== */
  const handleForgotPassword = async () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setEmailError('Enter your email address first.');
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    try {
      const response = await forgotPassword(trimmedEmail);

      console.log(
        'Forgot Password Response:',
        response,
      );

      Alert.alert(
        'Forgot Password',
        response?.message ||
          'Password reset instructions have been sent to your email.',
      );
    } catch (error) {
      console.log(
        'Forgot Password Error:',
        error,
      );

      Alert.alert(
        'Error',
        error?.response?.data?.message ||
          error?.message ||
          'Something went wrong. Please try again.',
      );
    }
  };

  /* =========================
     LOGIN
  ========================== */
  const handleLogin = async () => {
    let valid = true;

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setEmailError('Email is required.');
      valid = false;
    } else if (!validateEmail(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError('Password is required.');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (!valid) {
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({
        email: trimmedEmail,
        password,
      });

      console.log(
        'FULL LOGIN RESPONSE:',
        JSON.stringify(response, null, 2),
      );

      if (response?.success) {
        /* Save User */
        if (response?.data?.user) {
          await AsyncStorage.setItem(
            'user',
            JSON.stringify(response.data.user),
          );

          setUser(response.data.user);
        }

        /* Save Token */
        if (response?.data?.token) {
          await AsyncStorage.setItem(
            'token',
            response.data.token,
          );
        }

        setEmail('');
        setPassword('');

        navigation.replace('Main');
      } else {
        Alert.alert(
          'Login Failed',
          response?.message ||
            'Invalid email or password.',
        );
      }
    } catch (error) {
      console.log('LOGIN ERROR:', error);

      Alert.alert(
        'Login Failed',
        error?.response?.data?.message ||
          error?.message ||
          'Invalid credentials or server error.',
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     REGISTER
  ========================== */
  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.content}>

            {/* =========================
                LOGO
            ========================== */}
            <View style={styles.logoContainer}>
              <Image
                source={require('../assets/logo2.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            {/* =========================
                HEADER
            ========================== */}
            <View style={styles.headingContainer}>
              <Text
                style={[
                  styles.title,
                  { color: theme.text },
                ]}
              >
                Welcome Back
              </Text>

              <Text
                style={[
                  styles.subtitle,
                  {
                    color:
                      theme.secondaryText || '#777',
                  },
                ]}
              >
                Sign in to continue to your account
              </Text>
            </View>

            {/* =========================
                LOGIN FORM
            ========================== */}
            <View style={styles.formContainer}>

              {/* Email */}
              <View style={styles.fieldWrapper}>
                <Text
                  style={[
                    styles.label,
                    { color: theme.text },
                  ]}
                >
                  Email Address
                </Text>

                <View
                  style={[
                    styles.inputContainer,
                    {
                      backgroundColor:
                        theme.card ||
                        theme.surface ||
                        theme.background,
                      borderColor: emailError
                        ? '#EF4444'
                        : theme.border ||
                          `${theme.primary}45`,
                    },
                  ]}
                >
                  <Icon
                    name="mail-outline"
                    size={21}
                    color={
                      emailError
                        ? '#EF4444'
                        : theme.primary
                    }
                    style={styles.leftIcon}
                  />

                  <TextInput
                    style={[
                      styles.input,
                      { color: theme.text },
                    ]}
                    placeholder="Enter your email"
                    placeholderTextColor={
                      theme.secondaryText || '#999'
                    }
                    value={email}
                    onChangeText={text => {
                      setEmail(text);

                      if (emailError) {
                        setEmailError('');
                      }
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                {emailError ? (
                  <View style={styles.errorContainer}>
                    <Icon
                      name="alert-circle-outline"
                      size={15}
                      color="#EF4444"
                    />

                    <Text style={styles.errorText}>
                      {emailError}
                    </Text>
                  </View>
                ) : null}
              </View>

              {/* Password */}
              <View style={styles.fieldWrapper}>
                <View style={styles.labelRow}>
                  <Text
                    style={[
                      styles.label,
                      { color: theme.text },
                    ]}
                  >
                    Password
                  </Text>

                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={handleForgotPassword}
                  >
                    <Text
                      style={[
                        styles.forgotText,
                        { color: theme.primary },
                      ]}
                    >
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>
                </View>

                <View
                  style={[
                    styles.inputContainer,
                    {
                      backgroundColor:
                        theme.card ||
                        theme.surface ||
                        theme.background,
                      borderColor: passwordError
                        ? '#EF4444'
                        : theme.border ||
                          `${theme.primary}45`,
                    },
                  ]}
                >
                  <Icon
                    name="lock-closed-outline"
                    size={21}
                    color={
                      passwordError
                        ? '#EF4444'
                        : theme.primary
                    }
                    style={styles.leftIcon}
                  />

                  <TextInput
                    style={[
                      styles.input,
                      { color: theme.text },
                    ]}
                    placeholder="Enter your password"
                    placeholderTextColor={
                      theme.secondaryText || '#999'
                    }
                    value={password}
                    onChangeText={text => {
                      setPassword(text);

                      if (passwordError) {
                        setPasswordError('');
                      }
                    }}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />

                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={styles.eyeButton}
                    onPress={() =>
                      setShowPassword(
                        prev => !prev,
                      )
                    }
                  >
                    <Icon
                      name={
                        showPassword
                          ? 'eye-off-outline'
                          : 'eye-outline'
                      }
                      size={22}
                      color={theme.primary}
                    />
                  </TouchableOpacity>
                </View>

                {passwordError ? (
                  <View style={styles.errorContainer}>
                    <Icon
                      name="alert-circle-outline"
                      size={15}
                      color="#EF4444"
                    />

                    <Text style={styles.errorText}>
                      {passwordError}
                    </Text>
                  </View>
                ) : null}
              </View>

              {/* Login Button */}
              <TouchableOpacity
                activeOpacity={0.85}
                style={[
                  styles.loginButton,
                  {
                    backgroundColor:
                      theme.primary,
                    opacity: loading ? 0.75 : 1,
                  },
                ]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator
                    size="small"
                    color={
                      theme.buttonText ||
                      '#FFFFFF'
                    }
                  />
                ) : (
                  <>
                    <Text
                      style={[
                        styles.loginButtonText,
                        {
                          color:
                            theme.buttonText ||
                            '#FFFFFF',
                        },
                      ]}
                    >
                      SIGN IN
                    </Text>

                    <Icon
                      name="arrow-forward"
                      size={20}
                      color={
                        theme.buttonText ||
                        '#FFFFFF'
                      }
                    />
                  </>
                )}
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.dividerContainer}>
                <View
                  style={[
                    styles.divider,
                    {
                      backgroundColor:
                        theme.border ||
                        'rgba(128,128,128,0.2)',
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.dividerText,
                    {
                      color:
                        theme.secondaryText ||
                        '#999',
                    },
                  ]}
                >
                  OR
                </Text>

                <View
                  style={[
                    styles.divider,
                    {
                      backgroundColor:
                        theme.border ||
                        'rgba(128,128,128,0.2)',
                    },
                  ]}
                />
              </View>

              {/* Register */}
              <View style={styles.registerContainer}>
                <Text
                  style={[
                    styles.registerText,
                    {
                      color:
                        theme.secondaryText ||
                        '#777',
                    },
                  ]}
                >
                  Don't have an account?
                </Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={handleRegister}
                >
                  <Text
                    style={[
                      styles.registerLink,
                      {
                        color: theme.primary,
                      },
                    ]}
                  >
                    {' '}
                    Create Account
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Security Info */}
              <View
                style={[
                  styles.securityBox,
                  {
                    backgroundColor:
                      `${theme.primary}10`,
                    borderColor:
                      `${theme.primary}25`,
                  },
                ]}
              >
                <Icon
                  name="shield-checkmark-outline"
                  size={20}
                  color={theme.primary}
                />

                <Text
                  style={[
                    styles.securityText,
                    {
                      color:
                        theme.secondaryText ||
                        '#777',
                    },
                  ]}
                >
                  Your account information is
                  protected and secure.
                </Text>
              </View>

            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 25,
  },

  /* Logo */
  logoContainer: {
    alignItems: 'center',
    marginBottom: 28,
  },

  logo: {
    width: 190,
    height: 80,
  },

  /* Heading */
  headingContainer: {
    marginBottom: 28,
  },

  title: {
    fontSize: 29,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 7,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
  },

  /* Form */
  formContainer: {
    width: '100%',
  },

  fieldWrapper: {
    marginBottom: 18,
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },

  forgotText: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },

  /* Inputs */
  inputContainer: {
    minHeight: 57,
    borderWidth: 1,
    borderRadius: 15,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 13,
  },

  leftIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    minHeight: 55,
    fontSize: 15,
    paddingVertical: 0,
  },

  eyeButton: {
    width: 40,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -5,
  },

  /* Errors */
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    paddingHorizontal: 3,
  },

  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginLeft: 5,
  },

  /* Login Button */
  loginButton: {
    minHeight: 56,
    borderRadius: 15,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 20,

    marginTop: 2,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  loginButtonText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginRight: 10,
  },

  /* Divider */
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },

  divider: {
    flex: 1,
    height: 1,
  },

  dividerText: {
    fontSize: 11,
    fontWeight: '600',
    marginHorizontal: 12,
  },

  /* Register */
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  registerText: {
    fontSize: 13,
  },

  registerLink: {
    fontSize: 13,
    fontWeight: '800',
  },

  /* Security */
  securityBox: {
    flexDirection: 'row',
    alignItems: 'center',

    borderWidth: 1,
    borderRadius: 14,

    paddingHorizontal: 13,
    paddingVertical: 11,

    marginTop: 25,
  },

  securityText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 17,
    marginLeft: 8,
  },
});

export default Login;

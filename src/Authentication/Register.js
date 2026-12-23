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
  KeyboardAvoidingView,
  Platform,
   ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeContext } from '../Theme/ThemeContext';
import { registerUser } from '../api/AuthApi';

const Register = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);

  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const validateEmail = email =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleRegister = async () => {
    let newErrors = {};

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password =
        'Password must contain at least 6 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        'Please confirm your password';
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

   try {
  setLoading(true);

  console.log('HANDLE REGISTER STARTED');

  const response = await registerUser({
    phoneNumber: phoneNumber.trim(),
    email: email.trim(),
    password,
    role: 'USER',
  });

  console.log('FULL RESPONSE OBJECT:', response);
  console.log('SUCCESS:', response?.success);
  console.log('MESSAGE:', response?.message);
  console.log('DATA:', response?.data);

  if (response?.success) {
    navigation.navigate('OtpScreen', {
      email: email.trim(),
    });
  } else {
    Alert.alert(
      'Registration Failed',
      response?.message || 'Unable to create your account.',
    );
  }
} catch (error) {
  console.log('ERROR OBJECT:', error);
  console.log('ERROR RESPONSE:', error?.response);
  console.log(
    'ERROR DATA:',
    error?.response?.data,
  );

  Alert.alert(
    'Registration Failed',
    error?.response?.data?.message ||
      error?.message ||
      'Something went wrong. Please try again.',
  );
} finally {
  setLoading(false);
}
  };

  const renderInput = ({
    icon,
    placeholder,
    value,
    onChangeText,
    keyboardType,
    secureTextEntry,
    showPasswordToggle,
    onTogglePassword,
    error,
    autoCapitalize = 'none',
  }) => {
    return (
      <View style={styles.fieldWrapper}>
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor:
                theme.card || theme.surface || theme.background,
              borderColor: error
                ? '#EF4444'
                : theme.border || `${theme.primary}45`,
            },
          ]}
        >
          <Icon
            name={icon}
            size={21}
            color={
              error
                ? '#EF4444'
                : theme.primary
            }
            style={styles.inputIcon}
          />

          <TextInput
            style={[
              styles.input,
              { color: theme.text },
            ]}
            placeholder={placeholder}
            placeholderTextColor={
              theme.secondaryText || '#999'
            }
            keyboardType={keyboardType}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            autoCapitalize={autoCapitalize}
            autoCorrect={false}
          />

          {showPasswordToggle && (
            <TouchableOpacity
              style={styles.eyeButton}
              activeOpacity={0.7}
              onPress={onTogglePassword}
            >
              <Icon
                name={
                  secureTextEntry
                    ? 'eye-outline'
                    : 'eye-off-outline'
                }
                size={22}
                color={theme.primary}
              />
            </TouchableOpacity>
          )}
        </View>

        {error && (
          <View style={styles.errorContainer}>
            <Icon
              name="alert-circle-outline"
              size={15}
              color="#EF4444"
            />

            <Text style={styles.error}>
              {error}
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.background },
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

            {/* Logo */}
            <View style={styles.logoContainer}>
              <Image
                source={require('../assets/logo2.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            {/* Heading */}
            <View style={styles.headingContainer}>
              <Text
                style={[
                  styles.title,
                  { color: theme.text },
                ]}
              >
                Create your account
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
                Sign up to get started with your account
              </Text>
            </View>

            {/* Form */}
            <View style={styles.form}>

              {renderInput({
                icon: 'call-outline',
                placeholder: 'Phone Number',
                value: phoneNumber,
                onChangeText: text => {
                  setPhoneNumber(text);
                  if (errors.phoneNumber) {
                    setErrors(prev => ({
                      ...prev,
                      phoneNumber: '',
                    }));
                  }
                },
                keyboardType: 'phone-pad',
                error: errors.phoneNumber,
                autoCapitalize: 'none',
              })}

              {renderInput({
                icon: 'mail-outline',
                placeholder: 'Email Address',
                value: email,
                onChangeText: text => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors(prev => ({
                      ...prev,
                      email: '',
                    }));
                  }
                },
                keyboardType: 'email-address',
                error: errors.email,
                autoCapitalize: 'none',
              })}

              {renderInput({
                icon: 'lock-closed-outline',
                placeholder: 'Password',
                value: password,
                onChangeText: text => {
                  setPassword(text);
                  if (errors.password) {
                    setErrors(prev => ({
                      ...prev,
                      password: '',
                    }));
                  }
                },
                secureTextEntry: !showPassword,
                showPasswordToggle: true,
                onTogglePassword: () =>
                  setShowPassword(prev => !prev),
                error: errors.password,
                autoCapitalize: 'none',
              })}

              {renderInput({
                icon: 'shield-checkmark-outline',
                placeholder: 'Confirm Password',
                value: confirmPassword,
                onChangeText: text => {
                  setConfirmPassword(text);
                  if (errors.confirmPassword) {
                    setErrors(prev => ({
                      ...prev,
                      confirmPassword: '',
                    }));
                  }
                },
                secureTextEntry:
                  !showConfirmPassword,
                showPasswordToggle: true,
                onTogglePassword: () =>
                  setShowConfirmPassword(
                    prev => !prev,
                  ),
                error: errors.confirmPassword,
                autoCapitalize: 'none',
              })}

              {/* Password Hint */}
              <View
                style={[
                  styles.passwordHint,
                  {
                    backgroundColor:
                      `${theme.primary}10`,
                  },
                ]}
              >
                <Icon
                  name="information-circle-outline"
                  size={17}
                  color={theme.primary}
                />

                <Text
                  style={[
                    styles.passwordHintText,
                    {
                      color:
                        theme.secondaryText ||
                        '#777',
                    },
                  ]}
                >
                  Password must contain at least 6
                  characters.
                </Text>
              </View>

             {/* Sign Up Button */}
<TouchableOpacity
  activeOpacity={0.85}
  style={[
    styles.button,
    {
      backgroundColor: theme.primary,
    },
    loading && { opacity: 0.7 },
  ]}
  onPress={handleRegister}
  disabled={loading}
>
  {loading ? (
    <>
      <ActivityIndicator
        size="small"
        color={theme.buttonText || '#FFFFFF'}
      />

      <Text
        style={[
          styles.buttonText,
          {
            color: theme.buttonText || '#FFFFFF',
            marginLeft: 10,
          },
        ]}
      >
        Creating Account...
      </Text>
    </>
  ) : (
    <>
      <Text
        style={[
          styles.buttonText,
          {
            color: theme.buttonText || '#FFFFFF',
          },
        ]}
      >
        CREATE ACCOUNT
      </Text>

      <Icon
        name="arrow-forward"
        size={20}
        color={theme.buttonText || '#FFFFFF'}
      />
    </>
  )}
</TouchableOpacity>
              {/* Login */}
              <View style={styles.loginContainer}>
                <Text
                  style={[
                    styles.loginText,
                    {
                      color:
                        theme.secondaryText ||
                        '#777',
                    },
                  ]}
                >
                  Already have an account?
                </Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    navigation.navigate('Login')
                  }
                >
                  <Text
                    style={[
                      styles.loginLink,
                      {
                        color:
                          theme.primary,
                      },
                    ]}
                  >
                    {' '}
                    Sign In
                  </Text>
                </TouchableOpacity>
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
    paddingTop: 20,
  },

  /* Logo */
  logoContainer: {
    alignItems: 'center',
    marginBottom: 22,
  },

  logo: {
    width: 170,
    height: 75,
  },

  /* Heading */
  headingContainer: {
    marginBottom: 28,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 7,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
  },

  /* Form */
  form: {
    width: '100%',
  },

  fieldWrapper: {
    marginBottom: 15,
  },

  inputContainer: {
    minHeight: 57,
    borderWidth: 1,
    borderRadius: 15,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 14,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 15,
    minHeight: 55,
    paddingVertical: 0,
  },

  eyeButton: {
    width: 40,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -6,
  },

  /* Errors */
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    paddingHorizontal: 4,
  },

  error: {
    color: '#EF4444',
    fontSize: 12,
    marginLeft: 5,
  },

  /* Password Hint */
  passwordHint: {
    flexDirection: 'row',
    alignItems: 'center',

    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,

    marginTop: 1,
    marginBottom: 18,
  },

  passwordHintText: {
    flex: 1,
    fontSize: 11.5,
    marginLeft: 7,
    lineHeight: 17,
  },

  /* Button */
  button: {
    minHeight: 56,
    borderRadius: 15,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginRight: 10,
  },

  /* Login */
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 25,
  },

  loginText: {
    fontSize: 13,
  },

  loginLink: {
    fontSize: 13,
    fontWeight: '800',
  },
});

export default Register;

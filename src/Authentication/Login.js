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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { loginUser, forgotPassword } from '../api/AuthApi';
import { AuthContext } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation }) => {
  const { setUser } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleForgotPassword = async () => {
    try {
      const response = await forgotPassword(email);

      console.log('Forgot Password Response:', response);

      alert(response.message);
    } catch (error) {
      alert(error.message || 'Something went wrong');
    }
  };

  const handleLogin = async () => {
    let valid = true;

    if (!email.trim()) {
      setEmailError('email is required');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError('Password is required');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (!valid) return;

    try {
      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      console.log('FULL LOGIN RESPONSE:', JSON.stringify(response, null, 2));

      if (response?.success) {
        console.log('FULL LOGIN RESPONSE:', response);

        // Save user if present
        if (response?.data?.user) {
          await AsyncStorage.setItem(
            'user',
            JSON.stringify(response.data.user),
          );

          setUser(response.data.user);
        }

        // Save token if present
        if (response?.data?.token) {
          await AsyncStorage.setItem('token', response.data.token);
        }

        setEmail('');
        setPassword('');

        navigation.replace('Main');
      } else {
        Alert.alert('Login Failed', response?.message || 'Invalid credentials');
      }
    } catch (error) {
      console.log('LOGIN ERROR:', error);

      Alert.alert(
        'Error',
        error?.response?.data?.message ||
          error.message ||
          'Invalid credentials or server error',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.subtitle}>Enter your login Details</Text>

            {/* email Input */}
            <View
              style={[
                styles.inputContainer,
                emailError ? styles.errorInput : null,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Enter email"
                placeholderTextColor="#000"
                value={email}
                onChangeText={text => {
                  setEmail(text);
                  setEmailError('');
                }}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Icon
                name="person"
                size={22}
                color="#00bf63"
                style={styles.inputIcon}
              />
            </View>
            {emailError ? (
              <Text style={styles.errorText}>{emailError}</Text>
            ) : null}

            {/* Password Input */}
            <View
              style={[
                styles.inputContainer,
                passwordError ? styles.errorInput : null,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Enter Password"
                placeholderTextColor="#000"
                value={password}
                onChangeText={text => {
                  setPassword(text);
                  setPasswordError('');
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.inputIcon}
              >
                <Icon
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={22}
                  color="#00bf63"
                />
              </TouchableOpacity>
            </View>

            {passwordError ? (
              <Text style={styles.errorText}>{passwordError}</Text>
            ) : null}

            <TouchableOpacity onPress={handleForgotPassword}>
              <Text style={{ color: 'blue' }}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text style={styles.loginButtonText}>Log in</Text>
              )}
            </TouchableOpacity>

            {/* Register Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleRegister}
            >
              <Text style={styles.loginButtonText}>
                New User? Register Here
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 20,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 250,
    height: 100,
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 12,
    paddingVertical: 30,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00bf63',
    borderRadius: 8,
    marginBottom: 10,
  },
  inputIcon: {
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    padding: 14,
    fontSize: 16,
    color: '#333',
  },
  loginButton: {
    backgroundColor: '#00bf63',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '600',
  },
  registerButton: {
    marginTop: 15,
    alignItems: 'center',
  },
  registerText: {
    color: '#00bf63',
    fontSize: 16,
    fontWeight: '500',
  },
  errorInput: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 10,
    marginLeft: 5,
  },
});

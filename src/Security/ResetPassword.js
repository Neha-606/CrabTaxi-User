import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';
import { changePassword } from '../api/AuthApi';

export default function Settings({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      Alert.alert('Passwords do not match');
      return;
    }

    try {
      const data = {
        oldPassword: currentPassword,
        newPassword,
      };

      await changePassword(data);

      navigation.navigate('PasswordChangeSuccessfully');
    } catch (error) {
      console.log(
        'change Password Error:',
        error?.response?.data || error?.message
      );

      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to change password'
      );
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={[
                styles.backButton,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border || theme.primary,
                },
              ]}
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
            >
              <Icon
                name="arrow-back"
                size={22}
                color={theme.primary}
              />
            </TouchableOpacity>

            <View style={styles.headerTextContainer}>
              <Text
                style={[
                  styles.title,
                  { color: theme.text },
                ]}
              >
                Reset Password
              </Text>

              <Text
                style={[
                  styles.subtitle,
                  { color: theme.secondaryText },
                ]}
              >
                Keep your account secure with a strong password
              </Text>
            </View>
          </View>

          {/* Security Icon */}
          <View
            style={[
              styles.securityIconContainer,
              {
                backgroundColor: theme.primary + '18',
              },
            ]}
          >
            <Icon
              name="lock-closed-outline"
              size={38}
              color={theme.primary}
            />
          </View>

          {/* Intro */}
          <View style={styles.introContainer}>
            <Text
              style={[
                styles.introTitle,
                { color: theme.text },
              ]}
            >
              Change your password
            </Text>

            <Text
              style={[
                styles.introText,
                { color: theme.secondaryText },
              ]}
            >
              Enter your current password and create a new password
              to protect your account.
            </Text>
          </View>

          {/* Current Password */}
          <View style={styles.fieldContainer}>
            <Text
              style={[
                styles.label,
                { color: theme.text },
              ]}
            >
              Current Password
            </Text>

            <View
              style={[
                styles.inputBox,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border || theme.primary,
                },
              ]}
            >
              <Icon
                name="lock-closed-outline"
                size={21}
                color={theme.secondaryText}
                style={styles.inputIcon}
              />

              <TextInput
                style={[
                  styles.input,
                  { color: theme.text },
                ]}
                placeholder="Enter current password"
                placeholderTextColor={
                  theme.placeholder || theme.secondaryText
                }
                secureTextEntry
                value={currentPassword}
                onChangeText={setCurrentPassword}
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* New Password */}
          <View style={styles.fieldContainer}>
            <Text
              style={[
                styles.label,
                { color: theme.text },
              ]}
            >
              New Password
            </Text>

            <View
              style={[
                styles.inputBox,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border || theme.primary,
                },
              ]}
            >
              <Icon
                name="key-outline"
                size={21}
                color={theme.secondaryText}
                style={styles.inputIcon}
              />

              <TextInput
                style={[
                  styles.input,
                  { color: theme.text },
                ]}
                placeholder="Enter new password"
                placeholderTextColor={
                  theme.placeholder || theme.secondaryText
                }
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Confirm Password */}
          <View style={styles.fieldContainer}>
            <Text
              style={[
                styles.label,
                { color: theme.text },
              ]}
            >
              Confirm New Password
            </Text>

            <View
              style={[
                styles.inputBox,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border || theme.primary,
                },
              ]}
            >
              <Icon
                name="checkmark-circle-outline"
                size={21}
                color={theme.secondaryText}
                style={styles.inputIcon}
              />

              <TextInput
                style={[
                  styles.input,
                  { color: theme.text },
                ]}
                placeholder="Confirm new password"
                placeholderTextColor={
                  theme.placeholder || theme.secondaryText
                }
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Hint */}
          <View
            style={[
              styles.hintBox,
              {
                backgroundColor: theme.primary + '10',
              },
            ]}
          >
            <Icon
              name="information-circle-outline"
              size={20}
              color={theme.primary}
            />

            <Text
              style={[
                styles.hintText,
                { color: theme.secondaryText },
              ]}
            >
              Use a strong password that is difficult for others
              to guess.
            </Text>
          </View>

          {/* Update Button */}
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: theme.primary,
              },
            ]}
            activeOpacity={0.8}
            onPress={handleChangePassword}
          >
            <Icon
              name="shield-checkmark-outline"
              size={21}
              color={theme.buttonText || '#ffffff'}
            />

            <Text
              style={[
                styles.btnText,
                {
                  color: theme.buttonText || '#ffffff',
                },
              ]}
            >
              Update Password
            </Text>
          </TouchableOpacity>

          {/* Bottom Security Message */}
          <View style={styles.secureMessage}>
            <Icon
              name="shield-checkmark-outline"
              size={16}
              color={theme.secondaryText}
            />

            <Text
              style={[
                styles.secureText,
                { color: theme.secondaryText },
              ]}
            >
              Your password is securely protected
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTextContainer: {
    flex: 1,
    marginLeft: 15,
  },

  title: {
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  subtitle: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },

  /* Security Icon */
  securityIconContainer: {
    width: 78,
    height: 78,
    borderRadius: 24,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  /* Intro */
  introContainer: {
    alignItems: 'center',
    marginBottom: 28,
    paddingHorizontal: 10,
  },

  introTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 7,
  },

  introText: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },

  /* Fields */
  fieldContainer: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },

  inputBox: {
    minHeight: 56,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  inputIcon: {
    marginRight: 11,
  },

  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },

  /* Hint */
  hintBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 13,
    padding: 13,
    marginTop: 2,
    marginBottom: 24,
  },

  hintText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 9,
  },

  /* Button */
  button: {
    minHeight: 56,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 9,
  },

  btnText: {
    fontSize: 16,
    fontWeight: '700',
  },

  /* Footer */
  secureMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },

  secureText: {
    fontSize: 12,
    marginLeft: 6,
  },
});

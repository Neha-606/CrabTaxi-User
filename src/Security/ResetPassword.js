import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert
} from 'react-native';
import { ThemeContext } from '../Theme/ThemeContext';
import { changePassword } from '../api/AuthApi';

export default function Settings({ navigation }) {

  const { theme } = useContext(ThemeContext);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = async () => {

    if (newPassword !== confirmPassword) {
      Alert.alert("Passwords do not match");
      return;
    }

    try {
      const data = {
        oldPassword: currentPassword,
        newPassword
      };

      await changePassword(data);

      navigation.navigate("PasswordChangeSuccessfully")
    } catch (error) {
      console.log(
        "change Password Error:",
        error.response?.data || error.message
      );

      Alert.alert(
        "Error",
        error.response?.data?.message || "Failed to change password"
      );

    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>

      <Text style={[styles.title, { color: theme.primary }]}>
        Reset Password
      </Text>

      {/* Current Password */}
      <View style={[styles.inputBox, { borderColor: theme.primary, backgroundColor: theme.card }]}>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder="TYPE YOUR CURRENT PASSWORD"
          placeholderTextColor={theme.text + '80'}
          secureTextEntry
          value={currentPassword}
          onChangeText={setCurrentPassword}
        />
      </View>

      {/* New Password */}
      <View style={[styles.inputBox, { borderColor: theme.primary, backgroundColor: theme.card }]}>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder="TYPE YOUR NEW PASSWORD"
          placeholderTextColor={theme.text + '80'}
          secureTextEntry
          value={newPassword}
          onChangeText={setNewPassword}
        />
      </View>

      {/* Confirm Password */}
      <View style={[styles.inputBox, { borderColor: theme.primary, backgroundColor: theme.card }]}>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder="CONFIRM YOUR NEW PASSWORD"
          placeholderTextColor={theme.text + '80'}
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
      </View>

      {/* Update Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={handleChangePassword}
      >
        <Text style={[styles.btnText, { color: theme.text }]}>
          Update Password
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 25
  },

  title: {
    fontSize: 33,
    fontWeight: 'bold',
    marginBottom: 25
  },

  inputBox: {
    padding: 16,
    borderRadius: 10,
    borderWidth: 2,
    marginBottom: 15
  },

  input: {
    fontSize: 16
  },

  button: {
    padding: 16,
    borderRadius: 8,
    marginTop: 30,
    alignItems: 'center'
  },

  btnText: {
    fontWeight: 'bold',
    fontSize: 16
  }

});
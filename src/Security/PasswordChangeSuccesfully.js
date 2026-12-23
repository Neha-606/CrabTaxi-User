import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function RideCancelConfirmed({ navigation }) {
  const { theme } = useContext(ThemeContext);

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

      <View style={styles.container}>

        {/* Success Icon */}
        <View
          style={[
            styles.iconOuter,
            {
              backgroundColor: theme.primary + '15',
            },
          ]}
        >
          <View
            style={[
              styles.iconWrapper,
              {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <Ionicons
              name="checkmark"
              size={58}
              color={theme.buttonText || '#ffffff'}
            />
          </View>
        </View>

        {/* Success Text */}
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.title,
              { color: theme.text },
            ]}
          >
            Password Changed
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.secondaryText },
            ]}
          >
            Successfully
          </Text>

          <Text
            style={[
              styles.description,
              { color: theme.secondaryText },
            ]}
          >
            Your password has been updated successfully.
            You can now use your new password to securely
            access your account.
          </Text>
        </View>

        {/* Security Card */}
        <View
          style={[
            styles.securityCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || theme.primary,
            },
          ]}
        >
          <View
            style={[
              styles.securityIcon,
              {
                backgroundColor: theme.primary + '15',
              },
            ]}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color={theme.primary}
            />
          </View>

          <View style={styles.securityContent}>
            <Text
              style={[
                styles.securityTitle,
                { color: theme.text },
              ]}
            >
              Your account is secure
            </Text>

            <Text
              style={[
                styles.securityText,
                { color: theme.secondaryText },
              ]}
            >
              Keep your password private and never share it
              with anyone.
            </Text>
          </View>
        </View>

        {/* Bottom Message */}
        <View style={styles.bottomMessage}>
          <Ionicons
            name="checkmark-circle-outline"
            size={18}
            color={theme.primary}
          />

          <Text
            style={[
              styles.bottomText,
              { color: theme.secondaryText },
            ]}
          >
            Password update completed
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  /* Success Icon */
  iconOuter: {
    width: 142,
    height: 142,
    borderRadius: 71,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },

  iconWrapper: {
    width: 105,
    height: 105,
    borderRadius: 53,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Text */
  textContainer: {
    alignItems: 'center',
    width: '100%',
  },

  title: {
    fontSize: 27,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.2,
  },

  subtitle: {
    fontSize: 25,
    fontWeight: '600',
    marginTop: 2,
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 14,
    maxWidth: 320,
  },

  /* Security Card */
  securityCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 17,
    padding: 15,
    marginTop: 30,
  },

  securityIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  securityContent: {
    flex: 1,
    marginLeft: 13,
  },

  securityTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },

  securityText: {
    fontSize: 12,
    lineHeight: 17,
  },

  /* Bottom */
  bottomMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
  },

  bottomText: {
    fontSize: 12,
    marginLeft: 6,
  },
});

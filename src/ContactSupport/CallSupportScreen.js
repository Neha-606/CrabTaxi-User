import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function CallSupportScreen() {
  const { theme } = useContext(ThemeContext);

  const handleCall = () => {
    Linking.openURL('tel:+911234567890');
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      {/* Header */}
      <View style={styles.headerContainer}>
        <View
          style={[
            styles.headerIcon,
            { backgroundColor: theme.primary },
          ]}
        >
          <Ionicons
            name="call"
            size={26}
            color={theme.buttonText}
          />
        </View>

        <Text
          style={[
            styles.header,
            { color: theme.primary },
          ]}
        >
          Call Support
        </Text>

        <Text
          style={[
            styles.headerSubtitle,
            { color: theme.text },
          ]}
        >
          We're here to help whenever you need us
        </Text>
      </View>

      {/* Main Support Card */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.background,
            borderColor: theme.primary,
          },
        ]}
      >
        {/* Support Icon */}
        <View
          style={[
            styles.supportIconContainer,
            { backgroundColor: theme.primary },
          ]}
        >
          <Ionicons
            name="headset"
            size={38}
            color={theme.buttonText}
          />
        </View>

        <Text
          style={[
            styles.question,
            { color: theme.text },
          ]}
        >
          Need immediate help?
        </Text>

        <Text
          style={[
            styles.info,
            { color: theme.text },
          ]}
        >
          Our support team is available{' '}
          <Text style={styles.bold}>24/7</Text> to assist you
          with your questions and issues.
        </Text>

        {/* Divider */}
        <View
          style={[
            styles.divider,
            { backgroundColor: theme.primary },
          ]}
        />

        {/* Support Number */}
        <Text
          style={[
            styles.label,
            { color: theme.text },
          ]}
        >
          Support Number
        </Text>

        <View style={styles.phoneRow}>
          <Ionicons
            name="call-outline"
            size={22}
            color={theme.primary}
          />

          <Text
            style={[
              styles.phone,
              { color: theme.text },
            ]}
          >
            +91 123 456 7890
          </Text>
        </View>

        <Text
          style={[
            styles.availability,
            { color: theme.text },
          ]}
        >
          Available 24 hours a day, 7 days a week
        </Text>
      </View>

      {/* Bottom Call Button */}
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: theme.primary },
        ]}
        onPress={handleCall}
        activeOpacity={0.8}
      >
        <Ionicons
          name="call"
          size={22}
          color={theme.buttonText}
        />

        <Text
          style={[
            styles.buttonText,
            { color: theme.buttonText },
          ]}
        >
          Call Now
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 35,
  },

  /* Header */
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },

  headerIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  header: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },

  headerSubtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.7,
  },

  /* Support Card */
  card: {
    borderWidth: 2,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  supportIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  question: {
    fontSize: 21,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },

  info: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    opacity: 0.8,
  },

  bold: {
    fontWeight: '700',
  },

  divider: {
    width: '100%',
    height: 1,
    opacity: 0.2,
    marginVertical: 22,
  },

  /* Phone Details */
  label: {
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.65,
    marginBottom: 8,
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  phone: {
    fontSize: 20,
    fontWeight: '700',
  },

  availability: {
    fontSize: 13,
    opacity: 0.6,
    marginTop: 10,
    textAlign: 'center',
  },

  /* Call Button */
  button: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    height: 56,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 3,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  buttonText: {
    fontSize: 17,
    fontWeight: '700',
  },
});


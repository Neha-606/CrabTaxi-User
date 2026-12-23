import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Linking,
  StatusBar,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

const EmailSupport = () => {
  const { theme } = useContext(ThemeContext);

  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const SendEmail = () => {
    const email = 'helpcamcabs@gmail.com';

    const url = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(message)}`;

    Linking.openURL(url).catch(err =>
      console.error('Error opening email client:', err),
    );
  };

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <View
            style={[
              styles.headerIcon,
              { backgroundColor: theme.primary },
            ]}
          >
            <Ionicons
              name="mail"
              size={28}
              color={theme.buttonText}
            />
          </View>

          <Text style={styles.title}>Email Support</Text>

          <Text style={styles.subtitle}>
            Have a question or need assistance?
          </Text>

          <Text style={styles.subtitle}>
            Send us an email and our support team will help you.
          </Text>
        </View>

        {/* Support Information Card */}
        <View
          style={[
            styles.supportCard,
            {
              borderColor: theme.primary,
              backgroundColor: theme.card,
            },
          ]}
        >
          <View
            style={[
              styles.smallIcon,
              { backgroundColor: theme.primary },
            ]}
          >
            <Ionicons
              name="headset-outline"
              size={22}
              color={theme.buttonText}
            />
          </View>

          <View style={styles.supportInfo}>
            <Text style={styles.supportLabel}>
              Support Email
            </Text>

            <Text style={styles.email}>
              helpcamcabs@gmail.com
            </Text>

            <Text style={styles.availability}>
              Available 24/7 for your assistance
            </Text>
          </View>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>
            Send us a message
          </Text>

          {/* Subject */}
          <Text style={styles.inputLabel}>Subject</Text>

          <View
            style={[
              styles.inputWrapper,
              {
                borderColor: theme.primary,
                backgroundColor: theme.card,
              },
            ]}
          >
            <Ionicons
              name="create-outline"
              size={21}
              color={theme.primary}
            />

            <TextInput
              placeholder="Enter your subject"
              placeholderTextColor={theme.textSecondary}
              style={styles.subjectInput}
              value={subject}
              onChangeText={setSubject}
              returnKeyType="next"
            />
          </View>

          {/* Message */}
          <Text style={styles.inputLabel}>Message</Text>

          <View
            style={[
              styles.messageWrapper,
              {
                borderColor: theme.primary,
                backgroundColor: theme.card,
              },
            ]}
          >
            <TextInput
              placeholder="Describe your issue or question..."
              placeholderTextColor={theme.textSecondary}
              style={styles.messageInput}
              multiline={true}
              numberOfLines={6}
              value={message}
              onChangeText={setMessage}
              textAlignVertical="top"
            />
          </View>

          {/* Send Button */}
          <TouchableOpacity
            style={[
              styles.sendBtn,
              { backgroundColor: theme.primary },
            ]}
            onPress={SendEmail}
            activeOpacity={0.8}
          >
            <Ionicons
              name="send"
              size={20}
              color={theme.buttonText}
            />

            <Text
              style={[
                styles.btnText,
                { color: theme.buttonText },
              ]}
            >
              Send Email
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Note */}
        <View style={styles.noteContainer}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={theme.primary}
          />

          <Text style={styles.noteText}>
            Our support team will get back to you as soon as
            possible.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default EmailSupport;

const createStyles = theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },

    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 30,
      paddingBottom: 35,
    },

    /* Header */
    headerContainer: {
      alignItems: 'center',
      marginBottom: 25,
    },

    headerIcon: {
      width: 60,
      height: 60,
      borderRadius: 30,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 14,
    },

    title: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.primary,
      textAlign: 'center',
    },

    subtitle: {
      fontSize: 14,
      color: theme.text,
      textAlign: 'center',
      opacity: 0.7,
      marginTop: 5,
      lineHeight: 20,
    },

    /* Support Card */
    supportCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderRadius: 18,
      padding: 17,
      marginBottom: 28,
    },

    smallIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 14,
    },

    supportInfo: {
      flex: 1,
    },

    supportLabel: {
      fontSize: 13,
      color: theme.text,
      opacity: 0.6,
      marginBottom: 3,
    },

    email: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.text,
    },

    availability: {
      fontSize: 12,
      color: theme.text,
      opacity: 0.6,
      marginTop: 4,
    },

    /* Form */
    formContainer: {
      width: '100%',
    },

    sectionTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: theme.text,
      marginBottom: 20,
    },

    inputLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 8,
    },

    inputWrapper: {
      minHeight: 54,
      borderWidth: 1.5,
      borderRadius: 13,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
      marginBottom: 18,
    },

    subjectInput: {
      flex: 1,
      fontSize: 16,
      color: theme.text,
      marginLeft: 10,
      paddingVertical: 0,
    },

    messageWrapper: {
      minHeight: 170,
      borderWidth: 1.5,
      borderRadius: 13,
      paddingHorizontal: 15,
      marginBottom: 24,
    },

    messageInput: {
      flex: 1,
      fontSize: 16,
      color: theme.text,
      paddingTop: 14,
      paddingBottom: 14,
    },

    /* Send Button */
    sendBtn: {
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

    btnText: {
      fontSize: 17,
      fontWeight: '700',
    },

    /* Bottom Note */
    noteContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 22,
      paddingHorizontal: 10,
    },

    noteText: {
      flex: 1,
      fontSize: 12,
      color: theme.text,
      opacity: 0.6,
      marginLeft: 7,
      lineHeight: 18,
      textAlign: 'center',
    },
  });

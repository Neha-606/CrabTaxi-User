import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function IssueTyped() {
  const { theme } = useContext(ThemeContext);
  const [issue, setIssue] = useState('');

  const handleSubmit = () => {
    if (!issue.trim()) {
      Alert.alert('Error', 'Please type your issue first');
      return;
    }

    Alert.alert('Success', 'Your complaint has been submitted');
    setIssue('');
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
              name="chatbox-ellipses"
              size={28}
              color={theme.buttonText}
            />
          </View>

          <Text
            style={[
              styles.title,
              { color: theme.primary },
            ]}
          >
            Submit Complaint
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.text },
            ]}
          >
            Tell us about your issue and we'll help you
            resolve it.
          </Text>
        </View>

        {/* Information Card */}
        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.primary,
            },
          ]}
        >
          <View
            style={[
              styles.infoIcon,
              { backgroundColor: theme.primary },
            ]}
          >
            <Ionicons
              name="information"
              size={20}
              color={theme.buttonText}
            />
          </View>

          <View style={styles.infoContent}>
            <Text
              style={[
                styles.infoTitle,
                { color: theme.text },
              ]}
            >
              Need help?
            </Text>

            <Text
              style={[
                styles.infoText,
                { color: theme.text },
              ]}
            >
              Please provide as much detail as possible so
              our support team can assist you quickly.
            </Text>
          </View>
        </View>

        {/* Complaint Form */}
        <View style={styles.formContainer}>
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Describe Your Issue
          </Text>

          <View
            style={[
              styles.inputCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.primary,
              },
            ]}
          >
            <View style={styles.inputHeader}>
              <Ionicons
                name="create-outline"
                size={21}
                color={theme.primary}
              />

              <Text
                style={[
                  styles.label,
                  { color: theme.text },
                ]}
              >
                Type Your Issue
              </Text>
            </View>

            <TextInput
              placeholder="What's bothering you?..."
              placeholderTextColor={theme.textSecondary}
              multiline
              value={issue}
              onChangeText={setIssue}
              style={[
                styles.input,
                { color: theme.text },
              ]}
              textAlignVertical="top"
            />

            <Text
              style={[
                styles.characterHint,
                { color: theme.text },
              ]}
            >
              Please describe your issue clearly.
            </Text>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: theme.primary },
          ]}
          onPress={handleSubmit}
          activeOpacity={0.8}
        >
          <Ionicons
            name="send"
            size={21}
            color={theme.buttonText}
          />

          <Text
            style={[
              styles.buttonText,
              { color: theme.buttonText },
            ]}
          >
            Submit Complaint
          </Text>
        </TouchableOpacity>

        {/* Bottom Support Note */}
        <View style={styles.bottomNote}>
          <Ionicons
            name="shield-checkmark-outline"
            size={18}
            color={theme.primary}
          />

          <Text
            style={[
              styles.bottomNoteText,
              { color: theme.text },
            ]}
          >
            Your complaint will be reviewed by our support
            team.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 20,
    marginTop: 7,
    paddingHorizontal: 10,
  },

  /* Information Card */
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 16,
    marginBottom: 28,
  },

  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },

  infoText: {
    fontSize: 13,
    opacity: 0.65,
    lineHeight: 18,
  },

  /* Form */
  formContainer: {
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
  },

  inputCard: {
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 17,
  },

  inputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 9,
  },

  input: {
    minHeight: 180,
    fontSize: 16,
    lineHeight: 23,
    padding: 0,
  },

  characterHint: {
    fontSize: 12,
    opacity: 0.55,
    marginTop: 10,
  },

  /* Submit Button */
  button: {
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

  /* Bottom Note */
  bottomNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    paddingHorizontal: 10,
  },

  bottomNoteText: {
    flex: 1,
    fontSize: 12,
    opacity: 0.6,
    marginLeft: 7,
    lineHeight: 18,
    textAlign: 'center',
  },
});


import React, { useCallback, useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';
import { useFocusEffect } from '@react-navigation/native';

const Etransfer = ({ navigation }) => {
  const [amount, setAmount] = useState('');
  const [sendTo, setSendTo] = useState('');
  const [note, setNote] = useState('');

  const [amountError, setAmountError] = useState('');
  const [sendToError, setSendToError] = useState('');
  const [noteError, setNoteError] = useState('');

  const { theme } = useContext(ThemeContext);

  const resetForm = () => {
    setAmount('');
    setSendTo('');
    setNote('');
    setAmountError('');
    setSendToError('');
    setNoteError('');
  };

  useFocusEffect(
    useCallback(() => {
      resetForm();
    }, []),
  );

  const sendMoney = () => {
    let valid = true;

    if (!amount.trim()) {
      setAmountError('This field is required');
      valid = false;
    } else {
      setAmountError('');
    }

    if (!sendTo.trim()) {
      setSendToError('This field is required');
      valid = false;
    } else {
      setSendToError('');
    }

    if (!note.trim()) {
      setNoteError('This field is required');
      valid = false;
    } else {
      setNoteError('');
    }

    if (!valid) return;

    Alert.alert('Success', 'Send Money Successfully');
    resetForm();
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.background}
      />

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
                backgroundColor:
                  theme.card ||
                  theme.surface ||
                  theme.inputBackground,
                borderColor:
                  theme.border || 'rgba(0,0,0,0.08)',
              },
            ]}
            onPress={() =>
              navigation.navigate('PaymentMethod')
            }
            activeOpacity={0.8}
          >
            <Icon
              name="arrow-back"
              size={22}
              color={theme.text}
            />
          </TouchableOpacity>

          <Text
            style={[
              styles.headerTitle,
              { color: theme.text },
            ]}
          >
            E-Transfer
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* Intro Section */}
        <View style={styles.introSection}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: theme.primary },
            ]}
          >
            <Icon
              name="swap-horizontal-outline"
              size={29}
              color={theme.buttonText}
            />
          </View>

          <View style={styles.introTextContainer}>
            <Text
              style={[
                styles.title,
                { color: theme.text },
              ]}
            >
              Send Money
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color:
                    theme.secondaryText ||
                    theme.placeholder ||
                    '#777',
                },
              ]}
            >
              Transfer money securely using your
              E-Transfer details.
            </Text>
          </View>
        </View>

        {/* Transfer Summary Card */}
        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: theme.primary,
            },
          ]}
        >
          <View style={styles.summaryIcon}>
            <Icon
              name="cash-outline"
              size={25}
              color={theme.buttonText}
            />
          </View>

          <View style={styles.summaryContent}>
            <Text style={styles.summaryLabel}>
              Transfer Amount
            </Text>

            <Text
              style={[
                styles.summaryAmount,
                { color: theme.buttonText },
              ]}
            >
              {amount ? `$${amount}` : '$0.00'}
            </Text>
          </View>

          <Icon
            name="shield-checkmark-outline"
            size={25}
            color={theme.buttonText}
          />
        </View>

        {/* Form Card */}
        <View
          style={[
            styles.formCard,
            {
              backgroundColor:
                theme.card ||
                theme.surface ||
                theme.background,
              borderColor:
                theme.border || 'rgba(0,0,0,0.06)',
            },
          ]}
        >
          <View style={styles.formHeader}>
            <Text
              style={[
                styles.formTitle,
                { color: theme.text },
              ]}
            >
              Transfer Details
            </Text>

            <View style={styles.secureBadge}>
              <Icon
                name="lock-closed-outline"
                size={13}
                color={theme.primary}
              />

              <Text
                style={[
                  styles.secureBadgeText,
                  { color: theme.primary },
                ]}
              >
                Secure
              </Text>
            </View>
          </View>

          {/* Amount */}
          <View style={styles.fieldContainer}>
            <Text
              style={[
                styles.label,
                { color: theme.text },
              ]}
            >
              Enter Amount
            </Text>

            <View
              style={[
                styles.inputWrapper,
                {
                  backgroundColor:
                    theme.inputBackground ||
                    theme.surface ||
                    theme.card,
                  borderColor: amountError
                    ? '#E53935'
                    : theme.border || theme.primary,
                },
              ]}
            >
              <Icon
                name="cash-outline"
                size={20}
                color={
                  amountError
                    ? '#E53935'
                    : theme.primary
                }
                style={styles.inputIcon}
              />

              <Text style={styles.currencySymbol}>
                $
              </Text>

              <TextInput
                style={[
                  styles.input,
                  { color: theme.text },
                ]}
                placeholder="3500"
                placeholderTextColor={
                  theme.placeholder || '#999'
                }
                keyboardType="decimal-pad"
                value={amount}
                onChangeText={text => {
                  setAmount(text.replace(/[^0-9.]/g, ''));
                  setAmountError('');
                }}
              />
            </View>

            {amountError ? (
              <View style={styles.errorRow}>
                <Icon
                  name="alert-circle-outline"
                  size={15}
                  color="#E53935"
                />

                <Text style={styles.errorText}>
                  {amountError}
                </Text>
              </View>
            ) : null}
          </View>

          {/* Send To */}
          <View style={styles.fieldContainer}>
            <Text
              style={[
                styles.label,
                { color: theme.text },
              ]}
            >
              Send To
            </Text>

            <View
              style={[
                styles.inputWrapper,
                {
                  backgroundColor:
                    theme.inputBackground ||
                    theme.surface ||
                    theme.card,
                  borderColor: sendToError
                    ? '#E53935'
                    : theme.border || theme.primary,
                },
              ]}
            >
              <Icon
                name="call-outline"
                size={20}
                color={
                  sendToError
                    ? '#E53935'
                    : theme.primary
                }
                style={styles.inputIcon}
              />

              <TextInput
                style={[
                  styles.input,
                  { color: theme.text },
                ]}
                placeholder="+1 (xxx) xxx-xxxx"
                placeholderTextColor={
                  theme.placeholder || '#999'
                }
                keyboardType="phone-pad"
                value={sendTo}
                onChangeText={text => {
                  setSendTo(text);
                  setSendToError('');
                }}
              />
            </View>

            {sendToError ? (
              <View style={styles.errorRow}>
                <Icon
                  name="alert-circle-outline"
                  size={15}
                  color="#E53935"
                />

                <Text style={styles.errorText}>
                  {sendToError}
                </Text>
              </View>
            ) : null}
          </View>

          {/* Note */}
          <View style={styles.fieldContainer}>
            <Text
              style={[
                styles.label,
                { color: theme.text },
              ]}
            >
              Add a Note
            </Text>

            <View
              style={[
                styles.noteWrapper,
                {
                  backgroundColor:
                    theme.inputBackground ||
                    theme.surface ||
                    theme.card,
                  borderColor: noteError
                    ? '#E53935'
                    : theme.border || theme.primary,
                },
              ]}
            >
              <Icon
                name="create-outline"
                size={20}
                color={
                  noteError
                    ? '#E53935'
                    : theme.primary
                }
                style={styles.noteIcon}
              />

              <TextInput
                style={[
                  styles.noteInput,
                  { color: theme.text },
                ]}
                placeholder="Enter a note"
                placeholderTextColor={
                  theme.placeholder || '#999'
                }
                multiline
                textAlignVertical="top"
                maxLength={120}
                value={note}
                onChangeText={text => {
                  setNote(text);
                  setNoteError('');
                }}
              />
            </View>

            <View style={styles.noteBottomRow}>
              {noteError ? (
                <View style={styles.errorRow}>
                  <Icon
                    name="alert-circle-outline"
                    size={15}
                    color="#E53935"
                  />

                  <Text style={styles.errorText}>
                    {noteError}
                  </Text>
                </View>
              ) : (
                <View />
              )}

              <Text
                style={[
                  styles.characterCount,
                  {
                    color:
                      theme.secondaryText ||
                      theme.placeholder ||
                      '#777',
                  },
                ]}
              >
                {note.length}/120
              </Text>
            </View>
          </View>

          {/* Security Info */}
          <View
            style={[
              styles.securityBox,
              {
                backgroundColor:
                  theme.inputBackground ||
                  theme.surface ||
                  'rgba(0,0,0,0.03)',
              },
            ]}
          >
            <Icon
              name="shield-checkmark-outline"
              size={21}
              color={theme.primary}
            />

            <Text
              style={[
                styles.securityText,
                {
                  color:
                    theme.secondaryText ||
                    theme.placeholder ||
                    '#777',
                },
              ]}
            >
              Your transfer details are securely handled
              and protected during payment processing.
            </Text>
          </View>
        </View>

        {/* Send Button */}
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: theme.primary },
          ]}
          onPress={sendMoney}
          activeOpacity={0.85}
        >
          <Icon
            name="send-outline"
            size={20}
            color={theme.buttonText}
          />

          <Text
            style={[
              styles.sendText,
              { color: theme.buttonText },
            ]}
          >
            Send Money
          </Text>

          <Icon
            name="arrow-forward"
            size={20}
            color={theme.buttonText}
          />
        </TouchableOpacity>

        {/* Bottom Note */}
        <View style={styles.bottomNote}>
          <Icon
            name="lock-closed-outline"
            size={15}
            color={theme.primary}
          />

          <Text
            style={[
              styles.bottomNoteText,
              {
                color:
                  theme.secondaryText ||
                  theme.placeholder ||
                  '#777',
              },
            ]}
          >
            Secure E-Transfer payment
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 35,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 21,
    fontWeight: '800',
  },

  headerSpacer: {
    width: 44,
  },

  /* Intro */
  introSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  introTextContainer: {
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 13,
    lineHeight: 19,
  },

  /* Summary */
  summaryCard: {
    minHeight: 92,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,

    elevation: 4,
  },

  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  summaryContent: {
    flex: 1,
  },

  summaryLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 3,
  },

  summaryAmount: {
    fontSize: 23,
    fontWeight: '800',
  },

  /* Form */
  formCard: {
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 12,

    elevation: 3,
  },

  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },

  formTitle: {
    fontSize: 17,
    fontWeight: '800',
  },

  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.04)',
  },

  secureBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 4,
  },

  /* Inputs */
  fieldContainer: {
    marginTop: 15,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },

  inputWrapper: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },

  inputIcon: {
    marginRight: 8,
  },

  currencySymbol: {
    fontSize: 16,
    fontWeight: '700',
    marginRight: 3,
    color: '#777',
  },

  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 13,
  },

  /* Note */
  noteWrapper: {
    minHeight: 105,
    borderRadius: 14,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 13,
    paddingTop: 13,
  },

  noteIcon: {
    marginRight: 9,
    marginTop: 2,
  },

  noteInput: {
    flex: 1,
    fontSize: 15,
    minHeight: 80,
    paddingTop: 0,
  },

  noteBottomRow: {
    minHeight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  characterCount: {
    fontSize: 10,
    marginTop: 4,
  },

  /* Errors */
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    paddingLeft: 2,
  },

  errorText: {
    color: '#E53935',
    fontSize: 11,
    marginLeft: 4,
    fontWeight: '500',
  },

  /* Security */
  securityBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 13,
    borderRadius: 13,
    marginTop: 20,
  },

  securityText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 9,
  },

  /* Button */
  sendButton: {
    minHeight: 54,
    borderRadius: 15,
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,

    elevation: 3,
  },

  sendText: {
    fontSize: 16,
    fontWeight: '800',
    marginHorizontal: 9,
  },

  /* Bottom */
  bottomNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 17,
  },

  bottomNoteText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
});

export default Etransfer;



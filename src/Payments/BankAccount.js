
import React, { useState, useContext, useCallback } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import { setLastPaymentMethod } from '../utils/PaymentStore';
import { ThemeContext } from '../Theme/ThemeContext';
import Icon from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';

export default function BankAccount({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const [bankName, setBankName] = useState('');
  const [holderName, setHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [transitNo, setTransitNo] = useState('');
  const [institutionNo, setInstitutionNo] = useState('');

  const [bankNameError, setBankNameError] = useState('');
  const [holderNameError, setHolderNameError] = useState('');
  const [accountNumberError, setAccountNumberError] = useState('');
  const [transitNoError, setTransitNoError] = useState('');
  const [institutionNoError, setInstitutionNoError] = useState('');

  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setAccountNumber('');
    setAccountNumberError('');

    setBankName('');
    setBankNameError('');

    setHolderName('');
    setHolderNameError('');

    setInstitutionNo('');
    setInstitutionNoError('');

    setTransitNo('');
    setTransitNoError('');
  };

  useFocusEffect(
    useCallback(() => {
      resetForm();
    }, []),
  );

  const handleProceed = () => {
    let valid = true;

    if (!bankName) {
      setBankNameError('Bank name is required');
      valid = false;
    } else {
      setBankNameError('');
    }

    if (!holderName) {
      setHolderNameError('Account holdername is required');
      valid = false;
    } else {
      setHolderNameError('');
    }

    if (!accountNumber) {
      setAccountNumberError('Account number is required');
      valid = false;
    } else {
      setAccountNumberError('');
    }

    if (!transitNo) {
      setTransitNoError('Transit number is required');
      valid = false;
    } else {
      setTransitNoError('');
    }

    if (!institutionNo) {
      setInstitutionNoError('Institution number is required');
      valid = false;
    } else {
      setInstitutionNoError('');
    }

    if (!valid) {
      return;
    }

    setLoading(true);

    // setLastPaymentMethod('BankAccount');

    setTimeout(() => {
      Alert.alert('Account created successfully');
      resetForm();
      setLoading(false);
    }, 500);
  };

  const renderInput = ({
    icon,
    label,
    placeholder,
    value,
    onChangeText,
    keyboardType,
    error,
    secureTextEntry = false,
  }) => {
    return (
      <View style={styles.fieldWrapper}>
        <Text style={[styles.label, { color: theme.text }]}>
          {label}
        </Text>

        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor:
                theme.inputBackground ||
                theme.card ||
                theme.background,

              borderColor: error
                ? '#EF4444'
                : theme.primary,
            },
          ]}
        >
          <Icon
            name={icon}
            size={21}
            color={error ? '#EF4444' : theme.primary}
            style={styles.inputIcon}
          />

          <TextInput
            style={[
              styles.input,
              {
                color: theme.text,
              },
            ]}
            placeholder={placeholder}
            placeholderTextColor={
              theme.placeholder || '#999999'
            }
            keyboardType={keyboardType}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            editable={!loading}
          />
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <Icon
              name="alert-circle-outline"
              size={15}
              color="#EF4444"
            />

            <Text style={styles.errorText}>
              {error}
            </Text>
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={[
              styles.backButton,
              {
                backgroundColor:
                  theme.card || theme.inputBackground,
              },
            ]}
            onPress={() =>
              navigation.navigate('PaymentMethod')
            }
            disabled={loading}
          >
            <Icon
              name="arrow-back"
              size={22}
              color={theme.text}
            />
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>
            <Text
              style={[
                styles.headerTitle,
                {
                  color: theme.text,
                },
              ]}
            >
              Bank Account
            </Text>

            <Text
              style={[
                styles.headerSubtitle,
                {
                  color:
                    theme.secondaryText || '#777777',
                },
              ]}
            >
              Add your bank details securely
            </Text>
          </View>
        </View>

        {/* Account Icon / Intro */}
        <View style={styles.introContainer}>
          <View
            style={[
              styles.bankIconContainer,
              {
                backgroundColor: `${theme.primary}15`,
              },
            ]}
          >
            <Icon
              name="business-outline"
              size={34}
              color={theme.primary}
            />
          </View>

          <View style={styles.introTextContainer}>
            <Text
              style={[
                styles.introTitle,
                {
                  color: theme.text,
                },
              ]}
            >
              Bank information
            </Text>

            <Text
              style={[
                styles.introText,
                {
                  color:
                    theme.secondaryText || '#777777',
                },
              ]}
            >
              Enter the details associated with your bank
              account.
            </Text>
          </View>
        </View>

        {/* Form Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor:
                theme.card || theme.background,
            },
          ]}
        >
          {renderInput({
            icon: 'business-outline',
            label: 'Bank Name',
            placeholder: 'Royal Bank of Canada',
            value: bankName,
            onChangeText: text => {
              setBankName(text);
              setBankNameError('');
            },
            error: bankNameError,
          })}

          {renderInput({
            icon: 'person-outline',
            label: 'Account Holder Name',
            placeholder: 'Full Name',
            value: holderName,
            onChangeText: text => {
              setHolderName(text);
              setHolderNameError('');
            },
            error: holderNameError,
          })}

          {renderInput({
            icon: 'card-outline',
            label: 'Account Number',
            placeholder: '**** 123',
            value: accountNumber,
            onChangeText: text => {
              setAccountNumber(text);
              setAccountNumberError('');
            },
            keyboardType: 'numeric',
            error: accountNumberError,
          })}

          {/* Two-column fields */}
          <View style={styles.row}>
            <View style={styles.halfField}>
              {renderInput({
                icon: 'keypad-outline',
                label: 'Transit No',
                placeholder: '12345',
                value: transitNo,
                onChangeText: text => {
                  setTransitNo(text);
                  setTransitNoError('');
                },
                keyboardType: 'numeric',
                error: transitNoError,
              })}
            </View>

            <View style={styles.halfField}>
              {renderInput({
                icon: 'document-text-outline',
                label: 'Institution No',
                placeholder: '123',
                value: institutionNo,
                onChangeText: text => {
                  setInstitutionNo(text);
                  setInstitutionNoError('');
                },
                keyboardType: 'numeric',
                error: institutionNoError,
              })}
            </View>
          </View>

          {/* Security Information */}
          <View
            style={[
              styles.securityBox,
              {
                backgroundColor: `${theme.primary}10`,
              },
            ]}
          >
            <Icon
              name="shield-checkmark-outline"
              size={23}
              color={theme.primary}
            />

            <View style={styles.securityContent}>
              <Text
                style={[
                  styles.securityTitle,
                  {
                    color: theme.text,
                  },
                ]}
              >
                Your information is secure
              </Text>

              <Text
                style={[
                  styles.securityText,
                  {
                    color:
                      theme.secondaryText || '#777777',
                  },
                ]}
              >
                Your bank details are handled securely and
                are only used for payment processing.
              </Text>
            </View>
          </View>

          {/* Proceed Button */}
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: theme.primary,
              },
              loading && styles.disabledButton,
            ]}
            onPress={handleProceed}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <>
                <ActivityIndicator
                  size="small"
                  color={theme.buttonText || '#FFFFFF'}
                />

                <Text
                  style={[
                    styles.btnText,
                    {
                      color:
                        theme.buttonText || '#FFFFFF',
                    },
                  ]}
                >
                  Processing...
                </Text>
              </>
            ) : (
              <>
                <Text
                  style={[
                    styles.btnText,
                    {
                      color:
                        theme.buttonText || '#FFFFFF',
                    },
                  ]}
                >
                  Proceed
                </Text>

                <Icon
                  name="arrow-forward"
                  size={20}
                  color={theme.buttonText || '#FFFFFF'}
                />
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Bottom Note */}
        <View style={styles.bottomNote}>
          <Icon
            name="lock-closed-outline"
            size={16}
            color={theme.secondaryText || '#777777'}
          />

          <Text
            style={[
              styles.bottomNoteText,
              {
                color:
                  theme.secondaryText || '#777777',
              },
            ]}
          >
            Protected payment information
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
    paddingTop: 18,
    paddingBottom: 30,
  },

  /* Header */

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  backButton: {
  width: 44,
  height: 44,
  borderRadius: 14,
  alignItems: 'center',
  justifyContent: 'center',

  borderWidth: 0,
  shadowColor: 'transparent',
  shadowOpacity: 0,
  shadowRadius: 0,
  elevation: 0,
},

  headerTextContainer: {
    flex: 1,
    marginLeft: 14,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
  },

  headerSubtitle: {
    fontSize: 13,
    marginTop: 3,
  },

  /* Intro */

  introContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  bankIconContainer: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  introTextContainer: {
    flex: 1,
    marginLeft: 13,
  },

  introTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 3,
  },

  introText: {
    fontSize: 12.5,
    lineHeight: 18,
  },

  /* Form */

  card: {
    borderRadius: 22,
    padding: 18,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },

  fieldWrapper: {
    marginBottom: 17,
  },

  label: {
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 7,
  },

  inputContainer: {
    minHeight: 54,
    borderWidth: 1.5,
    borderRadius: 14,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 13,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 14.5,
    minHeight: 52,
    paddingVertical: 0,
  },

  /* Two-column fields */

  row: {
    flexDirection: 'row',
    gap: 10,
  },

  halfField: {
    flex: 1,
  },

  /* Errors */

  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    paddingHorizontal: 3,
  },

  errorText: {
    color: '#EF4444',
    fontSize: 11.5,
    marginLeft: 4,
  },

  /* Security */

  securityBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    borderRadius: 15,
    padding: 13,

    marginTop: 2,
    marginBottom: 18,
  },

  securityContent: {
    flex: 1,
    marginLeft: 10,
  },

  securityTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 3,
  },

  securityText: {
    fontSize: 11.5,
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

  disabledButton: {
    opacity: 0.7,
  },

  btnText: {
    fontWeight: '800',
    fontSize: 15,
    marginHorizontal: 10,
  },

  /* Bottom */

  bottomNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },

  bottomNoteText: {
    fontSize: 11.5,
    marginLeft: 6,
  },
});


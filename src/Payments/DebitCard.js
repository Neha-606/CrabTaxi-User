// import React, { useState, useContext } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
// } from 'react-native';
// import { setLastPaymentMethod } from '../utils/PaymentStore';
// import { ThemeContext } from '../Theme/ThemeContext';
// import Icon from 'react-native-vector-icons/Ionicons';

// export default function DebitCard({ navigation }) {
//   const { theme } = useContext(ThemeContext);

//   const [cardNumber, setCardNumber] = useState('');
//   const [expiry, setExpiry] = useState('');
//   const [cvv, setCvv] = useState('');

//   const [cardNumberError, setCardNumberError] = useState('');
//   const [expiryError, setExpiryError] = useState('');
//   const [cvvError, setCvvError] = useState('');

//   const payNow = () => {
//     let valid = true;

//     if (!cardNumber || cardNumber.length < 16) {
//       setCardNumberError('Valid card number is required');
//       valid = false;
//     } else {
//       setCardNumberError('');
//     }

//     if (!expiry || !expiry.includes('/')) {
//       setExpiryError('Valid expiry (MM/YY) is required');
//       valid = false;
//     } else {
//       setExpiryError('');
//     }

//     if (!cvv || cvv.length < 3) {
//       setCvvError('Valid CVV is required');
//       valid = false;
//     } else {
//       setCvvError('');
//     }

//     if (!valid) return;

//     setLastPaymentMethod('DebitCard');
//     Alert.alert('Payment successful');
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: theme.background }]}>
//       <View style={[styles.card, { backgroundColor: theme.card }]}>
//         <TouchableOpacity
//           style={styles.header}
//           onPress={() => navigation.navigate('PaymentMethod')}
//         >
//           <Icon
//             name="close"
//             size={30}
//             color="red"
//             style={[styles.closeIcon, { borderColor: theme.primary }]}
//           />
//           <Text style={[styles.headerText, { color: theme.primary }]}>
//             Card Details
//           </Text>
//         </TouchableOpacity>

//         <Text style={[styles.label, { color: theme.text }]}>Card Number</Text>
//         <TextInput
//           style={[
//             styles.input,
//             {
//               borderColor: theme.primary,
//               backgroundColor: theme.inputBackground,
//               color: theme.text,
//             },
//             cardNumberError ? styles.errorInput : null,
//           ]}
//           placeholder="xxxx xxxx xxxx xxxx"
//           placeholderTextColor={theme.placeholder}
//           keyboardType="numeric"
//           maxLength={16}
//           onChangeText={text => {
//             setCardNumber(text.replace(/[^0-9]/g, ''));
//             setCardNumberError('');
//           }}
//         />
//         {cardNumberError ? (
//           <Text style={styles.errorText}>{cardNumberError}</Text>
//         ) : null}

//         <View style={styles.row}>
//           <View style={{ flex: 1, marginRight: 10 }}>
//             <Text style={[styles.label, { color: theme.text }]}>Expiry</Text>
//             <TextInput
//               style={[
//                 styles.input,
//                 {
//                   borderColor: theme.primary,
//                   backgroundColor: theme.inputBackground,
//                   color: theme.text,
//                 },
//                 expiryError ? styles.errorInput : null,
//               ]}
//               placeholder="MM/YY"
//               placeholderTextColor={theme.placeholder}
//               maxLength={5}
//               onChangeText={text => {
//                 setExpiry(text);
//                 setExpiryError('');
//               }}
//             />
//             {expiryError ? (
//               <Text style={styles.errorText}>{expiryError}</Text>
//             ) : null}
//           </View>

//           {/* CVV */}
//           <View style={{ flex: 1 }}>
//             <Text style={[styles.label, { color: theme.text }]}>CVV</Text>
//             <TextInput
//               style={[
//                 styles.input,
//                 {
//                   borderColor: theme.primary,
//                   backgroundColor: theme.inputBackground,
//                   color: theme.text,
//                 },
//                 cvvError ? styles.errorInput : null,
//               ]}
//               placeholder="123"
//               placeholderTextColor={theme.placeholder}
//               keyboardType="numeric"
//               secureTextEntry
//               maxLength={3}
//               onChangeText={text => {
//                 setCvv(text.replace(/[^0-9]/g, ''));
//                 setCvvError('');
//               }}
//             />
//             {cvvError ? <Text style={styles.errorText}>{cvvError}</Text> : null}
//           </View>
//         </View>
//       </View>

//       {/* Pay Button */}
//       <TouchableOpacity
//         style={[styles.button, { backgroundColor: theme.primary }]}
//         onPress={payNow}
//       >
//         <Text style={[styles.btnText, { color: theme.buttonText }]}>
//           Pay Now
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 40,
//   },

//   closeIcon: {
//     borderWidth: 3,
//     padding: 4,
//   },

//   headerText: {
//     flex: 1,
//     textAlign: 'center',
//     fontSize: 24,
//     fontWeight: '700',
//   },

//   label: {
//     marginTop: 12,
//     fontSize: 16,
//     fontWeight: 'bold',
//   },

//   input: {
//     borderWidth: 1,
//     borderRadius: 10,
//     padding: 14,
//     marginTop: 6,
//   },

//   row: {
//     flexDirection: 'row',
//     marginTop: 10,
//   },

//   button: {
//     padding: 16,
//     borderRadius: 8,
//     marginTop: 30,
//     alignItems: 'center',
//     marginHorizontal: 40,
//   },

//   card: {
//     borderRadius: 20,
//     padding: 30,
//     marginTop: 40,
//   },

//   btnText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },

//   errorInput: {
//     borderColor: 'red',
//   },

//   errorText: {
//     color: 'red',
//     marginTop: 4,
//     fontSize: 13,
//   },
// });


import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { setLastPaymentMethod } from '../utils/PaymentStore';
import { ThemeContext } from '../Theme/ThemeContext';
import Icon from 'react-native-vector-icons/Ionicons';

export default function DebitCard({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [cardNumberError, setCardNumberError] = useState('');
  const [expiryError, setExpiryError] = useState('');
  const [cvvError, setCvvError] = useState('');

  const payNow = () => {
    let valid = true;

    if (!cardNumber || cardNumber.length < 16) {
      setCardNumberError('Valid card number is required');
      valid = false;
    } else {
      setCardNumberError('');
    }

    if (!expiry || !expiry.includes('/')) {
      setExpiryError('Valid expiry (MM/YY) is required');
      valid = false;
    } else {
      setExpiryError('');
    }

    if (!cvv || cvv.length < 3) {
      setCvvError('Valid CVV is required');
      valid = false;
    } else {
      setCvvError('');
    }

    if (!valid) return;

    setLastPaymentMethod('DebitCard');

    Alert.alert('Success', 'Payment successful');
  };

  const formatCardNumber = text => {
    const numbersOnly = text.replace(/[^0-9]/g, '');
    return numbersOnly.slice(0, 16);
  };

  const formatExpiry = text => {
    const numbersOnly = text.replace(/[^0-9]/g, '');

    if (numbersOnly.length > 2) {
      return `${numbersOnly.slice(0, 2)}/${numbersOnly.slice(2, 4)}`;
    }

    return numbersOnly;
  };

  const maskedCardNumber = () => {
    if (!cardNumber) {
      return '•••• •••• •••• ••••';
    }

    const padded = cardNumber.padEnd(16, '•');

    return `${padded.slice(0, 4)} ${padded.slice(
      4,
      8,
    )} ${padded.slice(8, 12)} ${padded.slice(12, 16)}`;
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
            Debit Card
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* Intro */}
        <View style={styles.introSection}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: theme.primary },
            ]}
          >
            <Icon
              name="card-outline"
              size={28}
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
              Add Debit Card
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
              Enter your card details securely to complete
              your payment.
            </Text>
          </View>
        </View>

        {/* Card Preview */}
        <View
          style={[
            styles.cardPreview,
            { backgroundColor: theme.primary },
          ]}
        >
          <View style={styles.cardTopRow}>
            <View style={styles.chip}>
              <View style={styles.chipLine} />
              <View style={styles.chipLine} />
              <View style={styles.chipLine} />
            </View>

            <Icon
              name="card-outline"
              size={30}
              color={theme.buttonText}
            />
          </View>

          <Text
            style={[
              styles.previewNumber,
              { color: theme.buttonText },
            ]}
          >
            {maskedCardNumber()}
          </Text>

          <View style={styles.previewBottom}>
            <View>
              <Text style={styles.previewLabel}>
                CARD HOLDER
              </Text>
              <Text
                style={[
                  styles.previewValue,
                  { color: theme.buttonText },
                ]}
              >
                CARD HOLDER
              </Text>
            </View>

            <View>
              <Text style={styles.previewLabel}>
                EXPIRES
              </Text>
              <Text
                style={[
                  styles.previewValue,
                  { color: theme.buttonText },
                ]}
              >
                {expiry || 'MM/YY'}
              </Text>
            </View>
          </View>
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
              Card Details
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

          {/* Card Number */}
          <View style={styles.fieldContainer}>
            <Text
              style={[
                styles.label,
                { color: theme.text },
              ]}
            >
              Card Number
            </Text>

            <View
              style={[
                styles.inputWrapper,
                {
                  backgroundColor:
                    theme.inputBackground ||
                    theme.surface ||
                    theme.card,
                  borderColor: cardNumberError
                    ? '#E53935'
                    : theme.border || theme.primary,
                },
              ]}
            >
              <Icon
                name="card-outline"
                size={20}
                color={
                  cardNumberError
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
                placeholder="1234 5678 9012 3456"
                placeholderTextColor={
                  theme.placeholder || '#999'
                }
                keyboardType="numeric"
                maxLength={16}
                value={cardNumber}
                onChangeText={text => {
                  setCardNumber(formatCardNumber(text));
                  setCardNumberError('');
                }}
              />
            </View>

            {cardNumberError ? (
              <View style={styles.errorRow}>
                <Icon
                  name="alert-circle-outline"
                  size={15}
                  color="#E53935"
                />
                <Text style={styles.errorText}>
                  {cardNumberError}
                </Text>
              </View>
            ) : null}
          </View>

          {/* Expiry + CVV */}
          <View style={styles.row}>
            {/* Expiry */}
            <View
              style={[
                styles.halfField,
                { marginRight: 8 },
              ]}
            >
              <Text
                style={[
                  styles.label,
                  { color: theme.text },
                ]}
              >
                Expiry
              </Text>

              <View
                style={[
                  styles.inputWrapper,
                  {
                    backgroundColor:
                      theme.inputBackground ||
                      theme.surface ||
                      theme.card,
                    borderColor: expiryError
                      ? '#E53935'
                      : theme.border || theme.primary,
                  },
                ]}
              >
                <Icon
                  name="calendar-outline"
                  size={19}
                  color={
                    expiryError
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
                  placeholder="MM/YY"
                  placeholderTextColor={
                    theme.placeholder || '#999'
                  }
                  keyboardType="numeric"
                  maxLength={5}
                  value={expiry}
                  onChangeText={text => {
                    setExpiry(formatExpiry(text));
                    setExpiryError('');
                  }}
                />
              </View>

              {expiryError ? (
                <View style={styles.errorRow}>
                  <Icon
                    name="alert-circle-outline"
                    size={14}
                    color="#E53935"
                  />
                  <Text style={styles.errorText}>
                    {expiryError}
                  </Text>
                </View>
              ) : null}
            </View>

            {/* CVV */}
            <View
              style={[
                styles.halfField,
                { marginLeft: 8 },
              ]}
            >
              <View style={styles.cvvLabelRow}>
                <Text
                  style={[
                    styles.label,
                    { color: theme.text },
                  ]}
                >
                  CVV
                </Text>

                <Icon
                  name="help-circle-outline"
                  size={16}
                  color={
                    theme.secondaryText ||
                    theme.placeholder ||
                    '#777'
                  }
                />
              </View>

              <View
                style={[
                  styles.inputWrapper,
                  {
                    backgroundColor:
                      theme.inputBackground ||
                      theme.surface ||
                      theme.card,
                    borderColor: cvvError
                      ? '#E53935'
                      : theme.border || theme.primary,
                  },
                ]}
              >
                <Icon
                  name="shield-checkmark-outline"
                  size={19}
                  color={
                    cvvError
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
                  placeholder="123"
                  placeholderTextColor={
                    theme.placeholder || '#999'
                  }
                  keyboardType="numeric"
                  secureTextEntry
                  maxLength={3}
                  value={cvv}
                  onChangeText={text => {
                    setCvv(
                      text.replace(/[^0-9]/g, ''),
                    );
                    setCvvError('');
                  }}
                />
              </View>

              {cvvError ? (
                <View style={styles.errorRow}>
                  <Icon
                    name="alert-circle-outline"
                    size={14}
                    color="#E53935"
                  />
                  <Text style={styles.errorText}>
                    {cvvError}
                  </Text>
                </View>
              ) : null}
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
              Your card information is protected with secure
              payment processing.
            </Text>
          </View>
        </View>

        {/* Pay Button */}
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: theme.primary },
          ]}
          onPress={payNow}
          activeOpacity={0.85}
        >
          <Icon
            name="lock-closed-outline"
            size={19}
            color={theme.buttonText}
          />

          <Text
            style={[
              styles.btnText,
              { color: theme.buttonText },
            ]}
          >
            Pay Now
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
            name="shield-checkmark-outline"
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
            Secure & protected payment
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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

  /* Card Preview */
  cardPreview: {
    height: 190,
    borderRadius: 22,
    padding: 22,
    marginBottom: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,

    elevation: 5,
  },

  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  chip: {
    width: 42,
    height: 30,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'space-evenly',
    paddingVertical: 4,
  },

  chipLine: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.7)',
    marginHorizontal: 5,
  },

  previewNumber: {
    fontSize: 19,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: 26,
  },

  previewBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  previewLabel: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '700',
    marginBottom: 3,
  },

  previewValue: {
    fontSize: 11,
    fontWeight: '700',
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

  /* Fields */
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
    marginRight: 9,
  },

  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 13,
  },

  row: {
    flexDirection: 'row',
    marginTop: 3,
  },

  halfField: {
    flex: 1,
  },

  cvvLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 2,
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
  button: {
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

  btnText: {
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

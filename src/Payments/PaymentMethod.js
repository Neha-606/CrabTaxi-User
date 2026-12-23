import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

const PaymentMethod = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);

  const paymentMethods = [
    {
      title: 'Bank Transfer',
      subtitle: 'Transfer your earnings directly to your bank',
      icon: 'business-outline',
      screen: 'BankAccount',
    },
    {
      title: 'Debit Card',
      subtitle: 'Add or manage your debit card',
      icon: 'card-outline',
      screen: 'DebitCard',
    },
    {
      title: 'E-Transfer',
      subtitle: 'Send and receive money electronically',
      icon: 'swap-horizontal-outline',
      screen: 'Etransfer',
    },
  ];

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle={
          theme.background === '#000000' ||
          theme.background === '#121212'
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.background}
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={[
              styles.backButton,
              {
                backgroundColor: theme.card || theme.background,
                borderColor: theme.primary,
              },
            ]}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Icon
              name="close-outline"
              size={24}
              color={theme.text}
            />
          </TouchableOpacity>

          <View style={styles.headerTitleContainer}>
            <Text
              style={[
                styles.headerText,
                { color: theme.text },
              ]}
            >
              Payment Method
            </Text>

            <Text
              style={[
                styles.headerSubtitle,
                { color: theme.secondaryText || '#777' },
              ]}
            >
              Manage your preferred payment option
            </Text>
          </View>

          <View style={styles.headerSpacer} />
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Choose payment method
          </Text>

          <Text
            style={[
              styles.sectionSubtitle,
              { color: theme.secondaryText || '#777' },
            ]}
          >
            Select an option to continue
          </Text>
        </View>

        {/* Payment Options */}
        <View style={styles.paymentList}>
          {paymentMethods.map((method, index) => (
            <TouchableOpacity
              key={method.screen}
              activeOpacity={0.8}
              style={[
                styles.paymentCard,
                {
                  backgroundColor:
                    theme.card || theme.surface || theme.background,
                  borderColor:
                    theme.border || 'rgba(128,128,128,0.20)',
                },
              ]}
              onPress={() => navigation.navigate(method.screen)}
            >
              {/* Icon Container */}
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: `${theme.primary}15`,
                  },
                ]}
              >
                <Icon
                  name={method.icon}
                  size={28}
                  color={theme.primary}
                />
              </View>

              {/* Text */}
              <View style={styles.paymentInfo}>
                <Text
                  style={[
                    styles.paymentTitle,
                    { color: theme.text },
                  ]}
                >
                  {method.title}
                </Text>

                <Text
                  style={[
                    styles.paymentSubtitle,
                    {
                      color:
                        theme.secondaryText || '#777',
                    },
                  ]}
                >
                  {method.subtitle}
                </Text>
              </View>

              {/* Arrow */}
              <View
                style={[
                  styles.arrowContainer,
                  {
                    backgroundColor: `${theme.primary}12`,
                  },
                ]}
              >
                <Icon
                  name="chevron-forward"
                  size={20}
                  color={theme.primary}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Secure Payment Info */}
        <View
          style={[
            styles.securityBox,
            {
              backgroundColor: `${theme.primary}10`,
              borderColor: `${theme.primary}30`,
            },
          ]}
        >
          <View
            style={[
              styles.securityIcon,
              { backgroundColor: theme.primary },
            ]}
          >
            <Icon
              name="shield-checkmark-outline"
              size={20}
              color="#fff"
            />
          </View>

          <View style={styles.securityContent}>
            <Text
              style={[
                styles.securityTitle,
                { color: theme.text },
              ]}
            >
              Secure payments
            </Text>

            <Text
              style={[
                styles.securityText,
                {
                  color:
                    theme.secondaryText || '#777',
                },
              ]}
            >
              Your payment information is handled securely
              and protected.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
    marginBottom: 30,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },

  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  headerText: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  headerSubtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },

  headerSpacer: {
    width: 46,
  },

  /* Section */
  sectionHeader: {
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
  },

  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },

  /* Payment List */
  paymentList: {
    gap: 14,
  },

  paymentCard: {
    minHeight: 94,
    borderRadius: 18,
    borderWidth: 1,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 15,
    paddingVertical: 14,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },

  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 14,
  },

  paymentInfo: {
    flex: 1,
    paddingRight: 8,
  },

  paymentTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 5,
  },

  paymentSubtitle: {
    fontSize: 12.5,
    lineHeight: 18,
  },

  arrowContainer: {
    width: 34,
    height: 34,
    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Security */
  securityBox: {
    flexDirection: 'row',
    alignItems: 'center',

    borderWidth: 1,
    borderRadius: 16,

    padding: 14,
    marginTop: 28,
  },

  securityIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 12,
  },

  securityContent: {
    flex: 1,
  },

  securityTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 3,
  },

  securityText: {
    fontSize: 11.5,
    lineHeight: 17,
  },
});

export default PaymentMethod;


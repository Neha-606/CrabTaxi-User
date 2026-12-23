
import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';
import { getLastPaymentMethod } from '../utils/PaymentStore';

export default function PaymentFailed({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const retryPayment = () => {
    const last = getLastPaymentMethod();

    if (last) {
      navigation.navigate(last);
    } else {
      navigation.navigate('Payment');
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        backgroundColor={theme.background}
        barStyle={
          theme.background === '#000000'
            ? 'light-content'
            : 'dark-content'
        }
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.backButton,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || '#E5E7EB',
            },
          ]}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Icon
            name="arrow-back"
            size={22}
            color={theme.text}
          />
        </TouchableOpacity>

        <Text
          style={[styles.headerTitle, { color: theme.text }]}
        >
          Payment
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Error illustration */}
        <View style={styles.statusSection}>
          <View style={styles.iconOuterCircle}>
            <View style={styles.iconInnerCircle}>
              <Icon
                name="close-circle"
                size={74}
                color="#DC2626"
              />
            </View>
          </View>

          <Text
            style={[styles.title, { color: theme.text }]}
          >
            Payment Failed!
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.text, opacity: 0.7 },
            ]}
          >
            We couldn’t process your payment. Don’t worry,
            you can try again or choose another payment method.
          </Text>
        </View>

        {/* Information card */}
        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || '#E5E7EB',
            },
          ]}
        >
          <View style={styles.infoIconContainer}>
            <Icon
              name="information-circle-outline"
              size={23}
              color={theme.primary}
            />
          </View>

          <View style={styles.infoContent}>
            <Text
              style={[styles.infoTitle, { color: theme.text }]}
            >
              What can you do?
            </Text>

            <Text
              style={[
                styles.infoDescription,
                { color: theme.text, opacity: 0.7 },
              ]}
            >
              Check your payment details or select another
              payment method before trying again.
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              { backgroundColor: theme.primary },
            ]}
            onPress={retryPayment}
            activeOpacity={0.8}
          >
            <Icon
              name="refresh-outline"
              size={21}
              color="#FFFFFF"
            />

            <Text style={styles.primaryButtonText}>
              Retry Payment
            </Text>

            <Icon
              name="arrow-forward"
              size={19}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.secondaryButton,
              {
                backgroundColor: theme.card,
                borderColor: theme.border || '#E5E7EB',
              },
            ]}
            onPress={() => navigation.navigate('PaymentMethod')}
            activeOpacity={0.8}
          >
            <Icon
              name="wallet-outline"
              size={22}
              color={theme.primary}
            />

            <Text
              style={[
                styles.secondaryButtonText,
                { color: theme.text },
              ]}
            >
              Change Payment Method
            </Text>

            <Icon
              name="chevron-forward"
              size={20}
              color={theme.text}
            />
          </TouchableOpacity>
        </View>

        {/* Footer note */}
        <View style={styles.footer}>
          <Icon
            name="shield-checkmark-outline"
            size={18}
            color={theme.text}
          />

          <Text
            style={[
              styles.footerText,
              { color: theme.text, opacity: 0.65 },
            ]}
          >
            Please check your payment details before retrying.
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

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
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
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 14,
  },

  headerSpacer: {
    width: 4,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingBottom: 30,
  },

  statusSection: {
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 30,
  },

  iconOuterCircle: {
    width: 142,
    height: 142,
    borderRadius: 71,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 26,
  },

  iconInnerCircle: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 29,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 23,
    textAlign: 'center',
    paddingHorizontal: 6,
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 26,
  },

  infoIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  infoContent: {
    flex: 1,
    paddingTop: 2,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 7,
  },

  infoDescription: {
    fontSize: 13,
    lineHeight: 21,
  },

  actionsContainer: {
    gap: 14,
  },

  primaryButton: {
    minHeight: 56,
    borderRadius: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  primaryButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  secondaryButton: {
    minHeight: 56,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  secondaryButtonText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
    gap: 8,
    paddingHorizontal: 5,
  },

  footerText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
  },
});
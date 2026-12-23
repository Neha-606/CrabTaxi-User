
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

export default function PaymentRefundIssue({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const supportOptions = [
    {
      title: 'Payment Failed',
      description: 'Get help with unsuccessful payments',
      icon: 'card-outline',
      route: 'PaymentFailed',
    },
    {
      title: 'Charged but Ride Not Completed',
      description: 'Report a charge for an incomplete ride',
      icon: 'car-outline',
      route: 'ChargedButRideNotCompleted',
    },
    {
      title: 'Refund Status',
      description: 'Check the progress of your refund',
      icon: 'wallet-outline',
      route: 'RefundStatus',
    },
  ];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        backgroundColor={theme.background}
        barStyle={theme.background === '#000000' ? 'light-content' : 'dark-content'}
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
          Payments & Refunds
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Intro section */}
        <View
          style={[
            styles.introCard,
            { backgroundColor: theme.primary },
          ]}
        >
          <View style={styles.introIconContainer}>
            <Icon
              name="receipt-outline"
              size={30}
              color={theme.primary}
            />
          </View>

          <Text style={styles.introTitle}>
            How can we help?
          </Text>

          <Text style={styles.introDescription}>
            Choose a payment or refund issue below and we’ll help
            you find the right solution.
          </Text>

          <View style={styles.introBottomRow}>
            <Icon
              name="shield-checkmark-outline"
              size={16}
              color="#FFFFFF"
            />
            <Text style={styles.introBottomText}>
              Payment support
            </Text>
          </View>
        </View>

        {/* Options heading */}
        <View style={styles.sectionHeader}>
          <Text
            style={[styles.sectionTitle, { color: theme.text }]}
          >
            Select an issue
          </Text>

          <Text
            style={[styles.sectionSubtitle, { color: theme.text }]}
          >
            Choose the option that matches your problem.
          </Text>
        </View>

        {/* Support options */}
        <View style={styles.optionsContainer}>
          {supportOptions.map((item, index) => (
            <TouchableOpacity
              key={item.route}
              style={[
                styles.optionCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border || '#E5E7EB',
                },
                index === supportOptions.length - 1 &&
                  styles.lastOption,
              ]}
              onPress={() => navigation.navigate(item.route)}
              activeOpacity={0.75}
            >
              <View
                style={[
                  styles.optionIconContainer,
                  {
                    backgroundColor:
                      theme.primary + '18',
                  },
                ]}
              >
                <Icon
                  name={item.icon}
                  size={25}
                  color={theme.primary}
                />
              </View>

              <View style={styles.optionContent}>
                <Text
                  style={[
                    styles.optionTitle,
                    { color: theme.text },
                  ]}
                >
                  {item.title}
                </Text>

                <Text
                  style={[
                    styles.optionDescription,
                    { color: theme.text, opacity: 0.7 },
                  ]}
                >
                  {item.description}
                </Text>
              </View>

              <Icon
                name="chevron-forward"
                size={21}
                color={theme.text}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Help note */}
        <View
          style={[
            styles.helpCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || '#E5E7EB',
            },
          ]}
        >
          <Icon
            name="information-circle-outline"
            size={22}
            color={theme.primary}
          />

          <View style={styles.helpTextContainer}>
            <Text
              style={[styles.helpTitle, { color: theme.text }]}
            >
              Need more help?
            </Text>

            <Text
              style={[
                styles.helpDescription,
                { color: theme.text, opacity: 0.7 },
              ]}
            >
              Select the closest issue to view the available
              support options.
            </Text>
          </View>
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
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  introCard: {
    borderRadius: 24,
    padding: 22,
    marginTop: 8,
    marginBottom: 28,
  },

  introIconContainer: {
    width: 54,
    height: 54,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  introTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 10,
  },

  introDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: '#FFFFFF',
    opacity: 0.95,
  },

  introBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.3)',
  },

  introBottomText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },

  sectionHeader: {
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 6,
  },

  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.7,
  },

  optionsContainer: {
    gap: 14,
  },

  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 17,
    paddingHorizontal: 14,
  },

  lastOption: {
    marginBottom: 0,
  },

  optionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  optionContent: {
    flex: 1,
    paddingRight: 8,
  },

  optionTitle: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
    marginBottom: 5,
  },

  optionDescription: {
    fontSize: 12,
    lineHeight: 18,
  },

  helpCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 24,
  },

  helpTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  helpTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 5,
  },

  helpDescription: {
    fontSize: 12,
    lineHeight: 19,
  },
});
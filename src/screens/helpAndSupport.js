
import React, {useContext} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {ThemeContext} from '../Theme/ThemeContext';

export default function HelpAndSupport({navigation}) {
  const {theme} = useContext(ThemeContext);

  const supportOptions = [
    {
      title: 'Payment / Refund Issue',
      subtitle: 'Get help with payments and refunds',
      icon: 'wallet-outline',
      route: 'PaymentRefundIssue',
    },
    {
      title: 'Ride / Cancellation Issue',
      subtitle: 'Resolve problems with your ride',
      icon: 'car-outline',
      route: 'RideCancellationIssue',
    },
    {
      title: 'Contact Support',
      subtitle: 'Talk to our customer support team',
      icon: 'headset-outline',
      route: 'ContactSupport',
    },
  ];

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.background},
      ]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={[
            styles.backButton,
            {backgroundColor: theme.background},
          ]}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}>
          <Icon
            name="arrow-back"
            size={23}
            color={theme.text}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.headerTitle,
            {color: theme.text},
          ]}>
          Help & Support
        </Text>

        <View style={styles.headerRightSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Intro section */}
        <View
          style={[
            styles.introCard,
            {backgroundColor: theme.primary},
          ]}>
          <View style={styles.introIconContainer}>
            <Icon
              name="help-buoy-outline"
              size={35}
              color="#F97316"
            />
          </View>

          <Text style={styles.introTitle}>
            How can we help you?
          </Text>

          <Text style={styles.introDescription}>
            Find answers to your questions or get assistance with your
            CamCabs ride.
          </Text>
        </View>

        {/* Support options */}
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              {color: theme.text},
            ]}>
            What do you need help with?
          </Text>

          <Text
            style={[
              styles.sectionSubtitle,
              {color: theme.text},
            ]}>
            Select a topic to continue
          </Text>
        </View>

        {supportOptions.map((option, index) => (
          <TouchableOpacity
            key={option.route}
            style={[
              styles.optionCard,
              {
                backgroundColor: theme.background,
                borderColor: theme.primary,
              },
            ]}
            onPress={() => navigation.navigate(option.route)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={option.title}>
            <View
              style={[
                styles.optionIconContainer,
                {borderColor: theme.primary},
              ]}>
              <Icon
                name={option.icon}
                size={25}
                color={theme.primary}
              />
            </View>

            <View style={styles.optionContent}>
              <Text
                style={[
                  styles.optionTitle,
                  {color: theme.text},
                ]}>
                {option.title}
              </Text>

              <Text
                style={[
                  styles.optionSubtitle,
                  {color: theme.text},
                ]}>
                {option.subtitle}
              </Text>
            </View>

            <Icon
              name="chevron-forward"
              size={21}
              color={theme.primary}
            />
          </TouchableOpacity>
        ))}

        {/* Support note */}
        <View
          style={[
            styles.supportNote,
            {borderColor: theme.primary},
          ]}>
          <Icon
            name="information-circle-outline"
            size={21}
            color={theme.primary}
          />

          <View style={styles.supportNoteContent}>
            <Text
              style={[
                styles.supportNoteTitle,
                {color: theme.text},
              ]}>
              We're here to help
            </Text>

            <Text
              style={[
                styles.supportNoteText,
                {color: theme.text},
              ]}>
              Choose the relevant topic above to find assistance for
              your issue.
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.footerText,
            {color: theme.text},
          ]}>
          CamCabs • Help Centre
        </Text>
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
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 14,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: '800',
    marginLeft: 12,
  },

  headerRightSpace: {
    width: 12,
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 32,
  },

  introCard: {
    borderRadius: 22,
    padding: 22,
    marginBottom: 30,
    alignItems: 'flex-start',
  },

  introIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  introTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 9,
  },

  introDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: '#FFFFFF',
    opacity: 0.95,
  },

  sectionHeader: {
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },

  sectionSubtitle: {
    fontSize: 13,
    opacity: 0.7,
  },

  optionCard: {
    minHeight: 94,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 16,
    marginBottom: 14,
  },

  optionIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  optionContent: {
    flex: 1,
    marginRight: 8,
  },

  optionTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },

  optionSubtitle: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.7,
  },

  supportNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginTop: 12,
  },

  supportNoteContent: {
    flex: 1,
    marginLeft: 11,
  },

  supportNoteTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 5,
  },

  supportNoteText: {
    fontSize: 12,
    lineHeight: 19,
    opacity: 0.75,
  },

  footerText: {
    textAlign: 'center',
    fontSize: 12,
    opacity: 0.6,
    marginTop: 25,
  },
});
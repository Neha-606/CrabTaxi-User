import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function PrivacyPolicyScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const colors = {
    background: theme?.background || '#FFFFFF',
    card: theme?.card || '#FFFFFF',
    primary: theme?.primary || '#F97316',
    text: theme?.text || '#111827',
    secondary: theme?.secondaryText || '#6B7280',
    border: theme?.border || '#E5E7EB',
  };

  const privacySections = [
    {
      icon: 'shield-checkmark-outline',
      title: 'How We Use Your Information',
      description:
        'We use this information to operate the app, pay you, verify your identity, and ensure safety. We share some information with riders (like your location during a trip and your car details) and with our business partners (like payment processors) only when necessary. We use strong security to protect your data.',
    },
    {
      icon: 'person-outline',
      title: 'Your Privacy Rights',
      description:
        'You can always ask to see the information we have about you and request corrections. If you have a problem, contact our Privacy Officer first. You can also complain to the federal Privacy Commissioner.',
    },
  ];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        backgroundColor={colors.background}
        barStyle="dark-content"
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.closeButton,
            { borderColor: colors.border },
          ]}
          onPress={() => navigation.navigate('Settings')}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Close privacy policy"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Icon
            name="close-outline"
            size={26}
            color={colors.primary}
          />
        </TouchableOpacity>

        <Text
          style={[styles.headerTitle, { color: colors.primary }]}
        >
          Privacy Policy
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Privacy Banner */}
        <View
          style={[
            styles.heroCard,
            { backgroundColor: `${colors.primary}14` },
          ]}
        >
          <View style={styles.heroTextContainer}>
            <Text style={[styles.heroTitle, { color: colors.text }]}>
              Your Privacy{'\n'}Matters to Us
            </Text>

            <Text
              style={[
                styles.heroDescription,
                { color: colors.secondary },
              ]}
            >
              We are committed to keeping your information safe
              and secure.
            </Text>
          </View>

          <View
            style={[
              styles.heroIcon,
              { backgroundColor: colors.primary },
            ]}
          >
            <Icon
              name="shield-checkmark-outline"
              size={42}
              color="#FFFFFF"
            />
            <Icon
              name="lock-closed"
              size={18}
              color="#FFFFFF"
              style={styles.lockIcon}
            />
          </View>
        </View>

        {/* Privacy Information */}
        <View
          style={[
            styles.policyCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          {privacySections.map((section, index) => (
            <View
              key={section.title}
              style={[
                styles.policySection,
                index !== 0 && styles.sectionSpacing,
              ]}
            >
              <View
                style={[
                  styles.sectionIcon,
                  { backgroundColor: `${colors.primary}18` },
                ]}
              >
                <Icon
                  name={section.icon}
                  size={25}
                  color={colors.primary}
                />
              </View>

              <View style={styles.sectionContent}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: colors.text },
                  ]}
                >
                  {section.title}
                </Text>

                <Text
                  style={[
                    styles.sectionDescription,
                    { color: colors.secondary },
                  ]}
                >
                  {section.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Security Note */}
        <View
          style={[
            styles.securityNote,
            { backgroundColor: `${colors.primary}0D` },
          ]}
        >
          <Icon
            name="lock-closed-outline"
            size={20}
            color={colors.primary}
          />

          <Text
            style={[
              styles.securityText,
              { color: colors.text },
            ]}
          >
            Your privacy matters. Please review how your
            information is used and shared.
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Icon
            name="car-sport"
            size={27}
            color={colors.primary}
          />

          <Text style={[styles.brandText, { color: colors.text }]}>
            Cam<Text style={{ color: colors.primary }}>Cabs</Text>
          </Text>
        </View>

        <Text
          style={[
            styles.footerCaption,
            { color: colors.secondary },
          ]}
        >
          Your Safety • Our Priority
        </Text>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    minHeight: 68,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  closeButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
    textAlign: 'center',
  },

  headerSpacer: {
    width: 42,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },

  heroCard: {
    minHeight: 170,
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    overflow: 'hidden',
  },

  heroTextContainer: {
    flex: 1,
    paddingRight: 10,
  },

  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 31,
  },

  heroDescription: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 10,
  },

  heroIcon: {
    width: 76,
    height: 76,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },

  lockIcon: {
    position: 'absolute',
    bottom: 15,
    right: 13,
    backgroundColor: '#EA580C',
    borderRadius: 10,
    padding: 2,
  },

  policyCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
  },

  policySection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  sectionSpacing: {
    marginTop: 28,
    paddingTop: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#D1D5DB',
  },

  sectionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  sectionContent: {
    flex: 1,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 23,
    marginBottom: 10,
  },

  sectionDescription: {
    fontSize: 14,
    lineHeight: 23,
    fontWeight: '400',
  },

  securityNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    borderRadius: 15,
    marginTop: 18,
  },

  securityText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    marginLeft: 10,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },

  brandText: {
    fontSize: 23,
    fontWeight: '800',
    marginLeft: 7,
  },

  footerCaption: {
    textAlign: 'center',
    fontSize: 13,
    marginTop: 7,
  },

  bottomSpacing: {
    height: 20,
  },
});

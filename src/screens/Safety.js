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

export default function SafetyScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const colors = {
    background: theme?.background || '#FFFFFF',
    card: theme?.card || '#FFFFFF',
    primary: theme?.primary || '#F97316',
    text: theme?.text || '#111827',
    secondary: theme?.secondaryText || '#6B7280',
    border: theme?.border || '#E5E7EB',
  };

  const safetyOptions = [
    {
      title: 'Emergency SOS',
      description:
        'Get help quickly when you need it. Access emergency assistance options.',
      icon: 'alert-circle-outline',
      screen: 'Emergency',
    },
    {
      title: 'Live Ride Tracking',
      description:
        'Track your journey and access ride details while travelling.',
      icon: 'navigate-circle-outline',
      screen: 'LiveTracking',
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
          accessibilityLabel="Close safety screen"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Icon
            name="close-outline"
            size={27}
            color={colors.primary}
          />
        </TouchableOpacity>

        <Text
          style={[styles.headerTitle, { color: colors.primary }]}
        >
          Safety
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Banner */}
        <View
          style={[
            styles.heroCard,
            { backgroundColor: `${colors.primary}15` },
          ]}
        >
          <View style={styles.heroContent}>
            <Text
              style={[styles.heroTitle, { color: colors.text }]}
            >
              Your Safety{'\n'}Our Priority
            </Text>

            <Text
              style={[
                styles.heroDescription,
                { color: colors.secondary },
              ]}
            >
              We're here to help you stay informed and feel safer
              on every ride.
            </Text>
          </View>

          <View
            style={[
              styles.heroIconContainer,
              { backgroundColor: colors.primary },
            ]}
          >
            <Icon
              name="shield-checkmark-outline"
              size={43}
              color="#FFFFFF"
            />
            <Icon
              name="checkmark-circle"
              size={20}
              color="#FFFFFF"
              style={styles.heroCheck}
            />
          </View>
        </View>

        {/* Section Heading */}
        <View style={styles.sectionHeading}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Safety Centre
          </Text>
          <Text
            style={[
              styles.sectionSubtitle,
              { color: colors.secondary },
            ]}
          >
            Choose an option to get started
          </Text>
        </View>

        {/* Safety Options */}
        {safetyOptions.map((item) => (
          <TouchableOpacity
            key={item.screen}
            style={[
              styles.optionCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={item.title}
          >
            <View
              style={[
                styles.optionIconContainer,
                { backgroundColor: `${colors.primary}17` },
              ]}
            >
              <Icon
                name={item.icon}
                size={31}
                color={colors.primary}
              />
            </View>

            <View style={styles.optionContent}>
              <Text
                style={[styles.optionTitle, { color: colors.text }]}
              >
                {item.title}
              </Text>

              <Text
                style={[
                  styles.optionDescription,
                  { color: colors.secondary },
                ]}
              >
                {item.description}
              </Text>
            </View>

            <Icon
              name="chevron-forward"
              size={22}
              color={colors.primary}
            />
          </TouchableOpacity>
        ))}

        {/* Safety Reminder */}
        <View
          style={[
            styles.reminderCard,
            { backgroundColor: `${colors.primary}0D` },
          ]}
        >
          <Icon
            name="information-circle-outline"
            size={23}
            color={colors.primary}
          />

          <View style={styles.reminderContent}>
            <Text
              style={[styles.reminderTitle, { color: colors.text }]}
            >
              Travel Safely
            </Text>

            <Text
              style={[
                styles.reminderDescription,
                { color: colors.secondary },
              ]}
            >
              Check your ride details and share your trip with
              someone you trust when needed.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Icon
            name="shield-checkmark-outline"
            size={29}
            color={colors.primary}
          />

          <Text style={[styles.footerTitle, { color: colors.text }]}>
            Safe Rides. Safe Community.
          </Text>
        </View>

        <View style={styles.brandContainer}>
          <Icon
            name="car-sport"
            size={25}
            color={colors.primary}
          />

          <Text style={[styles.brandText, { color: colors.text }]}>
            Cam<Text style={{ color: colors.primary }}>Cabs</Text>
          </Text>
        </View>

        <Text
          style={[styles.tagline, { color: colors.secondary }]}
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
    borderWidth: 1,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: '800',
    textAlign: 'center',
  },

  headerSpacer: {
    width: 42,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 15,
  },

  heroCard: {
    minHeight: 170,
    borderRadius: 22,
    padding: 19,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 27,
  },

  heroContent: {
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

  heroIconContainer: {
    width: 76,
    height: 76,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroCheck: {
    position: 'absolute',
    right: 7,
    bottom: 7,
    backgroundColor: '#EA580C',
    borderRadius: 12,
  },

  sectionHeading: {
    marginBottom: 17,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },

  sectionSubtitle: {
    fontSize: 13,
    marginTop: 5,
  },

  optionCard: {
    minHeight: 112,
    borderWidth: 1,
    borderRadius: 19,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  optionIconContainer: {
    width: 57,
    height: 57,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  optionContent: {
    flex: 1,
    marginRight: 8,
  },

  optionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 7,
  },

  optionDescription: {
    fontSize: 12,
    lineHeight: 19,
  },

  reminderCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 17,
    marginTop: 7,
  },

  reminderContent: {
    flex: 1,
    marginLeft: 11,
  },

  reminderTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 5,
  },

  reminderDescription: {
    fontSize: 12,
    lineHeight: 19,
  },

  footer: {
    alignItems: 'center',
    marginTop: 28,
  },

  footerTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
  },

  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  brandText: {
    fontSize: 22,
    fontWeight: '800',
    marginLeft: 6,
  },

  tagline: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 6,
  },

  bottomSpacing: {
    height: 15,
  },
});
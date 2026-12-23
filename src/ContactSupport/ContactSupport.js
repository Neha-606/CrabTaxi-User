import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function ContactSupport({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const supportOptions = [
    {
      icon: 'chatbubble-ellipses-outline',
      title: 'Chat Support With Us',
      subtitle: 'Chat with our support team for quick assistance',
      screen: 'ChatSupport',
    },
    {
      icon: 'call-outline',
      title: 'Call With Us',
      subtitle: 'Speak directly with our customer support team',
      screen: 'CallSupportScreen',
    },
    {
      icon: 'mail-outline',
      title: 'Email Support',
      subtitle: 'Send us your query and we will get back to you',
      screen: 'EmailSupport',
    },
    {
      icon: 'document-text-outline',
      title: 'Submit Complaint',
      subtitle: 'Report an issue or submit a complaint',
      screen: 'IssueTyped',
    },
    {
      icon: 'settings-outline',
      title: 'Settings',
      subtitle: 'Manage your app preferences and account settings',
      screen: 'Settings',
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
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={[
              styles.backButton,
              {
                backgroundColor: theme.card,
              },
            ]}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={theme.text}
            />
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>
            <Text
              style={[
                styles.title,
                { color: theme.text },
              ]}
            >
              Contact Support
            </Text>

            <Text
              style={[
                styles.headerSubtitle,
                { color: theme.text },
              ]}
            >
              We're here to help you
            </Text>
          </View>
        </View>

        {/* Support Banner */}
        <View
          style={[
            styles.supportBanner,
            {
              backgroundColor: theme.primary,
            },
          ]}
        >
          <View style={styles.bannerIcon}>
            <Ionicons
              name="headset-outline"
              size={30}
              color="#fff"
            />
          </View>

          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>
              How can we help?
            </Text>

            <Text style={styles.bannerText}>
              Choose one of the options below and our support
              team will assist you.
            </Text>
          </View>
        </View>

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Get in touch
          </Text>

          <Text
            style={[
              styles.sectionSubtitle,
              { color: theme.text },
            ]}
          >
            Select a support option
          </Text>
        </View>

        {/* Support Options */}
        <View style={styles.optionsContainer}>
          {supportOptions.map((item, index) => (
            <TouchableOpacity
              key={item.screen}
              activeOpacity={0.75}
              style={[
                styles.optionCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.primary,
                },
              ]}
              onPress={() => navigation.navigate(item.screen)}
            >
              {/* Icon */}
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: theme.primary,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={23}
                  color="#fff"
                />
              </View>

              {/* Text */}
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
                    styles.optionSubtitle,
                    { color: theme.text },
                  ]}
                >
                  {item.subtitle}
                </Text>
              </View>

              {/* Arrow */}
              <Ionicons
                name="chevron-forward"
                size={21}
                color={theme.text}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={18}
            color={theme.primary}
          />

          <Text
            style={[
              styles.footerText,
              { color: theme.text },
            ]}
          >
            Your support experience matters to us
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
    paddingBottom: 35,
  },

  // Header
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
  marginRight: 13,
},


  headerTextContainer: {
    flex: 1,
  },

  title: {
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  headerSubtitle: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 3,
  },

  // Banner
  supportBanner: {
    minHeight: 120,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },

  bannerIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },

  bannerContent: {
    flex: 1,
  },

  bannerTitle: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 5,
  },

  bannerText: {
    color: '#fff',
    fontSize: 13,
    lineHeight: 19,
    opacity: 0.9,
  },

  // Section
  sectionHeader: {
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  sectionSubtitle: {
    fontSize: 13,
    opacity: 0.55,
    marginTop: 4,
  },

  // Options
  optionsContainer: {
    gap: 12,
  },

  optionCard: {
    minHeight: 82,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  optionContent: {
    flex: 1,
    paddingRight: 8,
  },

  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },

  optionSubtitle: {
    fontSize: 12.5,
    lineHeight: 17,
    opacity: 0.55,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
    paddingHorizontal: 10,
  },

  footerText: {
    fontSize: 12,
    opacity: 0.55,
    marginLeft: 6,
  },
});


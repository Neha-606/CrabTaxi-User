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

export default function Settings({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const settingsOptions = [
    {
      title: 'Password Reset',
      subtitle: 'Change or reset your account password',
      icon: 'lock-closed-outline',
      onPress: () => navigation.navigate('ResetPassword'),
    },
    {
      title: 'Choose Map',
      subtitle: 'Select your preferred map provider',
      icon: 'map-outline',
      onPress: () => navigation.navigate('ChooseMap'),
    },
    {
      title: 'Refer a Friend',
      subtitle: 'Invite friends and earn rewards',
      icon: 'people-outline',
      onPress: () => navigation.navigate('ReferFriend'),
    },
    {
      title: 'Privacy',
      subtitle: 'Manage your privacy preferences',
      icon: 'shield-checkmark-outline',
      onPress: () => navigation.navigate('Privacy'),
    },
    {
      title: 'Safety',
      subtitle: 'View safety features and information',
      icon: 'shield-outline',
      onPress: () => navigation.navigate('Safety'),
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
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={[
              styles.backButton,
              {
                borderColor: theme.primary,
                backgroundColor: theme.card,
              },
            ]}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Icon
              name="arrow-back"
              size={22}
              color={theme.primary}
            />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text
              style={[
                styles.headerTitle,
                { color: theme.text },
              ]}
            >
              Settings
            </Text>

            <Text
              style={[
                styles.headerSubtitle,
                { color: theme.secondaryText },
              ]}
            >
              Manage your account preferences
            </Text>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Preferences
          </Text>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {settingsOptions.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={[
                styles.optionCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border || theme.primary,
                },
              ]}
              activeOpacity={0.75}
              onPress={item.onPress}
            >
              {/* Icon */}
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: theme.primary + '18',
                  },
                ]}
              >
                <Icon
                  name={item.icon}
                  size={24}
                  color={theme.primary}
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
                    { color: theme.secondaryText },
                  ]}
                >
                  {item.subtitle}
                </Text>
              </View>

              {/* Arrow */}
              <Icon
                name="chevron-forward"
                size={21}
                color={theme.secondaryText}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Icon
            name="settings-outline"
            size={16}
            color={theme.secondaryText}
          />

          <Text
            style={[
              styles.footerText,
              { color: theme.secondaryText },
            ]}
          >
            Manage your CamCabs preferences
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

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
    marginBottom: 32,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerContent: {
    flex: 1,
    marginLeft: 15,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  headerSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },

  /* Section */
  sectionHeader: {
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
  },

  /* Options */
  optionsContainer: {
    gap: 12,
  },

  optionCard: {
    minHeight: 78,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionContent: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },

  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },

  optionSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },

  /* Footer */
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 20,
    gap: 6,
  },

  footerText: {
    fontSize: 12,
  },
});

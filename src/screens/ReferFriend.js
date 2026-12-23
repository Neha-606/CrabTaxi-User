import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
  Alert,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function ReferFriendScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [copied, setCopied] = useState(false);

  const referralCode = 'ABCD1234';

  const colors = {
    background: theme?.background || '#FFFFFF',
    card: theme?.card || '#FFFFFF',
    text: theme?.text || '#111827',
    secondary: theme?.secondaryText || '#6B7280',
    primary: theme?.primary || '#F97316',
    border: theme?.border || '#E5E7EB',
    buttonText: theme?.buttonText || '#FFFFFF',
  };

  const inviteMessage =
    `Hey! Join me on CamCabs! 🚕 ` +
    `Use my referral code ${referralCode} ` +
    `and enjoy ride credits. Let's ride together!`;

  const onShare = async () => {
    try {
      await Share.share({
        message: inviteMessage,
      });
    } catch (error) {
      console.error('Referral sharing failed:', error);
      Alert.alert(
        'Unable to Share',
        'Please try sharing your referral code again.',
      );
    }
  };

  const onCopyCode = async () => {
    // Clipboard requires a clipboard package.
    // Use the native Share sheet if no clipboard package is installed.
    try {
      const Clipboard = require('@react-native-clipboard/clipboard').default;
      Clipboard.setString(referralCode);
      setCopied(true);
      Alert.alert('Copied!', 'Your referral code has been copied.');
    } catch (error) {
      Alert.alert(
        'Copy Referral Code',
        `Your referral code is ${referralCode}.\n\nYou can share it using the Share Invite button.`,
      );
    }
  };

  const shareOptions = [
    {
      label: 'WhatsApp',
      icon: 'logo-whatsapp',
      color: '#25D366',
      background: '#EAFBF0',
    },
    {
      label: 'Instagram',
      icon: 'logo-instagram',
      color: '#C13584',
      background: '#FCECF5',
    },
    {
      label: 'Telegram',
      icon: 'paper-plane',
      color: '#229ED9',
      background: '#EAF6FD',
    },
    {
      label: 'Email',
      icon: 'mail-outline',
      color: colors.primary,
      background: '#FFF1E7',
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
        barStyle={
          colors.background.toLowerCase() === '#ffffff'
            ? 'dark-content'
            : 'light-content'
        }
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.backButton, { borderColor: colors.border }]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={colors.text}
          />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Refer a Friend
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View
          style={[
            styles.heroCard,
            { backgroundColor: colors.primary },
          ]}
        >
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroTitle}>
              Ride Together,{'\n'}Earn Together!
            </Text>

            <Text style={styles.heroDescription}>
              Invite your friends and enjoy more rewarding rides.
            </Text>
          </View>

          <View style={styles.heroIconContainer}>
            <Ionicons
              name="gift-outline"
              size={54}
              color="#FFFFFF"
            />
            <View style={styles.carIcon}>
              <Ionicons
                name="car-sport"
                size={32}
                color="#FFFFFF"
              />
            </View>
          </View>

          <View style={styles.heroDecoration} />
        </View>

        {/* Referral Code Card */}
        <View
          style={[
            styles.referralCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.sectionHeadingRow}>
            <View
              style={[
                styles.smallIconBox,
                { backgroundColor: `${colors.primary}18` },
              ]}
            >
              <Ionicons
                name="ticket-outline"
                size={22}
                color={colors.primary}
              />
            </View>

            <View style={styles.headingTextContainer}>
              <Text
                style={[styles.cardTitle, { color: colors.text }]}
              >
                Your Referral Code
              </Text>
              <Text
                style={[
                  styles.cardSubtitle,
                  { color: colors.secondary },
                ]}
              >
                Share it with your friends
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.codeBox,
              {
                borderColor: colors.primary,
                backgroundColor: `${colors.primary}0D`,
              },
            ]}
          >
            <Text
              selectable
              style={[styles.codeText, { color: colors.primary }]}
            >
              {referralCode}
            </Text>

            <TouchableOpacity
              onPress={onCopyCode}
              style={styles.copyButton}
              accessibilityRole="button"
              accessibilityLabel="Copy referral code"
            >
              <Ionicons
                name={copied ? 'checkmark-circle' : 'copy-outline'}
                size={23}
                color={colors.primary}
              />
              <Text
                style={[styles.copyText, { color: colors.primary }]}
              >
                {copied ? 'Copied' : 'Copy'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rewardNote}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color={colors.secondary}
            />
            <Text
              style={[
                styles.rewardNoteText,
                { color: colors.secondary },
              ]}
            >
              Share your code to invite friends to the app.
            </Text>
          </View>
        </View>

        {/* Sharing Options */}
        <View style={styles.shareSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Share Via
          </Text>
          <Text
            style={[
              styles.sectionDescription,
              { color: colors.secondary },
            ]}
          >
            Choose how you want to invite your friends
          </Text>

          <View style={styles.socialContainer}>
            {shareOptions.map((option) => (
              <TouchableOpacity
                key={option.label}
                style={styles.socialItem}
                onPress={onShare}
                activeOpacity={0.75}
                accessibilityRole="button"
                accessibilityLabel={`Share invitation using ${option.label}`}
              >
                <View
                  style={[
                    styles.socialIcon,
                    { backgroundColor: option.background },
                  ]}
                >
                  <Ionicons
                    name={option.icon}
                    size={28}
                    color={option.color}
                  />
                </View>

                <Text
                  style={[
                    styles.socialLabel,
                    { color: colors.text },
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* How It Works */}
        <View
          style={[
            styles.howItWorksCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.howHeading}>
            <View
              style={[
                styles.howIcon,
                { backgroundColor: `${colors.primary}18` },
              ]}
            >
              <Ionicons
                name="gift-outline"
                size={23}
                color={colors.primary}
              />
            </View>

            <Text style={[styles.cardTitle, { color: colors.text }]}>
              How It Works
            </Text>
          </View>

          {[
            {
              number: '1',
              title: 'Share your code',
              description: 'Invite friends to join.',
            },
            {
              number: '2',
              title: 'Friend joins',
              description: 'They sign up using your code.',
            },
            {
              number: '3',
              title: 'Enjoy rewards',
              description: 'Rewards apply when eligible.',
            },
          ].map((step, index) => (
            <View key={step.number} style={styles.stepRow}>
              <View
                style={[
                  styles.stepNumber,
                  { backgroundColor: colors.primary },
                ]}
              >
                <Text style={styles.stepNumberText}>
                  {step.number}
                </Text>
              </View>

              <View style={styles.stepTextContainer}>
                <Text
                  style={[styles.stepTitle, { color: colors.text }]}
                >
                  {step.title}
                </Text>
                <Text
                  style={[
                    styles.stepDescription,
                    { color: colors.secondary },
                  ]}
                >
                  {step.description}
                </Text>
              </View>

              {index < 2 && (
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={colors.secondary}
                />
              )}
            </View>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View
        style={[
          styles.bottomContainer,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.shareButton,
            { backgroundColor: colors.primary },
          ]}
          onPress={onShare}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Share referral invitation"
        >
          <Ionicons
            name="share-social-outline"
            size={22}
            color={colors.buttonText}
          />

          <Text
            style={[
              styles.shareButtonText,
              { color: colors.buttonText },
            ]}
          >
            Share Invite
          </Text>

          <Ionicons
            name="arrow-forward"
            size={20}
            color={colors.buttonText}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    minHeight: 62,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 42,
    height: 42,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '700',
  },

  headerSpacer: {
    width: 42,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  heroCard: {
    minHeight: 174,
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 22,
  },

  heroTextContainer: {
    flex: 1,
    zIndex: 1,
    paddingRight: 6,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    lineHeight: 29,
  },

  heroDescription: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 10,
    opacity: 0.95,
  },

  heroIconContainer: {
    width: 90,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },

  carIcon: {
    marginTop: 5,
  },

  heroDecoration: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    right: -55,
    top: -55,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },

  referralCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    marginBottom: 25,
  },

  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  smallIconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  headingTextContainer: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
  },

  cardSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },

  codeBox: {
    minHeight: 64,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  codeText: {
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: 2,
    flexShrink: 1,
  },

  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingLeft: 8,
  },

  copyText: {
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 5,
  },

  rewardNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 14,
  },

  rewardNoteText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 7,
  },

  shareSection: {
    marginBottom: 26,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
  },

  sectionDescription: {
    fontSize: 13,
    marginTop: 5,
    marginBottom: 19,
  },

  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  socialItem: {
    flex: 1,
    alignItems: 'center',
  },

  socialIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  socialLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 9,
  },

  howItWorksCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 17,
  },

  howHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  howIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
  },

  stepNumber: {
    width: 34,
    height: 34,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  stepNumberText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  stepTextContainer: {
    flex: 1,
  },

  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
  },

  stepDescription: {
    fontSize: 12,
    marginTop: 3,
    lineHeight: 17,
  },

  bottomSpacing: {
    height: 18,
  },

  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },

  shareButton: {
    minHeight: 54,
    borderRadius: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  shareButtonText: {
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: 12,
    flex: 1,
    textAlign: 'center',
  },
});
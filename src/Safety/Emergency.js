import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function EmergencySOSScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [loading, setLoading] = useState(false);

  const colors = {
    background: theme?.background || '#FFFFFF',
    card: theme?.card || '#FFFFFF',
    primary: theme?.primary || '#F97316',
    text: theme?.text || '#111827',
    secondary: theme?.secondaryText || '#6B7280',
    border: theme?.border || '#E5E7EB',
    danger: theme?.danger || '#DC2626',
    buttonText: theme?.buttonText || '#FFFFFF',
  };

  const callEmergencyServices = async () => {
    const phoneNumber = '112';

    try {
      const url = `tel:${phoneNumber}`;
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        Alert.alert(
          'Unable to Make Call',
          'Your device cannot open the phone dialer. Please call your local emergency number directly.',
        );
        return;
      }

      await Linking.openURL(url);
    } catch (error) {
      Alert.alert(
        'Call Failed',
        'Unable to open the phone dialer. Please contact local emergency services directly.',
      );
    }
  };

  const handleSOS = () => {
    Alert.alert(
      'Emergency SOS',
      'Do you need emergency assistance? If you continue, you can call emergency services. The in-app SOS alert is not connected to a backend yet.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Call 112',
          onPress: callEmergencyServices,
        },
      ],
      { cancelable: true },
    );
  };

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
          onPress={() => navigation.goBack()}
          style={[
            styles.backButton,
            { borderColor: colors.border },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Icon
            name="arrow-back"
            size={22}
            color={colors.text}
          />
        </TouchableOpacity>

        <Text
          style={[styles.headerTitle, { color: colors.text }]}
        >
          Emergency SOS
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Emergency Banner */}
        <View
          style={[
            styles.heroCard,
            { backgroundColor: `${colors.danger}12` },
          ]}
        >
          <View
            style={[
              styles.heroIcon,
              { backgroundColor: `${colors.danger}18` },
            ]}
          >
            <Icon
              name="shield-checkmark"
              size={38}
              color={colors.danger}
            />
          </View>

          <Text style={[styles.heroTitle, { color: colors.text }]}>
            Your Safety Comes First
          </Text>

          <Text
            style={[
              styles.heroDescription,
              { color: colors.secondary },
            ]}
          >
            If you feel unsafe during a ride, use the options
            below to seek help.
          </Text>
        </View>

        {/* SOS Action */}
        <View
          style={[
            styles.sosCard,
            {
              backgroundColor: colors.card,
              borderColor: `${colors.danger}55`,
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Need Immediate Help?
          </Text>

          <Text
            style={[
              styles.cardDescription,
              { color: colors.secondary },
            ]}
          >
            Contact emergency services if you are in immediate
            danger.
          </Text>

          <TouchableOpacity
            style={[
              styles.sosButton,
              { backgroundColor: colors.danger },
            ]}
            onPress={handleSOS}
            disabled={loading}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Emergency SOS, call emergency services"
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Icon
                  name="alert-circle"
                  size={26}
                  color="#FFFFFF"
                />
                <Text style={styles.sosButtonText}>
                  EMERGENCY SOS
                </Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.callNote}>
            <Icon
              name="call-outline"
              size={18}
              color={colors.danger}
            />
            <Text
              style={[
                styles.callNoteText,
                { color: colors.secondary },
              ]}
            >
              This option opens your phone dialer for emergency
              assistance.
            </Text>
          </View>
        </View>

        {/* Safety Guidance */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Safety Guidelines
        </Text>

        {[
          {
            icon: 'location-outline',
            title: 'Move to a Safe Place',
            description:
              'If possible, move to a public and well-lit area.',
          },
          {
            icon: 'people-outline',
            title: 'Contact Someone You Trust',
            description:
              'Let a trusted person know about your situation.',
          },
          {
            icon: 'car-outline',
            title: 'Check Your Ride Details',
            description:
              'Keep your ride and driver details available when requesting help.',
          },
        ].map((item) => (
          <View
            key={item.title}
            style={[
              styles.guidelineCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.guidelineIcon,
                { backgroundColor: `${colors.primary}15` },
              ]}
            >
              <Icon
                name={item.icon}
                size={23}
                color={colors.primary}
              />
            </View>

            <View style={styles.guidelineContent}>
              <Text
                style={[
                  styles.guidelineTitle,
                  { color: colors.text },
                ]}
              >
                {item.title}
              </Text>

              <Text
                style={[
                  styles.guidelineDescription,
                  { color: colors.secondary },
                ]}
              >
                {item.description}
              </Text>
            </View>
          </View>
        ))}

        {/* Important Notice */}
        <View
          style={[
            styles.notice,
            { backgroundColor: `${colors.primary}10` },
          ]}
        >
          <Icon
            name="information-circle-outline"
            size={22}
            color={colors.primary}
          />

          <Text
            style={[styles.noticeText, { color: colors.text }]}
          >
            The in-app SOS alert and automatic location sharing
            require backend integration. If you are in immediate
            danger, contact local emergency services directly.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.supportButton}
          onPress={() => navigation.navigate('Settings')}
          accessibilityRole="button"
        >
          <Text
            style={[
              styles.supportButtonText,
              { color: colors.primary },
            ]}
          >
            Back to Settings
          </Text>
        </TouchableOpacity>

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
    minHeight: 66,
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
    fontSize: 20,
    fontWeight: '800',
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
    padding: 22,
    borderRadius: 22,
    alignItems: 'center',
    marginBottom: 22,
  },

  heroIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },

  heroDescription: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 9,
  },

  sosCard: {
    padding: 20,
    borderWidth: 1,
    borderRadius: 20,
    marginBottom: 26,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: '800',
  },

  cardDescription: {
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 20,
  },

  sosButton: {
    minHeight: 60,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  sosButtonText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },

  callNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 15,
  },

  callNoteText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    marginLeft: 8,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 14,
  },

  guidelineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 17,
    padding: 15,
    marginBottom: 12,
  },

  guidelineIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  guidelineContent: {
    flex: 1,
  },

  guidelineTitle: {
    fontSize: 14,
    fontWeight: '700',
  },

  guidelineDescription: {
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
  },

  noticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    marginLeft: 9,
  },

  supportButton: {
    alignItems: 'center',
    paddingVertical: 18,
  },

  supportButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },

  bottomSpacing: {
    height: 10,
  },
});

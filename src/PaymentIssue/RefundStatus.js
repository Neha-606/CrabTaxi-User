import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ThemeContext } from "../Theme/ThemeContext";

export default function RefundStatus({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const secondaryText = theme.secondaryText || theme.text;
  const cardBackground = theme.card || theme.background;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        backgroundColor={theme.background}
        barStyle={theme.isDark ? "light-content" : "dark-content"}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          style={[
            styles.backButton,
            { backgroundColor: theme.primary + "15" },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Icon
            name="chevron-back"
            size={27}
            color={theme.primary}
          />
        </TouchableOpacity>

        <Text
          style={[styles.headerTitle, { color: theme.text }]}
        >
          Help & Support
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View
            style={[
              styles.heroIcon,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Icon
              name="wallet-outline"
              size={52}
              color={theme.primary}
            />

            <View
              style={[
                styles.checkBadge,
                { backgroundColor: theme.primary },
              ]}
            >
              <Icon
                name="time-outline"
                size={18}
                color={theme.buttonText || "#FFFFFF"}
              />
            </View>
          </View>

          <Text
            style={[styles.title, { color: theme.text }]}
          >
            Refund Status
          </Text>

          <Text
            style={[styles.subtitle, { color: secondaryText }]}
          >
            Track the current status of your refund and
            review the expected processing time.
          </Text>
        </View>

        {/* Current Status Card */}
        <View
          style={[
            styles.statusCard,
            {
              backgroundColor: cardBackground,
              borderColor: theme.primary + "30",
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <View
              style={[
                styles.smallIcon,
                { backgroundColor: theme.primary + "15" },
              ]}
            >
              <Icon
                name="receipt-outline"
                size={23}
                color={theme.primary}
              />
            </View>

            <View style={styles.cardHeading}>
              <Text
                style={[styles.cardTitle, { color: theme.text }]}
              >
                Refund Request
              </Text>

              <Text
                style={[
                  styles.cardSubtitle,
                  { color: secondaryText },
                ]}
              >
                Current refund progress
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: theme.primary + "25" },
            ]}
          />

          <View style={styles.statusRow}>
            <Text
              style={[styles.label, { color: secondaryText }]}
            >
              Status
            </Text>

            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />

              <Text style={styles.statusText}>
                In Process
              </Text>
            </View>
          </View>

          {/* Visual Progress Indicator */}
          <View style={styles.progressSection}>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: theme.primary },
                ]}
              />
            </View>

            <Text
              style={[
                styles.progressCaption,
                { color: secondaryText },
              ]}
            >
              Your refund is being processed.
            </Text>
          </View>
        </View>

        {/* Expected Time Card */}
        <View
          style={[
            styles.timeCard,
            {
              backgroundColor: cardBackground,
              borderColor: theme.primary + "30",
            },
          ]}
        >
          <View
            style={[
              styles.timeIcon,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Icon
              name="calendar-outline"
              size={27}
              color={theme.primary}
            />
          </View>

          <View style={styles.timeContent}>
            <Text
              style={[styles.timeLabel, { color: secondaryText }]}
            >
              Expected Processing Time
            </Text>

            <Text
              style={[styles.timeValue, { color: theme.text }]}
            >
              3–5 days
            </Text>

            <Text
              style={[
                styles.timeDescription,
                { color: secondaryText },
              ]}
            >
              Processing time may vary depending on your
              payment provider.
            </Text>
          </View>
        </View>

        {/* Helpful Information */}
        <View
          style={[
            styles.infoCard,
            { backgroundColor: theme.primary + "10" },
          ]}
        >
          <Icon
            name="information-circle-outline"
            size={23}
            color={theme.primary}
          />

          <View style={styles.infoContent}>
            <Text
              style={[styles.infoTitle, { color: theme.text }]}
            >
              Good to know
            </Text>

            <Text
              style={[
                styles.infoDescription,
                { color: secondaryText },
              ]}
            >
              Refunds are generally returned to the original
              payment method. Check your bank or payment app
              for the latest transaction updates.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Icon
            name="shield-checkmark-outline"
            size={18}
            color={theme.primary}
          />

          <Text
            style={[styles.footerText, { color: secondaryText }]}
          >
            Thank you for your patience.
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 8,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  headerSpacer: {
    width: 44,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
    flexGrow: 1,
  },

  heroSection: {
    alignItems: "center",
    marginBottom: 28,
  },

  heroIcon: {
    width: 105,
    height: 105,
    borderRadius: 53,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  checkBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 33,
    height: 33,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -0.4,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    paddingHorizontal: 6,
    opacity: 0.8,
  },

  statusCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  smallIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  cardHeading: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  cardSubtitle: {
    fontSize: 12,
    marginTop: 5,
    opacity: 0.75,
  },

  divider: {
    height: 1,
    marginVertical: 18,
  },

  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E59A2718",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 9,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#D99A28",
    marginRight: 7,
  },

  statusText: {
    color: "#B7791F",
    fontSize: 12,
    fontWeight: "700",
  },

  progressSection: {
    marginTop: 22,
  },

  progressTrack: {
    height: 6,
    backgroundColor: "#D9E4DE",
    borderRadius: 4,
    overflow: "hidden",
  },

  progressFill: {
    width: "60%",
    height: "100%",
    borderRadius: 4,
  },

  progressCaption: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
    opacity: 0.75,
  },

  timeCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },

  timeIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  timeContent: {
    flex: 1,
  },

  timeLabel: {
    fontSize: 12,
    marginBottom: 7,
    opacity: 0.8,
  },

  timeValue: {
    fontSize: 25,
    fontWeight: "800",
    marginBottom: 7,
  },

  timeDescription: {
    fontSize: 12,
    lineHeight: 19,
    opacity: 0.75,
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    borderRadius: 14,
  },

  infoContent: {
    flex: 1,
    marginLeft: 10,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },

  infoDescription: {
    fontSize: 12,
    lineHeight: 20,
    opacity: 0.85,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
    gap: 8,
  },

  footerText: {
    fontSize: 12,
    opacity: 0.7,
  },
});


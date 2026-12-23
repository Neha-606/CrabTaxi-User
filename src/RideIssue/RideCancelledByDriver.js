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

export default function DriverCancelledRide({ navigation }) {
  const { theme } = useContext(ThemeContext);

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

        <Text style={[styles.headerLabel, { color: theme.text }]}>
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
              name="car-sport-outline"
              size={57}
              color={theme.primary}
            />

            <View
              style={[
                styles.cancelBadge,
                { backgroundColor: theme.primary },
              ]}
            >
              <Icon
                name="close"
                size={19}
                color={theme.buttonText || "#FFFFFF"}
              />
            </View>
          </View>

          <Text
            style={[styles.title, { color: theme.text }]}
          >
            Driver Cancelled Ride
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.secondaryText || theme.text },
            ]}
          >
            Your driver cancelled the ride. Here are the
            details of the cancellation.
          </Text>
        </View>

        {/* Cancellation Details */}
        <View
          style={[
            styles.detailsCard,
            {
              backgroundColor: theme.card || theme.background,
              borderColor: theme.primary + "30",
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <View
              style={[
                styles.reasonIcon,
                { backgroundColor: theme.primary + "15" },
              ]}
            >
              <Icon
                name="document-text-outline"
                size={25}
                color={theme.primary}
              />
            </View>

            <View style={styles.cardHeadingContainer}>
              <Text
                style={[styles.cardTitle, { color: theme.text }]}
              >
                Cancellation Details
              </Text>

              <Text
                style={[
                  styles.cardSubtitle,
                  {
                    color: theme.secondaryText || theme.text,
                  },
                ]}
              >
                Reason provided by the driver
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: theme.primary + "25" },
            ]}
          />

          <View style={styles.reasonRow}>
            <Icon
              name="information-circle-outline"
              size={23}
              color={theme.primary}
            />

            <View style={styles.reasonContent}>
              <Text
                style={[
                  styles.reasonLabel,
                  {
                    color: theme.secondaryText || theme.text,
                  },
                ]}
              >
                Driver's reason
              </Text>

              <Text
                style={[
                  styles.reasonText,
                  { color: theme.text },
                ]}
              >
                Ride too far
              </Text>
            </View>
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
            name="bulb-outline"
            size={25}
            color={theme.primary}
          />

          <View style={styles.infoContent}>
            <Text
              style={[styles.infoTitle, { color: theme.text }]}
            >
              What can you do?
            </Text>

            <Text
              style={[
                styles.infoDescription,
                {
                  color: theme.secondaryText || theme.text,
                },
              ]}
            >
              You can return to the ride booking screen and
              request another ride if needed.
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
            style={[
              styles.footerText,
              { color: theme.secondaryText || theme.text },
            ]}
          >
            Your ride experience matters to us.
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

  headerLabel: {
    fontSize: 16,
    fontWeight: "600",
  },

  headerSpacer: {
    width: 44,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 30,
    flexGrow: 1,
  },

  heroSection: {
    alignItems: "center",
    marginBottom: 32,
  },

  heroIcon: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },

  cancelBadge: {
    position: "absolute",
    right: 2,
    bottom: 2,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 34,
    letterSpacing: -0.4,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    paddingHorizontal: 8,
    opacity: 0.75,
  },

  detailsCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  reasonIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  cardHeadingContainer: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 5,
  },

  cardSubtitle: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.7,
  },

  divider: {
    height: 1,
    marginVertical: 20,
  },

  reasonRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  reasonContent: {
    flex: 1,
    marginLeft: 12,
  },

  reasonLabel: {
    fontSize: 13,
    marginBottom: 7,
    opacity: 0.7,
  },

  reasonText: {
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 24,
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 17,
    borderRadius: 16,
    marginTop: 22,
  },

  infoContent: {
    flex: 1,
    marginLeft: 12,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 7,
  },

  infoDescription: {
    fontSize: 13,
    lineHeight: 21,
    opacity: 0.8,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 28,
    gap: 8,
  },

  footerText: {
    fontSize: 12,
    opacity: 0.7,
  },
});


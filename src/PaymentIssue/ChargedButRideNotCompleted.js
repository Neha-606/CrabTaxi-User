import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ThemeContext } from "../Theme/ThemeContext";

export default function ChargedButRideNotCompleted({ navigation }) {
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

        <Text style={[styles.headerText, { color: theme.text }]}>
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
              size={52}
              color={theme.primary}
            />

            <View
              style={[
                styles.alertBadge,
                { backgroundColor: "#E59A27" },
              ]}
            >
              <Icon
                name="alert-outline"
                size={20}
                color="#FFFFFF"
              />
            </View>
          </View>

          <Text
            style={[styles.title, { color: theme.text }]}
          >
            Charged but Ride Not Completed
          </Text>

          <Text
            style={[styles.subtitle, { color: secondaryText }]}
          >
            Were you charged for a ride that wasn't completed?
            Review the details below and submit a refund request.
          </Text>
        </View>

        {/* Trip Summary */}
        <View
          style={[
            styles.card,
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
                style={[styles.sectionTitle, { color: theme.text }]}
              >
                Trip Summary
              </Text>

              <Text
                style={[styles.cardSubtitle, { color: secondaryText }]}
              >
                Ride and payment information
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: theme.primary + "25" },
            ]}
          />

          <View style={styles.tripRow}>
            <Icon
              name="car-outline"
              size={20}
              color={theme.primary}
            />
            <Text
              style={[styles.rowLabel, { color: secondaryText }]}
            >
              Ride status
            </Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: "#E59A2718" },
              ]}
            >
              <Text style={styles.statusText}>
                Not completed
              </Text>
            </View>
          </View>

          <View style={styles.tripRow}>
            <Icon
              name="card-outline"
              size={20}
              color={theme.primary}
            />
            <Text
              style={[styles.rowLabel, { color: secondaryText }]}
            >
              Payment status
            </Text>
            <Text
              style={[styles.rowValue, { color: theme.text }]}
            >
              Charged
            </Text>
          </View>
        </View>

        {/* Amount Charged */}
        <View
          style={[
            styles.amountCard,
            {
              backgroundColor: cardBackground,
              borderColor: theme.primary + "30",
            },
          ]}
        >
          <View style={styles.amountHeader}>
            <View
              style={[
                styles.smallIcon,
                { backgroundColor: theme.primary + "15" },
              ]}
            >
              <Icon
                name="wallet-outline"
                size={23}
                color={theme.primary}
              />
            </View>

            <Text
              style={[styles.sectionTitle, { color: theme.text }]}
            >
              Amount Charged
            </Text>
          </View>

          <Text
            style={[styles.amount, { color: theme.primary }]}
          >
            $ __
          </Text>

          <Text
            style={[styles.amountNote, { color: secondaryText }]}
          >
            Enter or verify the actual charged amount before
            submitting your request.
          </Text>
        </View>

        {/* Refund Information */}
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

          <Text
            style={[
              styles.infoText,
              { color: theme.text },
            ]}
          >
            Please check your payment details before requesting
            a refund. Refund eligibility and processing time
            depend on the payment provider and ride records.
          </Text>
        </View>

        {/* Refund Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            // Connect your refund request handler here.
          }}
          style={[
            styles.button,
            { backgroundColor: theme.primary },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Request refund"
        >
          <Icon
            name="arrow-undo-outline"
            size={21}
            color={theme.buttonText || "#FFFFFF"}
          />

          <Text
            style={[
              styles.buttonText,
              { color: theme.buttonText || "#FFFFFF" },
            ]}
          >
            Request Refund
          </Text>
        </TouchableOpacity>

        <Text
          style={[styles.footerText, { color: secondaryText }]}
        >
          We're here to help resolve your payment concerns.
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

  headerText: {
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
    marginBottom: 25,
  },

  heroIcon: {
    width: 105,
    height: 105,
    borderRadius: 53,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  alertBadge: {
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
    fontSize: 25,
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 33,
    letterSpacing: -0.4,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    paddingHorizontal: 5,
    opacity: 0.8,
  },

  card: {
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

  sectionTitle: {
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

  tripRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
  },

  rowLabel: {
    flex: 1,
    fontSize: 13,
    marginLeft: 10,
  },

  rowValue: {
    fontSize: 13,
    fontWeight: "700",
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
  },

  statusText: {
    color: "#B7791F",
    fontSize: 11,
    fontWeight: "700",
  },

  amountCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },

  amountHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  amount: {
    fontSize: 31,
    fontWeight: "800",
    marginTop: 17,
    marginBottom: 8,
  },

  amountNote: {
    fontSize: 12,
    lineHeight: 19,
    opacity: 0.75,
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    borderRadius: 14,
    marginBottom: 24,
  },

  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    marginLeft: 10,
    opacity: 0.85,
  },

  button: {
    minHeight: 54,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    gap: 10,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: "700",
  },

  footerText: {
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 18,
    opacity: 0.7,
  },
});

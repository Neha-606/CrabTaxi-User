import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ThemeContext } from "../Theme/ThemeContext";

export default function CantCancelRide({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const secondaryText = theme.secondaryText || theme.text;

  const handleNetworkCheck = () => {
    Alert.alert(
      "Check Network Connection",
      "Please check your internet connection and try again."
    );
  };

  const handleRefresh = () => {
    Alert.alert(
      "Refresh Ride Screen",
      "Please return to the ride screen and refresh the ride details."
    );
  };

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
              name="car-sport-outline"
              size={55}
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
            Can't Cancel Ride?
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: secondaryText },
            ]}
          >
            Having trouble cancelling your ride? Try these
            steps before proceeding with cancellation.
          </Text>
        </View>

        {/* Troubleshooting Options */}
        <Text
          style={[styles.sectionHeading, { color: theme.text }]}
        >
          Troubleshooting
        </Text>

        {/* Network Connection */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleNetworkCheck}
          style={[
            styles.actionCard,
            {
              backgroundColor: theme.card || theme.background,
              borderColor: theme.primary + "30",
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Check network connection"
        >
          <View
            style={[
              styles.actionIcon,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Icon
              name="wifi-outline"
              size={25}
              color={theme.primary}
            />
          </View>

          <View style={styles.actionContent}>
            <Text
              style={[styles.actionTitle, { color: theme.text }]}
            >
              Check Network Connection
            </Text>

            <Text
              style={[
                styles.actionDescription,
                { color: secondaryText },
              ]}
            >
              Make sure your internet connection is stable.
            </Text>
          </View>

          <Icon
            name="chevron-forward"
            size={22}
            color={theme.primary}
          />
        </TouchableOpacity>

        {/* Refresh Ride Screen */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleRefresh}
          style={[
            styles.actionCard,
            {
              backgroundColor: theme.card || theme.background,
              borderColor: theme.primary + "30",
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Refresh ride screen"
        >
          <View
            style={[
              styles.actionIcon,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Icon
              name="refresh-outline"
              size={25}
              color={theme.primary}
            />
          </View>

          <View style={styles.actionContent}>
            <Text
              style={[styles.actionTitle, { color: theme.text }]}
            >
              Refresh Ride Screen
            </Text>

            <Text
              style={[
                styles.actionDescription,
                { color: secondaryText },
              ]}
            >
              Reopen your ride details and check the latest status.
            </Text>
          </View>

          <Icon
            name="chevron-forward"
            size={22}
            color={theme.primary}
          />
        </TouchableOpacity>

        {/* Important Information */}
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
            Check your current ride status before trying to
            cancel again. Avoid repeated cancellation requests
            while a previous request is processing.
          </Text>
        </View>

        {/* Cancel Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate("RideCancelConfirm")
            }
            style={[
              styles.cancelButton,
              { backgroundColor: theme.primary },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Continue to ride cancellation confirmation"
          >
            <Icon
              name="close-circle-outline"
              size={22}
              color={theme.buttonText || "#FFFFFF"}
            />

            <Text
              style={[
                styles.cancelButtonText,
                { color: theme.buttonText || "#FFFFFF" },
              ]}
            >
              Continue to Cancellation
            </Text>
          </TouchableOpacity>

          <Text
            style={[
              styles.footerText,
              { color: secondaryText },
            ]}
          >
            Please confirm your ride status before continuing.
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
    marginBottom: 30,
  },

  heroIcon: {
    width: 108,
    height: 108,
    borderRadius: 54,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  alertBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 34,
    height: 34,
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
    lineHeight: 35,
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

  sectionHeading: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 14,
  },

  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 17,
    padding: 15,
    minHeight: 100,
    marginBottom: 14,
  },

  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  actionContent: {
    flex: 1,
    paddingRight: 7,
  },

  actionTitle: {
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 21,
    marginBottom: 5,
  },

  actionDescription: {
    fontSize: 12,
    lineHeight: 19,
    opacity: 0.8,
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    borderRadius: 14,
    marginTop: 8,
  },

  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 20,
    marginLeft: 10,
    opacity: 0.85,
  },

  bottomSection: {
    marginTop: 28,
  },

  cancelButton: {
    minHeight: 54,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 15,
    gap: 9,
  },

  cancelButtonText: {
    fontSize: 15,
    fontWeight: "700",
  },

  footerText: {
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 14,
    opacity: 0.7,
  },
});


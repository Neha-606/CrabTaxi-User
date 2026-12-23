import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { ThemeContext } from "../Theme/ThemeContext";

export default function RideCancelConfirmed({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const secondaryText = theme.secondaryText || theme.text;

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

      <View style={styles.content}>
        {/* Success Illustration */}
        <View style={styles.illustrationContainer}>
          <View
            style={[
              styles.outerCircle,
              { backgroundColor: theme.primary + "10" },
            ]}
          >
            <View
              style={[
                styles.innerCircle,
                { backgroundColor: theme.primary + "20" },
              ]}
            >
              <View
                style={[
                  styles.iconWrapper,
                  { backgroundColor: theme.primary },
                ]}
              >
                <Ionicons
                  name="checkmark"
                  size={58}
                  color="#FFFFFF"
                />
              </View>
            </View>
          </View>

          <View
            style={[
              styles.decorIcon,
              styles.decorIconTop,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Ionicons
              name="car-sport-outline"
              size={23}
              color={theme.primary}
            />
          </View>

          <View
            style={[
              styles.decorIcon,
              styles.decorIconBottom,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={22}
              color={theme.primary}
            />
          </View>
        </View>

        {/* Confirmation Message */}
        <Text
          style={[styles.title, { color: theme.text }]}
        >
          Ride Cancelled!
        </Text>

        <Text
          style={[
            styles.subtitle,
            { color: secondaryText },
          ]}
        >
          Your ride has been cancelled successfully.
        </Text>

        {/* Confirmation Card */}
        <View
          style={[
            styles.confirmationCard,
            {
              backgroundColor: theme.card || theme.background,
              borderColor: theme.primary + "30",
            },
          ]}
        >
          <View
            style={[
              styles.confirmationIcon,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Ionicons
              name="information-circle-outline"
              size={25}
              color={theme.primary}
            />
          </View>

          <View style={styles.confirmationContent}>
            <Text
              style={[
                styles.confirmationTitle,
                { color: theme.text },
              ]}
            >
              Cancellation confirmed
            </Text>

            <Text
              style={[
                styles.confirmationDescription,
                { color: secondaryText },
              ]}
            >
              You can return to the previous screen to
              continue using CamCabs.
            </Text>
          </View>
        </View>

        {/* Return Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          style={[
            styles.button,
            { backgroundColor: theme.primary },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Return to previous screen"
        >
          <Ionicons
            name="arrow-back-outline"
            size={21}
            color={theme.buttonText || "#FFFFFF"}
          />

          <Text
            style={[
              styles.buttonText,
              { color: theme.buttonText || "#FFFFFF" },
            ]}
          >
            Back to Previous Screen
          </Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={17}
            color={theme.primary}
          />

          <Text
            style={[
              styles.footerText,
              { color: secondaryText },
            ]}
          >
            Thank you for choosing CamCabs
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  content: {
    alignItems: "center",
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
    paddingVertical: 30,
  },

  illustrationContainer: {
    width: 210,
    height: 210,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },

  outerCircle: {
    width: 190,
    height: 190,
    borderRadius: 95,
    alignItems: "center",
    justifyContent: "center",
  },

  innerCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignItems: "center",
    justifyContent: "center",
  },

  iconWrapper: {
    width: 105,
    height: 105,
    borderRadius: 53,
    alignItems: "center",
    justifyContent: "center",
  },

  decorIcon: {
    position: "absolute",
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },

  decorIconTop: {
    top: 10,
    right: 5,
  },

  decorIconBottom: {
    bottom: 12,
    left: 5,
  },

  title: {
    fontSize: 29,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -0.5,
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    paddingHorizontal: 5,
    opacity: 0.8,
    marginBottom: 30,
  },

  confirmationCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 17,
    borderWidth: 1,
    borderRadius: 18,
    marginBottom: 28,
  },

  confirmationIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  confirmationContent: {
    flex: 1,
    paddingTop: 2,
  },

  confirmationTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 7,
  },

  confirmationDescription: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.8,
  },

  button: {
    width: "100%",
    minHeight: 55,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    gap: 10,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: "700",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 28,
  },

  footerText: {
    fontSize: 12,
    opacity: 0.75,
  },
});


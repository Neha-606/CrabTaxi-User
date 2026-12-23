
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

export default function RideCancellationIssue({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const issues = [
    {
      id: "driver",
      title: "Ride cancelled by driver",
      description:
        "The driver cancelled your ride? Let us know and get help.",
      icon: "person-remove-outline",
      route: "RideCancelledByDriver",
    },
    {
      id: "cancel",
      title: "Can't Cancel ride",
      description:
        "Facing issues while cancelling your ride? We're here to help.",
      icon: "close-circle-outline",
      route: "CantCancelRide",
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
        backgroundColor={theme.background}
        barStyle={theme.isDark ? "light-content" : "dark-content"}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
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
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Intro Section */}
        <View style={styles.introSection}>
          <View
            style={[
              styles.heroIconContainer,
              { backgroundColor: theme.primary + "15" },
            ]}
          >
            <Icon
              name="car-sport-outline"
              size={64}
              color={theme.primary}
            />

            <View
              style={[
                styles.alertBadge,
                { backgroundColor: theme.primary },
              ]}
            >
              <Icon
                name="alert-circle"
                size={23}
                color={theme.buttonText || "#FFFFFF"}
              />
            </View>
          </View>

          <Text
            style={[
              styles.title,
              { color: theme.text },
            ]}
          >
            Ride & Cancellation Issues
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: theme.secondaryText || theme.text },
            ]}
          >
            Select the issue you're facing and we'll
            help you with the next steps.
          </Text>
        </View>

        {/* Issue Cards */}
        <View style={styles.optionsContainer}>
          {issues.map((issue) => (
            <TouchableOpacity
              key={issue.id}
              activeOpacity={0.75}
              onPress={() => navigation.navigate(issue.route)}
              style={[
                styles.optionCard,
                {
                  backgroundColor: theme.card || theme.background,
                  borderColor: theme.primary + "30",
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={issue.title}
              accessibilityHint={issue.description}
            >
              <View
                style={[
                  styles.optionIconContainer,
                  { backgroundColor: theme.primary + "15" },
                ]}
              >
                <Icon
                  name={issue.icon}
                  size={29}
                  color={theme.primary}
                />
              </View>

              <View style={styles.optionContent}>
                <Text
                  style={[
                    styles.optionTitle,
                    { color: theme.text },
                  ]}
                >
                  {issue.title}
                </Text>

                <Text
                  style={[
                    styles.optionDescription,
                    {
                      color:
                        theme.secondaryText || theme.text,
                    },
                  ]}
                >
                  {issue.description}
                </Text>
              </View>

              <Icon
                name="chevron-forward"
                size={24}
                color={theme.primary}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Support Footer */}
        <View
          style={[
            styles.supportCard,
            { backgroundColor: theme.primary + "10" },
          ]}
        >
          <View
            style={[
              styles.supportIcon,
              { backgroundColor: theme.primary + "20" },
            ]}
          >
            <Icon
              name="headset-outline"
              size={23}
              color={theme.primary}
            />
          </View>

          <View style={styles.supportContent}>
            <Text
              style={[
                styles.supportTitle,
                { color: theme.text },
              ]}
            >
              Need more help?
            </Text>

            <Text
              style={[
                styles.supportDescription,
                {
                  color:
                    theme.secondaryText || theme.text,
                },
              ]}
            >
              Choose an issue above to find the help you need.
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.footerText,
            {
              color: theme.secondaryText || theme.text,
            },
          ]}
        >
          We're here to make your ride experience better.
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

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
    flexGrow: 1,
  },

  introSection: {
    alignItems: "center",
    marginBottom: 30,
  },

  heroIconContainer: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },

  alertBadge: {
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
    fontSize: 27,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -0.5,
    lineHeight: 35,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    paddingHorizontal: 8,
    opacity: 0.75,
  },

  optionsContainer: {
    gap: 15,
  },

  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 19,
    paddingHorizontal: 15,
    minHeight: 112,
  },

  optionIconContainer: {
    width: 54,
    height: 54,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  optionContent: {
    flex: 1,
    paddingRight: 8,
  },

  optionTitle: {
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22,
    marginBottom: 6,
  },

  optionDescription: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.75,
  },

  supportCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginTop: 28,
  },

  supportIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  supportContent: {
    flex: 1,
  },

  supportTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },

  supportDescription: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.75,
  },

  footerText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 24,
    opacity: 0.65,
  },
});

import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function RideCancelConfirmed({ navigation }) {
  const { theme } = useContext(ThemeContext);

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

        {/* Success Icon */}
        <View
          style={[
            styles.iconOuter,
            {
              backgroundColor: theme.primary + '15',
            },
          ]}
        >
          <View
            style={[
              styles.iconWrapper,
              {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <Ionicons
              name="checkmark"
              size={58}
              color="#fff"
            />
          </View>
        </View>

        {/* Title */}
        <Text
          style={[
            styles.title,
            { color: theme.text },
          ]}
        >
          Map View
        </Text>

        <Text
          style={[
            styles.subtitle,
            { color: theme.primary },
          ]}
        >
          Updated Successfully
        </Text>

        {/* Description */}
        <Text
          style={[
            styles.description,
            { color: theme.secondaryText },
          ]}
        >
          Your preferred map provider has been updated successfully.
          The selected map will be used for your future rides.
        </Text>

        {/* Confirmation Card */}
        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || theme.primary,
            },
          ]}
        >
          <View
            style={[
              styles.infoIcon,
              {
                backgroundColor: theme.primary + '15',
              },
            ]}
          >
            <Ionicons
              name="map-outline"
              size={24}
              color={theme.primary}
            />
          </View>

          <View style={styles.infoContent}>
            <Text
              style={[
                styles.infoTitle,
                { color: theme.text },
              ]}
            >
              Map preference saved
            </Text>

            <Text
              style={[
                styles.infoText,
                { color: theme.secondaryText },
              ]}
            >
              Your map selection has been saved to your
              account preferences.
            </Text>
          </View>

          <Ionicons
            name="checkmark-circle"
            size={22}
            color={theme.primary}
          />
        </View>

        {/* Bottom Status */}
        <View style={styles.bottomMessage}>
          <Ionicons
            name="checkmark-circle-outline"
            size={18}
            color={theme.primary}
          />

          <Text
            style={[
              styles.bottomText,
              { color: theme.secondaryText },
            ]}
          >
            Map settings updated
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  /* Success Icon */
  iconOuter: {
    width: 142,
    height: 142,
    borderRadius: 71,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },

  iconWrapper: {
    width: 105,
    height: 105,
    borderRadius: 53,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Text */
  title: {
    fontSize: 27,
    fontWeight: '700',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    marginTop: 3,
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    maxWidth: 330,
    marginTop: 14,
  },

  /* Information Card */
  infoCard: {
    width: '100%',
    minHeight: 82,
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginTop: 30,
  },

  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoContent: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },

  infoText: {
    fontSize: 12,
    lineHeight: 17,
  },

  /* Bottom */
  bottomMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
  },

  bottomText: {
    fontSize: 12,
    marginLeft: 6,
  },
});

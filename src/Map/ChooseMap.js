import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function ChooseMap({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [selectedMap, setSelectedMap] = useState(null);

  const mapOptions = [
    {
      id: 'google',
      title: 'Google Maps',
      subtitle: 'Use Google Maps for navigation',
      icon: 'logo-google',
    },
    {
      id: 'apple',
      title: 'Apple Maps',
      subtitle: 'Use Apple Maps for navigation',
      icon: 'map-outline',
    },
    {
      id: 'default',
      title: 'Default Map',
      subtitle: 'Use the default map provider',
      icon: 'navigate-outline',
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
                backgroundColor: theme.card,
                borderColor: theme.border || theme.primary,
              },
            ]}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={theme.primary}
            />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text
              style={[
                styles.title,
                { color: theme.text },
              ]}
            >
              Choose a Map
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: theme.secondaryText },
              ]}
            >
              Select your preferred map provider
            </Text>
          </View>
        </View>

        {/* Map Illustration */}
        <View
          style={[
            styles.mapIconContainer,
            {
              backgroundColor: theme.primary + '15',
            },
          ]}
        >
          <Ionicons
            name="map-outline"
            size={40}
            color={theme.primary}
          />
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Map Provider
          </Text>

          <Text
            style={[
              styles.sectionSubtitle,
              { color: theme.secondaryText },
            ]}
          >
            Choose the map you want to use while booking and
            navigating rides.
          </Text>
        </View>

        {/* Map Options */}
        <View style={styles.optionsContainer}>
          {mapOptions.map((item) => {
            const isSelected = selectedMap === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: theme.card,
                    borderColor: isSelected
                      ? theme.primary
                      : theme.border || theme.primary + '40',
                  },
                  isSelected && {
                    borderWidth: 2,
                  },
                ]}
                activeOpacity={0.75}
                onPress={() => setSelectedMap(item.id)}
              >
                {/* Icon */}
                <View
                  style={[
                    styles.optionIcon,
                    {
                      backgroundColor: isSelected
                        ? theme.primary + '18'
                        : theme.background,
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={24}
                    color={
                      isSelected
                        ? theme.primary
                        : theme.secondaryText
                    }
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

                {/* Radio */}
                <View
                  style={[
                    styles.radioOuter,
                    {
                      borderColor: isSelected
                        ? theme.primary
                        : theme.secondaryText,
                    },
                  ]}
                >
                  {isSelected && (
                    <View
                      style={[
                        styles.radioInner,
                        {
                          backgroundColor: theme.primary,
                        },
                      ]}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Apply Button */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[
              styles.applyButton,
              {
                backgroundColor: theme.primary,
                opacity: selectedMap ? 1 : 0.55,
              },
            ]}
            activeOpacity={0.8}
            disabled={!selectedMap}
            onPress={() => {
              navigation.navigate('MapViewUpdate', {
                selectedMap: selectedMap,
              });
            }}
          >
            <Text
              style={[
                styles.applyText,
                {
                  color: theme.buttonText || '#ffffff',
                },
              ]}
            >
              Apply Map
            </Text>

            <Ionicons
              name="checkmark-circle-outline"
              size={21}
              color={theme.buttonText || '#ffffff'}
            />
          </TouchableOpacity>

          <Text
            style={[
              styles.bottomHint,
              { color: theme.secondaryText },
            ]}
          >
            Your selection will be used for future rides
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
    marginBottom: 28,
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

  title: {
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  subtitle: {
    fontSize: 13,
    marginTop: 4,
  },

  /* Main Icon */
  mapIconContainer: {
    width: 78,
    height: 78,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },

  /* Section */
  sectionHeader: {
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },

  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 19,
  },

  /* Options */
  optionsContainer: {
    gap: 12,
  },

  optionCard: {
    minHeight: 78,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionContent: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },

  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },

  optionSubtitle: {
    fontSize: 12,
    lineHeight: 17,
  },

  /* Radio */
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },

  /* Bottom */
  bottomContainer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },

  applyButton: {
    minHeight: 56,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  applyText: {
    fontSize: 16,
    fontWeight: '700',
  },

  bottomHint: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 10,
  },
});

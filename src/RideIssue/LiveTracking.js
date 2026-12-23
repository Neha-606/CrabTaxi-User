import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function LiveRideTracking() {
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
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headingContainer}>
            <Text
              style={[
                styles.title,
                { color: theme.primary },
              ]}
            >
              Live Ride Tracking
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: theme.secondaryText },
              ]}
            >
              Follow your route on the map
            </Text>
          </View>

          <View
            style={[
              styles.mapBadge,
              { backgroundColor: theme.card },
            ]}
          >
            <Ionicons
              name="map-outline"
              size={17}
              color={theme.primary}
            />
            <Text
              style={[
                styles.badgeText,
                { color: theme.text },
              ]}
            >
              Map
            </Text>
          </View>
        </View>

        {/* Google Maps */}
        <View
          style={[
            styles.mapCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <WebView
            source={{
              uri: 'https://www.google.com/maps/dir/?api=1&origin=19.0760,72.8777&destination=19.0896,72.8656&travelmode=driving',
            }}
            style={styles.map}
            javaScriptEnabled
            domStorageEnabled
            startInLoadingState
            renderLoading={() => (
              <View
                style={[
                  styles.loading,
                  { backgroundColor: theme.card },
                ]}
              >
                <Ionicons
                  name="navigate-circle-outline"
                  size={44}
                  color={theme.primary}
                />
                <Text
                  style={[
                    styles.loadingText,
                    { color: theme.secondaryText },
                  ]}
                >
                  Loading map...
                </Text>
              </View>
            )}
          />
        </View>

        {/* Route information */}
        <View
          style={[
            styles.routeCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <View
            style={[
              styles.routeIcon,
              { backgroundColor: theme.background },
            ]}
          >
            <Ionicons
              name="map-outline"
              size={23}
              color={theme.primary}
            />
          </View>

          <View style={styles.routeContent}>
            <Text
              style={[
                styles.routeTitle,
                { color: theme.text },
              ]}
            >
              Route Overview
            </Text>

            <Text
              style={[
                styles.routeDescription,
                { color: theme.secondaryText },
              ]}
            >
              View the selected route and directions
              directly on Google Maps.
            </Text>
          </View>

          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="#22C55E"
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons
            name="information-circle-outline"
            size={17}
            color={theme.secondaryText}
          />
          <Text
            style={[
              styles.footerText,
              { color: theme.secondaryText },
            ]}
          >
            Directions provided by Google Maps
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
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headingContainer: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 6,
    lineHeight: 19,
  },
  mapBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 5,
  },
  mapCard: {
    flex: 1,
    minHeight: 250,
    overflow: 'hidden',
    borderRadius: 20,
    borderWidth: 1,
  },
  map: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  loading: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 14,
    marginTop: 10,
  },
  routeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginTop: 16,
    borderWidth: 1,
    borderRadius: 18,
  },
  routeIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  routeContent: {
    flex: 1,
    marginRight: 8,
  },
  routeTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  routeDescription: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  footerText: {
    fontSize: 11,
    marginLeft: 6,
  },
});

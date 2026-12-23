import React, { useContext } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

export default function Welcome({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const { width, height } = useWindowDimensions();

  const isSmallScreen = height < 700;
  const isTablet = width >= 600;

  const imageHeight = Math.min(
    height * (isSmallScreen ? 0.34 : 0.40),
    isTablet ? 380 : 330
  );

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      <View
        style={[
          styles.container,
          {
            paddingHorizontal: isTablet ? width * 0.12 : width * 0.06,
          },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View
            style={[
              styles.logoContainer,
              {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <Ionicons
              name="car-sport"
              size={isSmallScreen ? 22 : 26}
              color={theme.buttonText}
            />
          </View>

          <View style={styles.brandContainer}>
            <Text
              style={[
                styles.appName,
                {
                  color: theme.primary,
                  fontSize: Math.min(width * 0.085, 34),
                },
              ]}
            >
              CamCabs
            </Text>

            <Text
              style={[
                styles.tagline,
                {
                  color: theme.secondaryText || '#777777',
                },
              ]}
            >
              Your ride, your way
            </Text>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <View
            style={[
              styles.imageWrapper,
              {
                backgroundColor: theme.card || theme.surface || '#F5F5F5',
              },
            ]}
          >
            <Image
              source={require('../assets/welcome.png')}
              style={[
                styles.image,
                {
                  width: width * (isTablet ? 0.65 : 0.82),
                  height: imageHeight,
                },
              ]}
              resizeMode="contain"
            />
          </View>

          <View style={styles.textSection}>
            <Text
              style={[
                styles.title,
                {
                  color: theme.text,
                  fontSize: isSmallScreen ? 25 : 29,
                },
              ]}
            >
              Ride with confidence
            </Text>

            <Text
              style={[
                styles.description,
                {
                  color: theme.secondaryText || '#777777',
                },
              ]}
            >
              Book comfortable and reliable rides whenever you need them.
              CamCabs makes every journey simple and convenient.
            </Text>
          </View>
        </View>

        {/* Bottom Section */}
        <View
          style={[
            styles.bottomSection,
            {
              paddingBottom: isSmallScreen ? 10 : 20,
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.85}
            style={[
              styles.button,
              {
                backgroundColor: theme.primary,
                minHeight: isSmallScreen ? 54 : 60,
              },
            ]}
            onPress={() => navigation.replace('Login')}
          >
            <Text
              style={[
                styles.buttonText,
                {
                  color: theme.buttonText,
                },
              ]}
            >
              Get Started
            </Text>

            <View
              style={[
                styles.arrowContainer,
                {
                  backgroundColor: 'rgba(255,255,255,0.18)',
                },
              ]}
            >
              <Ionicons
                name="arrow-forward"
                size={20}
                color={theme.buttonText}
              />
            </View>
          </TouchableOpacity>

          <View style={styles.secureRow}>
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color={theme.secondaryText || '#777777'}
            />

            <Text
              style={[
                styles.secureText,
                {
                  color: theme.secondaryText || '#777777',
                },
              ]}
            >
              Safe • Simple • Reliable
            </Text>
          </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  /* Header */
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
  },

  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',

    elevation: 4,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  brandContainer: {
    marginLeft: 12,
  },

  appName: {
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  tagline: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: '500',
  },

  /* Main Content */
  content: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageWrapper: {
    width: '100%',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',

    marginTop: 8,
    marginBottom: 20,

    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },

  image: {
    maxWidth: 420,
  },

  textSection: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 5,
  },

  title: {
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.3,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 9,
    maxWidth: 420,
    paddingHorizontal: 10,
  },

  /* Bottom */
  bottomSection: {
    width: '100%',
    alignItems: 'center',
  },

  button: {
    width: '100%',
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,

    elevation: 5,

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.18,
    shadowRadius: 7,
  },

  buttonText: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  arrowContainer: {
    position: 'absolute',
    right: 8,
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 5,
  },

  secureText: {
    fontSize: 11,
    fontWeight: '500',
  },
});
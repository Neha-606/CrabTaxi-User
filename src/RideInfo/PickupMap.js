import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  TextInput,
  Linking,
  Alert,
  ActivityIndicator,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Sound from 'react-native-sound';

import { ThemeContext } from '../Theme/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { getDriverDetails } from '../api/rideApi';
import { createRoom } from '../api/chatApi';
import socket from '../utils/socket';
import getDistance from '../utils/distanceHelper';

const ORANGE = '#F97316';
const GREEN = '#16A34A';
const RED = '#DC2626';
const BLUE = '#2563EB';

const DEFAULT_REGION = {
  latitude: 20.5937,
  longitude: 78.9629,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

const isValidCoordinate = (latitude, longitude) =>
  Number.isFinite(latitude) &&
  Number.isFinite(longitude) &&
  latitude >= -90 &&
  latitude <= 90 &&
  longitude >= -180 &&
  longitude <= 180;

const PickupMap = ({ route, navigation }) => {
  const ride = route?.params?.ride;

  console.log(
  'PICKUP MAP RIDE DATA:',
  JSON.stringify(ride, null, 2),
);

  const { user } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  const [driver, setDriver] = useState(null);
  const [driverLocation, setDriverLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [driverError, setDriverError] = useState(false);

  const [driverArrived, setDriverArrived] = useState(false);
  const [rideStatus, setRideStatus] = useState(
    ride?.status || 'requested',
  );

  const [roomId, setRoomId] = useState(null);
  const [unreadMessages, setUnreadMessages] = useState(0);

  const [cancelModalVisible, setCancelModalVisible] =
    useState(false);
  const [reason, setReason] = useState('');
  const [cancelling, setCancelling] = useState(false);

  const colors = useMemo(
    () => ({
      background: theme?.background || '#F8FAFC',
      card: theme?.card || '#FFFFFF',
      text: theme?.text || '#111827',
      secondary: theme?.secondaryText || '#6B7280',
      border: theme?.border || '#E5E7EB',
      primary: theme?.primary || ORANGE,
      buttonText: theme?.buttonText || '#FFFFFF',
      placeholder: theme?.placeholder || '#9CA3AF',
    }),
    [theme],
  );

  const pickupLocation = useMemo(() => {
    const latitude = Number(ride?.pickup?.lat);
    const longitude = Number(ride?.pickup?.lng);

    return isValidCoordinate(latitude, longitude)
      ? { latitude, longitude }
      : null;
  }, [ride?.pickup?.lat, ride?.pickup?.lng]);

  const dropLocation = useMemo(() => {
    const latitude = Number(ride?.dropoff?.lat);
    const longitude = Number(ride?.dropoff?.lng);

    return isValidCoordinate(latitude, longitude)
      ? { latitude, longitude }
      : null;
  }, [ride?.dropoff?.lat, ride?.dropoff?.lng]);

  const formatValue = value =>
    value !== undefined && value !== null && value !== ''
      ? value
      : '—';

  const driverName =
    driver?.driverProfile?.fullname ||
    driver?.fullname ||
    'Your Driver';

  const driverAvatar =
    driver?.driverProfile?.avatar || driver?.avatar;

  const driverRating = driver?.driverProfile?.rating;

  const driverPhone =
    driver?.phoneNumber ||
    driver?.driverProfile?.phoneNumber ||
    driver?.phone;

  const rideId = ride?.rideId || ride?._id;
  const driverId = ride?.driverId?._id || ride?.driverId;

  const isRideFinished = [
    'completed',
    'cancelled',
    'canceled',
  ].includes(String(rideStatus).toLowerCase());

  // -------------------------------------------------------
  // Notification sound
  // -------------------------------------------------------

  const playNotificationSound = useCallback(() => {
    const sound = new Sound(
      'message.mp3',
      Sound.MAIN_BUNDLE,
      error => {
        if (error) {
          console.warn('Notification sound unavailable:', error);
          return;
        }

        sound.play(() => {
          sound.release();
        });
      },
    );
  }, []);

  // -------------------------------------------------------
  // User online
  // -------------------------------------------------------

  useEffect(() => {
    if (!user?._id) {
      return;
    }

    socket.emit('user-online', user._id);
  }, [user?._id]);

  // -------------------------------------------------------
  // Fetch driver details
  // -------------------------------------------------------

  useEffect(() => {
    let mounted = true;

    const fetchDriver = async () => {
      if (!driverId) {
        setLoading(false);
        setDriverError(true);
        return;
      }

      setLoading(true);
      setDriverError(false);

      try {
        const response = await getDriverDetails(driverId);

        if (!mounted) {
          return;
        }

        const driverData =
          response?.data?.data || response?.data;

        setDriver(driverData);

        const coordinates =
          driverData?.driverProfile?.location?.coordinates;

        if (
          Array.isArray(coordinates) &&
          coordinates.length >= 2
        ) {
          const longitude = Number(coordinates[0]);
          const latitude = Number(coordinates[1]);

          if (isValidCoordinate(latitude, longitude)) {
            setDriverLocation({ latitude, longitude });
          }
        }
      } catch (error) {
        if (mounted) {
          setDriverError(true);
          console.warn(
            'Unable to fetch driver details:',
            error?.response?.data || error?.message,
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchDriver();

    return () => {
      mounted = false;
    };
  }, [driverId]);

  // -------------------------------------------------------
  // Create or fetch chat room
  // -------------------------------------------------------

  useEffect(() => {
    let mounted = true;

    const setupChatRoom = async () => {
      if (!user?._id || !driverId || !rideId) {
        return;
      }

      try {
        const response = await createRoom({
          roomType: 'RIDE',
          rideId,
          participants: [
            {
              role: 'DRIVER',
              userId: driverId,
            },
            {
              role: 'USER',
              userId: user._id,
            },
          ],
        });

        const id =
          response?.data?.data?._id ||
          response?.data?._id;

        if (!id || !mounted) {
          return;
        }

        setRoomId(id);

        socket.emit('joinRoom', {
          roomId: id,
        });
      } catch (error) {
        console.warn(
          'Chat room setup failed:',
          error?.response?.data || error?.message,
        );
      }
    };

    setupChatRoom();

    return () => {
      mounted = false;
    };
  }, [user?._id, driverId, rideId]);

  // -------------------------------------------------------
  // Incoming chat messages
  // -------------------------------------------------------

  useEffect(() => {
    const handleNewMessage = message => {
      // Ignore messages explicitly associated with another room.
      if (
        message?.roomId &&
        roomId &&
        String(message.roomId) !== String(roomId)
      ) {
        return;
      }

      setUnreadMessages(previous =>
        Math.min(previous + 1, 999),
      );

      playNotificationSound();
    };

    socket.on('newMessage', handleNewMessage);

    return () => {
      socket.off('newMessage', handleNewMessage);
    };
  }, [roomId, playNotificationSound]);

  // -------------------------------------------------------
  // Driver live location
  // -------------------------------------------------------

  useEffect(() => {
    const handleDriverMoved = data => {
      const eventDriverId = data?.driverId?._id || data?.driverId;

      if (
        !eventDriverId ||
        String(eventDriverId) !== String(driverId)
      ) {
        return;
      }

      const latitude = Number(data?.lat);
      const longitude = Number(data?.lng);

      if (!isValidCoordinate(latitude, longitude)) {
        return;
      }

      setDriverLocation(previous => {
        if (
          previous?.latitude === latitude &&
          previous?.longitude === longitude
        ) {
          return previous;
        }

        return { latitude, longitude };
      });
    };

    socket.on('driverMoved', handleDriverMoved);

    return () => {
      socket.off('driverMoved', handleDriverMoved);
    };
  }, [driverId]);

  // -------------------------------------------------------
  // Driver arrival detection
  // -------------------------------------------------------

  useEffect(() => {
    if (
      !driverLocation ||
      !pickupLocation ||
      driverArrived
    ) {
      return;
    }

    try {
      const distance = getDistance(
        driverLocation.latitude,
        driverLocation.longitude,
        pickupLocation.latitude,
        pickupLocation.longitude,
      );

      // Existing arrival threshold: 30 metres.
      if (Number.isFinite(distance) && distance <= 30) {
        setDriverArrived(true);

        Alert.alert(
          'Driver Arrived',
          'Your driver has arrived at the pickup location.',
        );
      }
    } catch (error) {
      console.warn('Distance calculation failed:', error);
    }
  }, [driverLocation, pickupLocation, driverArrived]);

  // -------------------------------------------------------
  // Ride started
  // -------------------------------------------------------

  useEffect(() => {
    const handleRideStarted = data => {
      if (
        data?.rideId &&
        rideId &&
        String(data.rideId) !== String(rideId)
      ) {
        return;
      }

      setRideStatus('started');

      Alert.alert(
        'Ride Started',
        'Enjoy your ride!',
      );
    };

    socket.on('rideStarted', handleRideStarted);

    return () => {
      socket.off('rideStarted', handleRideStarted);
    };
  }, [rideId]);

  // -------------------------------------------------------
  // Ride cancellation event
  // -------------------------------------------------------

  useEffect(() => {
    const handleRideCancelled = data => {
      if (
        data?.rideId &&
        rideId &&
        String(data.rideId) !== String(rideId)
      ) {
        return;
      }

      setRideStatus('cancelled');
      setCancelling(false);
      setCancelModalVisible(false);

      Alert.alert(
        'Ride Cancelled',
        data?.message || 'Your ride has been cancelled.',
        [
          {
            text: 'OK',
            onPress: () => navigation.popToTop(),
          },
        ],
        { cancelable: false },
      );
    };

    socket.on('rideCancelled', handleRideCancelled);

    return () => {
      socket.off('rideCancelled', handleRideCancelled);
    };
  }, [rideId, navigation]);

  // -------------------------------------------------------
  // Ride completed
  // -------------------------------------------------------

  useEffect(() => {
    const handleRideCompleted = data => {
      if (
        data?.rideId &&
        rideId &&
        String(data.rideId) !== String(rideId)
      ) {
        return;
      }

      setRideStatus('completed');

      Alert.alert(
        'Ride Completed',
        'Thank you for riding with CamCabs!',
        [
          {
            text: 'Continue',
            onPress: () => {
              navigation.replace('RatingScreen', {
                rideId: data?.rideId || rideId,
                driverId: data?.driverId || driverId,
              });
            },
          },
        ],
        { cancelable: false },
      );
    };

    socket.on('rideCompleted', handleRideCompleted);

    return () => {
      socket.off('rideCompleted', handleRideCompleted);
    };
  }, [rideId, driverId, navigation]);

  // -------------------------------------------------------
  // Call driver
  // -------------------------------------------------------

  const handleCallDriver = async () => {
    if (!driverPhone) {
      Alert.alert(
        'Number Unavailable',
        'The driver phone number is not available.',
      );
      return;
    }

    try {
      const phoneUrl = `tel:${String(driverPhone).replace(
        /[^0-9+]/g,
        '',
      )}`;

      const supported = await Linking.canOpenURL(phoneUrl);

      if (!supported) {
        Alert.alert(
          'Unable to Call',
          'Calling is not supported on this device.',
        );
        return;
      }

      await Linking.openURL(phoneUrl);
    } catch (error) {
      Alert.alert(
        'Unable to Call',
        'Please try again later.',
      );
    }
  };

  // -------------------------------------------------------
  // Open driver chat
  // -------------------------------------------------------

  const openChat = () => {
    if (!roomId) {
      Alert.alert(
        'Chat Unavailable',
        'The chat is still being prepared. Please try again shortly.',
      );
      return;
    }

    setUnreadMessages(0);

    navigation.navigate('InboxStack', {
      screen: 'ChatScreen',
      params: {
        roomId,
        driver,
        ride,
        passengerId: user?._id,
      },
    });
  };

  // -------------------------------------------------------
  // Cancellation modal
  // -------------------------------------------------------

  const submitCancellation = () => {
    if (!reason.trim()) {
      Alert.alert(
        'Reason Required',
        'Please enter a cancellation reason.',
      );
      return;
    }

    if (!rideId || !user?._id) {
      Alert.alert(
        'Unable to Cancel',
        'Ride or passenger details are unavailable.',
      );
      return;
    }

    if (!socket.connected) {
      Alert.alert(
        'Connection Unavailable',
        'Please reconnect and try again.',
      );
      return;
    }

    setCancelling(true);

    socket.emit('cancelRideByPassenger', {
      rideId,
      passengerId: user._id,
      cancellationReason: reason.trim(),
    });

    // Wait for the existing rideCancelled socket event
    // before treating cancellation as confirmed.
    setReason('');
    setCancelModalVisible(false);

    Alert.alert(
      'Cancellation Requested',
      'Your cancellation request has been sent.',
    );

    // No acknowledgement event exists in this screen's
    // current contract. Do not mark the ride cancelled here.
    setCancelling(false);
  };

  const closeCancelModal = () => {
    if (cancelling) {
      return;
    }

    setCancelModalVisible(false);
    setReason('');
  };

  // -------------------------------------------------------
  // Map region
  // -------------------------------------------------------

  const initialRegion = pickupLocation
    ? {
        ...pickupLocation,
        latitudeDelta: 0.025,
        longitudeDelta: 0.025,
      }
    : DEFAULT_REGION;

  // -------------------------------------------------------
  // Invalid ride fallback
  // -------------------------------------------------------

  if (!ride) {
    return (
      <SafeAreaView
        style={[
          styles.centeredScreen,
          { backgroundColor: colors.background },
        ]}
      >
        <Ionicons
          name="alert-circle-outline"
          size={54}
          color={RED}
        />

        <Text style={[styles.errorTitle, { color: colors.text }]}>
          Ride Details Unavailable
        </Text>

        <Text
          style={[
            styles.errorDescription,
            { color: colors.secondary },
          ]}
        >
          We could not find the details for this ride.
          Please return and try again.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>
            Go Back
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // -------------------------------------------------------
  // Main screen
  // -------------------------------------------------------

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
      edges={['top', 'left', 'right']}
    >
      <StatusBar
        backgroundColor={colors.background}
        barStyle={
          colors.background === '#000000'
            ? 'light-content'
            : 'dark-content'
        }
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[
            styles.backButton,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={colors.text}
          />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text
            style={[styles.headerTitle, { color: colors.text }]}
          >
            Track Your Ride
          </Text>

          <Text
            style={[
              styles.headerSubtitle,
              { color: colors.secondary },
            ]}
          >
            Follow your driver in real time
          </Text>
        </View>

        <View
          style={[
            styles.liveIndicator,
            { backgroundColor: '#DCFCE7' },
          ]}
        >
          <View style={styles.liveDot} />

          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      {/* Map */}
      <View
        style={[
          styles.mapWrapper,
          { backgroundColor: colors.card },
        ]}
      >
        {pickupLocation ? (
          <MapView
            style={styles.map}
            initialRegion={initialRegion}
            showsUserLocation={false}
            showsMyLocationButton={false}
            showsCompass
            toolbarEnabled={false}
          >
            {pickupLocation && (
              <Marker
                coordinate={pickupLocation}
                title="Pickup Location"
                pinColor={GREEN}
              />
            )}

            {dropLocation && (
              <Marker
                coordinate={dropLocation}
                title="Destination"
                pinColor={RED}
              />
            )}

            {driverLocation && (
              <Marker
                coordinate={driverLocation}
                title={driverName}
                description="Your driver"
                anchor={{ x: 0.5, y: 0.5 }}
              >
                <View style={styles.carMarker}>
                  <Image
                    source={require('../assets/car.png')}
                    style={styles.carImage}
                    resizeMode="contain"
                  />
                </View>
              </Marker>
            )}

            {driverLocation &&
              pickupLocation &&
              !driverArrived && (
                <Polyline
                  coordinates={[
                    driverLocation,
                    pickupLocation,
                  ]}
                  strokeWidth={4}
                  strokeColor={ORANGE}
                  lineDashPattern={[8, 5]}
                />
              )}

            {pickupLocation && dropLocation && (
              <Polyline
                coordinates={[
                  pickupLocation,
                  dropLocation,
                ]}
                strokeWidth={4}
                strokeColor={BLUE}
              />
            )}
          </MapView>
        ) : (
          <View style={styles.mapFallback}>
            <Ionicons
              name="map-outline"
              size={48}
              color={colors.secondary}
            />

            <Text
              style={[
                styles.mapFallbackTitle,
                { color: colors.text },
              ]}
            >
              Map Location Unavailable
            </Text>

            <Text
              style={[
                styles.mapFallbackText,
                { color: colors.secondary },
              ]}
            >
              Pickup coordinates are missing or invalid.
            </Text>
          </View>
        )}

        {/* Map legend */}
        <View
          style={[
            styles.mapLegend,
            { backgroundColor: colors.card },
          ]}
        >
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: GREEN },
              ]}
            />

            <Text
              style={[
                styles.legendText,
                { color: colors.text },
              ]}
            >
              Pickup
            </Text>
          </View>

          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: RED },
              ]}
            />

            <Text
              style={[
                styles.legendText,
                { color: colors.text },
              ]}
            >
              Destination
            </Text>
          </View>

          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: ORANGE },
              ]}
            />

            <Text
              style={[
                styles.legendText,
                { color: colors.text },
              ]}
            >
              Driver route
            </Text>
          </View>
        </View>
      </View>

      {/* Scrollable ride details */}
      <ScrollView
        style={styles.detailsScroll}
        contentContainerStyle={styles.detailsContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.detailsCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          {/* Ride status */}
          <View style={styles.sectionHeader}>
            <View>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.text },
                ]}
              >
                Ride Details
              </Text>

              <Text
                style={[
                  styles.sectionSubtitle,
                  { color: colors.secondary },
                ]}
              >
                Your journey at a glance
              </Text>
            </View>

            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor: isRideFinished
                    ? '#FEE2E2'
                    : '#DCFCE7',
                },
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  {
                    color: isRideFinished
                      ? RED
                      : '#15803D',
                  },
                ]}
              >
                {String(rideStatus).replace(/_/g, ' ')}
              </Text>
            </View>
          </View>

          {/* Driver profile */}
          <View
            style={[
              styles.driverCard,
              { borderColor: colors.border },
            ]}
          >
            <View style={styles.avatarWrapper}>
              {driverAvatar ? (
                <Image
                  source={{ uri: driverAvatar }}
                  style={styles.avatar}
                />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Ionicons
                    name="person"
                    size={30}
                    color="#FFFFFF"
                  />
                </View>
              )}
            </View>

            <View style={styles.driverInfo}>
              <Text
                style={[
                  styles.driverName,
                  { color: colors.text },
                ]}
                numberOfLines={1}
              >
                {driverName}
              </Text>

              <View style={styles.ratingRow}>
                <Ionicons
                  name="star"
                  size={15}
                  color="#F59E0B"
                />

                <Text
                  style={[
                    styles.driverRating,
                    { color: colors.secondary },
                  ]}
                >
                  {driverRating != null
                    ? Number(driverRating).toFixed(1)
                    : 'New driver'}
                </Text>
              </View>

              <Text
                style={[
                  styles.driverAvailability,
                  { color: colors.secondary },
                ]}
              >
                {loading
                  ? 'Loading driver details...'
                  : driverLocation
                    ? 'Location updating'
                    : driverError
                      ? 'Location unavailable'
                      : 'Waiting for driver location'}
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.callIconButton,
                { backgroundColor: '#DCFCE7' },
              ]}
              onPress={handleCallDriver}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Call driver"
            >
              <Ionicons
                name="call"
                size={21}
                color="#15803D"
              />
            </TouchableOpacity>
          </View>

          {driverError && !loading && (
            <TouchableOpacity
              onPress={() => {
                setDriverError(false);
                setLoading(true);
                getDriverDetails(driverId)
                  .then(response => {
                    const driverData =
                      response?.data?.data ||
                      response?.data;

                    setDriver(driverData);

                    const coordinates =
                      driverData?.driverProfile?.location
                        ?.coordinates;

                    if (
                      Array.isArray(coordinates) &&
                      coordinates.length >= 2
                    ) {
                      const longitude = Number(coordinates[0]);
                      const latitude = Number(coordinates[1]);

                      if (
                        isValidCoordinate(
                          latitude,
                          longitude,
                        )
                      ) {
                        setDriverLocation({
                          latitude,
                          longitude,
                        });
                      }
                    }
                  })
                  .catch(() => {
                    setDriverError(true);
                    Alert.alert(
                      'Unable to Load',
                      'Could not load driver details. Please try again.',
                    );
                  })
                  .finally(() => setLoading(false));
              }}
              style={styles.retryButton}
            >
              <Ionicons
                name="refresh"
                size={16}
                color={ORANGE}
              />

              <Text style={styles.retryText}>
                Retry loading driver
              </Text>
            </TouchableOpacity>
          )}

          {/* OTP */}
          {!!ride?.otp && (
            <View
              style={[
                styles.otpCard,
                { backgroundColor: '#FFF7ED' },
              ]}
            >
              <View style={styles.otpIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={23}
                  color={ORANGE}
                />
              </View>

              <View style={styles.otpInfo}>
                <Text style={styles.otpLabel}>
                  YOUR RIDE OTP
                </Text>

                <Text style={styles.otpDescription}>
                  Share this code with your driver when required.
                </Text>
              </View>

              <Text style={styles.otpValue}>
                {ride.otp}
              </Text>
            </View>
          )}

          {/* Fare summary */}
          <Text
            style={[
              styles.subsectionTitle,
              { color: colors.text },
            ]}
          >
            Trip Summary
          </Text>

          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.summaryItem}>
              <View
                style={[
                  styles.summaryIcon,
                  { backgroundColor: '#FFF7ED' },
                ]}
              >
                <Ionicons
                  name="cash-outline"
                  size={20}
                  color={ORANGE}
                />
              </View>

              <Text
                style={[
                  styles.summaryLabel,
                  { color: colors.secondary },
                ]}
              >
                Fare
              </Text>

              <Text
                style={[
                  styles.summaryValue,
                  { color: colors.text },
                ]}
              >
                ₹{formatValue(ride?.fare?.amount)}
              </Text>
            </View>

            <View
              style={[
                styles.summaryDivider,
                { backgroundColor: colors.border },
              ]}
            />

            <View style={styles.summaryItem}>
              <View
                style={[
                  styles.summaryIcon,
                  { backgroundColor: '#EFF6FF' },
                ]}
              >
                <Ionicons
                  name="navigate-outline"
                  size={20}
                  color={BLUE}
                />
              </View>

              <Text
                style={[
                  styles.summaryLabel,
                  { color: colors.secondary },
                ]}
              >
                Distance
              </Text>

              <Text
                style={[
                  styles.summaryValue,
                  { color: colors.text },
                ]}
              >
                {formatValue(ride?.fare?.distance)}
                {ride?.fare?.distance != null ? ' km' : ''}
              </Text>
            </View>

            <View
              style={[
                styles.summaryDivider,
                { backgroundColor: colors.border },
              ]}
            />

            <View style={styles.summaryItem}>
              <View
                style={[
                  styles.summaryIcon,
                  { backgroundColor: '#F0FDF4' },
                ]}
              >
                <Ionicons
                  name="time-outline"
                  size={20}
                  color={GREEN}
                />
              </View>

              <Text
                style={[
                  styles.summaryLabel,
                  { color: colors.secondary },
                ]}
              >
                Duration
              </Text>

              <Text
                style={[
                  styles.summaryValue,
                  { color: colors.text },
                ]}
              >
                {formatValue(ride?.fare?.duration)}
                {ride?.fare?.duration != null ? ' min' : ''}
              </Text>
            </View>
          </View>

          {/* Pickup and destination */}
          <Text
            style={[
              styles.subsectionTitle,
              { color: colors.text },
            ]}
          >
            Route Information
          </Text>

          <View style={styles.routeContainer}>
            <View style={styles.routeTimeline}>
              <View
                style={[
                  styles.routePoint,
                  { backgroundColor: GREEN },
                ]}
              />

              <View
                style={[
                  styles.routeLine,
                  { backgroundColor: colors.border },
                ]}
              />

              <View
                style={[
                  styles.routePoint,
                  { backgroundColor: RED },
                ]}
              />
            </View>

            <View style={styles.routeLabels}>
              <View style={styles.routeLabelBlock}>
                <Text
                  style={[
                    styles.routeLabelTitle,
                    { color: colors.secondary },
                  ]}
                >
                  PICKUP LOCATION
                </Text>

                <Text
                  style={[
                    styles.routeLabelValue,
                    { color: colors.text },
                  ]}
                  numberOfLines={2}
                >
                  {`Lat: ${ride?.pickup?.lat ?? 'N/A'}, Lng: ${ride?.pickup?.lng ?? 'N/A'}`}
                </Text>
              </View>

              <View style={styles.routeLabelBlock}>
                <Text
                  style={[
                    styles.routeLabelTitle,
                    { color: colors.secondary },
                  ]}
                >
                  DESTINATION
                </Text>

                <Text
                  style={[
                    styles.routeLabelValue,
                    { color: colors.text },
                  ]}
                  numberOfLines={2}
                >
                 {`Lat: ${ride?.dropoff?.lat ?? 'N/A'}, Lng: ${ride?.dropoff?.lng ?? 'N/A'}`}
                </Text>
              </View>
            </View>
          </View>

          {/* Contact actions */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                { backgroundColor: ORANGE },
              ]}
              onPress={handleCallDriver}
              activeOpacity={0.85}
            >
              <Ionicons
                name="call-outline"
                size={20}
                color="#FFFFFF"
              />

              <Text style={styles.actionButtonText}>
                Call Driver
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                { backgroundColor: BLUE },
              ]}
              onPress={openChat}
              activeOpacity={0.85}
            >
              <View>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={20}
                  color="#FFFFFF"
                />

                {unreadMessages > 0 && (
                  <View style={styles.chatBadge}>
                    <Text style={styles.chatBadgeText}>
                      {unreadMessages > 99
                        ? '99+'
                        : unreadMessages}
                    </Text>
                  </View>
                )}
              </View>

              <Text style={styles.actionButtonText}>
                Chat Driver
              </Text>
            </TouchableOpacity>
          </View>

          {/* Cancel ride */}
          {!isRideFinished && (
            <TouchableOpacity
              style={[
                styles.cancelButton,
                { borderColor: RED },
              ]}
              onPress={() => setCancelModalVisible(true)}
              activeOpacity={0.8}
            >
              <Ionicons
                name="close-circle-outline"
                size={20}
                color={RED}
              />

              <Text style={styles.cancelButtonText}>
                Cancel Ride
              </Text>
            </TouchableOpacity>
          )}

          <Text
            style={[
              styles.footerText,
              { color: colors.secondary },
            ]}
          >
            Thank you for choosing CamCabs
          </Text>
        </View>
      </ScrollView>

      {/* Cancellation modal */}
      <Modal
        visible={cancelModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeCancelModal}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View
            style={[
              styles.modalCard,
              { backgroundColor: colors.card },
            ]}
          >
            <View style={styles.modalIconWrapper}>
              <Ionicons
                name="alert-circle-outline"
                size={30}
                color={RED}
              />
            </View>

            <Text
              style={[
                styles.modalTitle,
                { color: colors.text },
              ]}
            >
              Cancel your ride?
            </Text>

            <Text
              style={[
                styles.modalDescription,
                { color: colors.secondary },
              ]}
            >
              Please tell us why you want to cancel this ride.
            </Text>

            <TextInput
              placeholder="Enter cancellation reason..."
              placeholderTextColor={colors.placeholder}
              value={reason}
              onChangeText={setReason}
              multiline
              maxLength={300}
              editable={!cancelling}
              textAlignVertical="top"
              style={[
                styles.reasonInput,
                {
                  backgroundColor: colors.background,
                  color: colors.text,
                  borderColor: colors.border,
                },
              ]}
            />

            <Text
              style={[
                styles.characterCount,
                { color: colors.secondary },
              ]}
            >
              {reason.length}/300
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={closeCancelModal}
                disabled={cancelling}
                style={[
                  styles.modalButton,
                  styles.keepRideButton,
                  { borderColor: colors.border },
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.keepRideText,
                    { color: colors.text },
                  ]}
                >
                  Keep Ride
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={submitCancellation}
                disabled={cancelling}
                style={[
                  styles.modalButton,
                  styles.confirmCancelButton,
                  {
                    backgroundColor: RED,
                    opacity: cancelling ? 0.7 : 1,
                  },
                ]}
                activeOpacity={0.8}
              >
                {cancelling ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.confirmCancelText}>
                    Confirm Cancel
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

export default PickupMap;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  centeredScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  errorTitle: {
    fontSize: 21,
    fontWeight: '800',
    marginTop: 16,
    textAlign: 'center',
  },

  errorDescription: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 22,
    textAlign: 'center',
  },

  primaryButton: {
    backgroundColor: ORANGE,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 12,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 12,
  },

  backButton: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitleContainer: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
  },

  headerSubtitle: {
    fontSize: 12,
    marginTop: 3,
  },

  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 7,
    gap: 5,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: GREEN,
  },

  liveText: {
    color: '#15803D',
    fontSize: 10,
    fontWeight: '800',
  },

  mapWrapper: {
    height: 270,
    marginHorizontal: 16,
    borderRadius: 22,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  map: {
    flex: 1,
  },

  mapFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  mapFallbackTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
  },

  mapFallbackText: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },

  mapLegend: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 10,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 4,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  legendText: {
    fontSize: 10,
    fontWeight: '600',
  },

  carMarker: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: ORANGE,
    elevation: 4,
  },

  carImage: {
    width: 34,
    height: 32,
  },

  detailsScroll: {
    flex: 1,
    marginTop: 14,
  },

  detailsContent: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },

  detailsCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
  },

  sectionSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },

  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    maxWidth: '48%',
  },

  statusText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'capitalize',
  },

  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    gap: 12,
  },

  avatarWrapper: {
    width: 58,
    height: 58,
    borderRadius: 29,
    overflow: 'hidden',
  },

  avatar: {
    width: '100%',
    height: '100%',
  },

  avatarPlaceholder: {
    flex: 1,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  driverInfo: {
    flex: 1,
    minWidth: 0,
  },

  driverName: {
    fontSize: 15,
    fontWeight: '800',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 5,
  },

  driverRating: {
    fontSize: 12,
    fontWeight: '600',
  },

  driverAvailability: {
    fontSize: 10,
    marginTop: 5,
  },

  callIconButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    marginTop: 10,
    paddingVertical: 6,
  },

  retryText: {
    color: ORANGE,
    fontSize: 12,
    fontWeight: '700',
  },

  otpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 12,
    marginTop: 16,
    gap: 10,
  },

  otpIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#FFEDD5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  otpInfo: {
    flex: 1,
  },

  otpLabel: {
    color: '#9A3412',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },

  otpDescription: {
    color: '#9A3412',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  otpValue: {
    color: '#C2410C',
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
  },

  subsectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 22,
    marginBottom: 12,
  },

  summaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 7,
  },

  summaryItem: {
    flex: 1,
    alignItems: 'center',
    minWidth: 0,
  },

  summaryIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  summaryLabel: {
    fontSize: 11,
    marginBottom: 5,
  },

  summaryValue: {
    fontSize: 14,
    fontWeight: '800',
  },

  summaryDivider: {
    width: 1,
    height: 65,
  },

  routeContainer: {
    flexDirection: 'row',
    paddingVertical: 4,
  },

  routeTimeline: {
    alignItems: 'center',
    width: 24,
    marginRight: 10,
    paddingTop: 4,
    paddingBottom: 5,
  },

  routePoint: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },

  routeLine: {
    width: 2,
    flex: 1,
    minHeight: 38,
    marginVertical: 4,
  },

  routeLabels: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 22,
  },

  routeLabelBlock: {
    minHeight: 44,
  },

  routeLabelTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginBottom: 5,
  },

  routeLabelValue: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },

  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 24,
  },

  actionButton: {
    flex: 1,
    minHeight: 49,
    borderRadius: 13,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  chatBadge: {
    position: 'absolute',
    top: -10,
    right: -12,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: RED,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },

  chatBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },

  cancelButton: {
    minHeight: 48,
    borderRadius: 13,
    borderWidth: 1,
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  cancelButtonText: {
    color: RED,
    fontSize: 13,
    fontWeight: '800',
  },

  footerText: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 20,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalCard: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 24,
    padding: 22,
    elevation: 10,
  },

  modalIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 14,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },

  modalDescription: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
  },

  reasonInput: {
    minHeight: 110,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
  },

  characterCount: {
    textAlign: 'right',
    fontSize: 10,
    marginTop: 6,
  },

  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },

  modalButton: {
    flex: 1,
    minHeight: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  keepRideButton: {
    borderWidth: 1,
  },

  keepRideText: {
    fontSize: 12,
    fontWeight: '800',
  },

  confirmCancelButton: {
    paddingHorizontal: 10,
  },

  confirmCancelText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
});

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import {getDriverDetails} from '../api/rideApi';

const RideDetails = ({route, navigation}) => {
  const ride = route?.params?.ride;

  const [driverDetails, setDriverDetails] = useState(null);
  const [driverLoading, setDriverLoading] = useState(false);

  // =====================================================
  // FETCH DRIVER DETAILS
  // =====================================================

  useEffect(() => {
    const fetchDriverDetails = async () => {
      const driverId = ride?.driverId?._id;

      if (!driverId) {
        console.log('NO DRIVER ID FOUND');
        return;
      }

      try {
        setDriverLoading(true);

        console.log(
          'FETCHING DRIVER DETAILS FOR:',
          driverId,
        );

        const response = await getDriverDetails(driverId);

        console.log(
          'DRIVER DETAILS RESPONSE:',
          JSON.stringify(response, null, 2),
        );

        /*
          API response:

          {
            statusCode: 200,
            data: {
              _id: "...",
              phoneNumber: "...",
              driverProfile: {
                fullname: "aditya",
                avatar: "https://..."
              }
            }
          }

          getDriverDetails() returns response.data.

          Therefore:

          response.data = driver user object
          response.data.driverProfile = driver profile
        */

        setDriverDetails(response?.data || null);
      } catch (error) {
        console.log(
          'DRIVER DETAILS ERROR:',
          error?.response?.data || error?.message,
        );
      } finally {
        setDriverLoading(false);
      }
    };

    fetchDriverDetails();
  }, [ride]);

  // =====================================================
  // SAFETY CHECK
  // =====================================================

  if (!ride) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-back"
              size={24}
              color="#111827"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Ride Details
          </Text>

          <View style={styles.headerRight} />
        </View>

        <View style={styles.emptyContainer}>
          <Icon
            name="alert-circle-outline"
            size={60}
            color="#DC2626"
          />

          <Text style={styles.emptyTitle}>
            Ride Not Found
          </Text>

          <Text style={styles.emptyText}>
            Ride details are not available.
          </Text>
        </View>
      </View>
    );
  }

  // =====================================================
  // RIDE DATA
  // =====================================================

  const pickupLat = ride?.pickup?.lat;
  const pickupLng = ride?.pickup?.lng;

  const dropoffLat = ride?.dropoff?.lat;
  const dropoffLng = ride?.dropoff?.lng;

  const fareAmount = ride?.fare?.amount;
  const distance = ride?.fare?.distance;
  const duration = ride?.fare?.duration;

  const currency = ride?.fare?.currency || 'INR';

  const status = ride?.status || 'Unknown';

  const otp = ride?.otp;

  const createdAt = ride?.createdAt;

  // =====================================================
  // DRIVER DATA
  // =====================================================

  const driverName =
    driverDetails?.driverProfile?.fullname ||
    'Driver';

  const driverAvatar =
    driverDetails?.driverProfile?.avatar ||
    null;

  const driverPhone =
    driverDetails?.phoneNumber ||
    ride?.driverId?.phoneNumber ||
    'Not available';

  const driverId =
    driverDetails?._id ||
    ride?.driverId?._id ||
    'Not available';

  // =====================================================
  // FORMAT STATUS
  // =====================================================

  const formatStatus = value => {
    if (!value) {
      return 'Unknown';
    }

    return (
      value.charAt(0).toUpperCase() +
      value.slice(1)
    );
  };

  // =====================================================
  // STATUS COLOR
  // =====================================================

  const getStatusColor = value => {
    switch (value?.toLowerCase()) {
      case 'completed':
        return '#16A34A';

      case 'cancelled':
      case 'canceled':
        return '#DC2626';

      case 'accepted':
        return '#2563EB';

      case 'pending':
        return '#D97706';

      case 'ongoing':
      case 'started':
        return '#7C3AED';

      default:
        return '#6B7280';
    }
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = date => {
    if (!date) {
      return 'N/A';
    }

    try {
      return new Date(date).toLocaleDateString(
        'en-IN',
        {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        },
      );
    } catch (error) {
      return 'N/A';
    }
  };

  // =====================================================
  // FORMAT TIME
  // =====================================================

  const formatTime = date => {
    if (!date) {
      return 'N/A';
    }

    try {
      return new Date(date).toLocaleTimeString(
        'en-IN',
        {
          hour: '2-digit',
          minute: '2-digit',
        },
      );
    } catch (error) {
      return 'N/A';
    }
  };

  // =====================================================
  // LOCATION TEXT
  // =====================================================

  const pickupText =
    pickupLat !== undefined &&
    pickupLng !== undefined
      ? `${pickupLat}, ${pickupLng}`
      : 'Pickup location unavailable';

  const destinationText =
    dropoffLat !== undefined &&
    dropoffLng !== undefined
      ? `${dropoffLat}, ${dropoffLng}`
      : 'Destination unavailable';

  // =====================================================
  // INFO ROW
  // =====================================================

  const InfoRow = ({icon, label, value}) => {
    return (
      <View style={styles.infoRow}>
        <View style={styles.infoIconContainer}>
          <Icon
            name={icon}
            size={20}
            color="#2563EB"
          />
        </View>

        <View style={styles.infoContent}>
          <Text style={styles.infoLabel}>
            {label}
          </Text>

          <Text style={styles.infoValue}>
            {value !== undefined &&
            value !== null &&
            value !== ''
              ? value
              : 'N/A'}
          </Text>
        </View>
      </View>
    );
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <View style={styles.container}>

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-back"
            size={24}
            color="#111827"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Ride Details
        </Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        {/* ================================================= */}
        {/* STATUS CARD */}
        {/* ================================================= */}

        <View style={styles.statusCard}>
          <View>
            <Text style={styles.statusLabel}>
              Ride Status
            </Text>

            <Text
              style={[
                styles.statusText,
                {
                  color: getStatusColor(status),
                },
              ]}>
              {formatStatus(status)}
            </Text>
          </View>

          <View
            style={[
              styles.statusDot,
              {
                backgroundColor:
                  getStatusColor(status),
              },
            ]}
          />
        </View>

        {/* ================================================= */}
        {/* RIDE INFORMATION */}
        {/* ================================================= */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Ride Information
          </Text>

          <InfoRow
            icon="calendar-outline"
            label="Date"
            value={formatDate(createdAt)}
          />

          <InfoRow
            icon="time-outline"
            label="Time"
            value={formatTime(createdAt)}
          />

          <InfoRow
            icon="document-text-outline"
            label="Ride ID"
            value={ride?._id || 'N/A'}
          />
        </View>

        {/* ================================================= */}
        {/* LOCATIONS */}
        {/* ================================================= */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Locations
          </Text>

          {/* PICKUP */}

          <View style={styles.locationContainer}>
            <View style={styles.locationIconColumn}>
              <View style={styles.pickupIcon}>
                <Icon
                  name="location"
                  size={18}
                  color="#FFFFFF"
                />
              </View>

              <View style={styles.verticalLine} />
            </View>

            <View style={styles.locationContent}>
              <Text style={styles.locationLabel}>
                Pickup
              </Text>

              <Text style={styles.locationText}>
                {pickupText}
              </Text>
            </View>
          </View>

          {/* DESTINATION */}

          <View style={styles.locationContainer}>
            <View style={styles.locationIconColumn}>
              <View style={styles.destinationIcon}>
                <Icon
                  name="flag"
                  size={17}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View style={styles.locationContent}>
              <Text style={styles.locationLabel}>
                Destination
              </Text>

              <Text style={styles.locationText}>
                {destinationText}
              </Text>
            </View>
          </View>
        </View>

        {/* ================================================= */}
        {/* FARE DETAILS */}
        {/* ================================================= */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Fare Details
          </Text>

          <View style={styles.fareMainRow}>
            <Text style={styles.fareLabel}>
              Total Fare
            </Text>

            <Text style={styles.fareAmount}>
              {currency === 'INR'
                ? '₹'
                : `${currency} `}

              {typeof fareAmount === 'number'
                ? fareAmount.toFixed(2)
                : fareAmount || '0.00'}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.fareRow}>
            <View>
              <Text style={styles.smallLabel}>
                Distance
              </Text>

              <Text style={styles.smallValue}>
                {distance !== undefined &&
                distance !== null
                  ? `${distance} km`
                  : 'N/A'}
              </Text>
            </View>

            <View>
              <Text style={styles.smallLabel}>
                Duration
              </Text>

              <Text style={styles.smallValue}>
                {duration !== undefined &&
                duration !== null
                  ? `${duration} min`
                  : 'N/A'}
              </Text>
            </View>
          </View>
        </View>

        {/* ================================================= */}
        {/* DRIVER INFORMATION */}
        {/* ================================================= */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Driver Information
          </Text>

          {driverLoading ? (
            <View style={styles.driverLoading}>
              <ActivityIndicator
                size="small"
                color="#2563EB"
              />

              <Text style={styles.loadingText}>
                Loading driver information...
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.driverHeader}>

                {/* DRIVER AVATAR */}

                <View style={styles.driverAvatarContainer}>
                  {driverAvatar ? (
                    <Image
                      source={{
                        uri: driverAvatar,
                      }}
                      style={styles.driverAvatarImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.driverAvatarFallback}>
                      <Icon
                        name="person"
                        size={32}
                        color="#2563EB"
                      />
                    </View>
                  )}
                </View>

                {/* DRIVER NAME */}

                <View style={styles.driverTitleContainer}>
                  <Text style={styles.driverTitle}>
                    {driverName}
                  </Text>

                  <Text style={styles.driverSubtitle}>
                    Driver
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <InfoRow
                icon="call-outline"
                label="Phone Number"
                value={driverPhone}
              />

              <InfoRow
                icon="person-circle-outline"
                label="Driver ID"
                value={driverId}
              />
            </>
          )}
        </View>

        {/* ================================================= */}
        {/* OTP */}
        {/* ================================================= */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Ride OTP
          </Text>

          <View style={styles.otpContainer}>
            <Icon
              name="shield-checkmark-outline"
              size={28}
              color="#2563EB"
            />

            <View style={styles.otpContent}>
              <Text style={styles.otpLabel}>
                OTP
              </Text>

              <Text style={styles.otpValue}>
                {otp || 'N/A'}
              </Text>
            </View>
          </View>

          <Text style={styles.otpDescription}>
            This is the OTP associated with this ride.
          </Text>
        </View>

        <View style={styles.bottomSpace} />

      </ScrollView>
    </View>
  );
};

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  // ===================================================
  // HEADER
  // ===================================================

  header: {
    height: 70,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 21,
    fontWeight: '700',
    color: '#111827',
  },

  headerRight: {
    width: 42,
  },

  // ===================================================
  // STATUS
  // ===================================================

  statusCard: {
    marginTop: 20,
    padding: 18,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    elevation: 2,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  statusLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 5,
  },

  statusText: {
    fontSize: 20,
    fontWeight: '700',
  },

  statusDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },

  // ===================================================
  // CARD
  // ===================================================

  card: {
    marginTop: 16,
    padding: 18,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',

    elevation: 2,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },

  // ===================================================
  // INFO ROW
  // ===================================================

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 3,
  },

  infoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },

  // ===================================================
  // LOCATIONS
  // ===================================================

  locationContainer: {
    flexDirection: 'row',
    marginBottom: 18,
  },

  locationIconColumn: {
    width: 32,
    alignItems: 'center',
  },

  pickupIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  destinationIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },

  verticalLine: {
    width: 2,
    height: 30,
    backgroundColor: '#D1D5DB',
    marginTop: 2,
  },

  locationContent: {
    flex: 1,
    marginLeft: 12,
  },

  locationLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },

  locationText: {
    fontSize: 14,
    color: '#111827',
    lineHeight: 20,
  },

  // ===================================================
  // FARE
  // ===================================================

  fareMainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  fareLabel: {
    fontSize: 15,
    color: '#6B7280',
  },

  fareAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2563EB',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 15,
  },

  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  smallLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },

  smallValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },

  // ===================================================
  // DRIVER
  // ===================================================

  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  driverAvatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    backgroundColor: '#EFF6FF',
    marginRight: 14,
  },

  driverAvatarImage: {
    width: '100%',
    height: '100%',
  },

  driverAvatarFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
  },

  driverTitleContainer: {
    flex: 1,
  },

  driverTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111827',
    textTransform: 'capitalize',
  },

  driverSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },

  driverLoading: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#6B7280',
  },

  // ===================================================
  // OTP
  // ===================================================

  otpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
  },

  otpContent: {
    marginLeft: 14,
  },

  otpLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 3,
  },

  otpValue: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 5,
    color: '#111827',
  },

  otpDescription: {
    marginTop: 12,
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
  },

  // ===================================================
  // EMPTY
  // ===================================================

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginTop: 15,
  },

  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },

  bottomSpace: {
    height: 30,
  },
});

export default RideDetails;
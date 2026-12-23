
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {getDriverDetails} from '../api/rideApi';

const COLORS = {
  primary: '#F97316',
  primaryDark: '#F97316',
  primarySoft: '#FFFFFF',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  text: '#000000',
  secondaryText: '#000000',
  muted: '#000000',
  border: '#FFFFFF',
  green: '#16A34A',
  red: '#DC2626',
  purple: '#F97316',
  amber: '#F97316',
};

const SectionHeading = ({icon, title, subtitle}) => (
  <View style={styles.sectionHeading}>
    <View style={styles.sectionHeadingIcon}>
      <Icon name={icon} size={20} color={COLORS.primary} />
    </View>

    <View style={styles.sectionHeadingText}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
  </View>
);

const InfoRow = ({icon, label, value, last = false}) => (
  <View style={[styles.infoRow, last && styles.infoRowLast]}>
    <View style={styles.infoIconContainer}>
      <Icon name={icon} size={19} color={COLORS.primary} />
    </View>

    <View style={styles.infoContent}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text selectable style={styles.infoValue}>
        {value !== undefined && value !== null && value !== ''
          ? String(value)
          : 'N/A'}
      </Text>
    </View>
  </View>
);

const RideDetails = ({route, navigation}) => {
  const ride = route?.params?.ride;

  const [driverDetails, setDriverDetails] = useState(null);
  const [driverLoading, setDriverLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchDriverDetails = async () => {
      const driverId = ride?.driverId?._id;

      if (!driverId) {
        setDriverDetails(null);
        return;
      }

      try {
        setDriverLoading(true);

        const response = await getDriverDetails(driverId);

        if (isMounted) {
          setDriverDetails(response?.data || null);
        }
      } catch (error) {
        console.log(
          'DRIVER DETAILS ERROR:',
          error?.response?.data || error?.message,
        );
      } finally {
        if (isMounted) {
          setDriverLoading(false);
        }
      }
    };

    fetchDriverDetails();

    return () => {
      isMounted = false;
    };
  }, [ride?.driverId?._id]);

  const formatStatus = value => {
    if (!value) {
      return 'Unknown';
    }

    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  const getStatusColor = value => {
    switch (value?.toLowerCase()) {
      case 'completed':
        return COLORS.green;

      case 'cancelled':
      case 'canceled':
        return COLORS.red;

      case 'accepted':
        return COLORS.primary;

      case 'pending':
      case 'requested':
        return COLORS.primary;

      case 'ongoing':
      case 'started':
        return COLORS.primary;

      default:
        return COLORS.text;
    }
  };

  const formatDate = date => {
    if (!date) {
      return 'N/A';
    }

    try {
      const parsedDate = new Date(date);

      if (Number.isNaN(parsedDate.getTime())) {
        return 'N/A';
      }

      return parsedDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    } catch (error) {
      return 'N/A';
    }
  };

  const formatTime = date => {
    if (!date) {
      return 'N/A';
    }

    try {
      const parsedDate = new Date(date);

      if (Number.isNaN(parsedDate.getTime())) {
        return 'N/A';
      }

      return parsedDate.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return 'N/A';
    }
  };

  if (!ride) {
    return (
      <View style={styles.container}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.surface}
        />

        <View style={styles.header}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={22} color={COLORS.text} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Ride details</Text>

          <View style={styles.headerRight} />
        </View>

        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconWrap}>
            <Icon
              name="document-text-outline"
              size={34}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.emptyTitle}>Ride not found</Text>

          <Text style={styles.emptyText}>
            We couldn't find the details for this ride. Please go back and try
            again.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.85}>
            <Text style={styles.primaryButtonText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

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

  const driverName =
    driverDetails?.driverProfile?.fullname ||
    ride?.driverId?.driverProfile?.fullname ||
    ride?.driverId?.fullname ||
    'Driver';

  const driverAvatar =
    driverDetails?.driverProfile?.avatar ||
    ride?.driverId?.driverProfile?.avatar ||
    null;

  const driverPhone =
    driverDetails?.phoneNumber ||
    ride?.driverId?.phoneNumber ||
    'Not available';

  const driverId =
    driverDetails?._id || ride?.driverId?._id || 'Not available';

  const pickupText =
    pickupLat !== undefined && pickupLng !== undefined
      ? `${pickupLat}, ${pickupLng}`
      : 'Pickup location unavailable';

  const destinationText =
    dropoffLat !== undefined && dropoffLng !== undefined
      ? `${dropoffLat}, ${dropoffLng}`
      : 'Destination unavailable';

  const statusColor = getStatusColor(status);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.surface}
      />

      <View style={styles.header}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}>
          <Icon name="arrow-back" size={22} color={COLORS.text} />
        </TouchableOpacity>

        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Ride details</Text>
          <Text style={styles.headerSubtitle}>Your trip summary</Text>
        </View>

        <View style={styles.headerRight}>
          <Icon name="receipt-outline" size={21} color={COLORS.primary} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Ride status */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroIconWrap}>
              <Icon
                name="car-sport"
                size={25}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.heroTitleWrap}>
              <Text style={styles.eyebrow}>RIDE STATUS</Text>
              <Text style={[styles.statusText, {color: statusColor}]}>
                {formatStatus(status)}
              </Text>
            </View>

            <View style={[styles.statusPill, {borderColor: statusColor}]}>
              <View
                style={[styles.statusDot, {backgroundColor: statusColor}]}
              />
              <Text style={[styles.statusPillText, {color: statusColor}]}>
                {formatStatus(status)}
              </Text>
            </View>
          </View>

          <View style={styles.heroDivider} />

          <View style={styles.heroMetaRow}>
            <View style={styles.heroMetaItem}>
              <Icon
                name="calendar-outline"
                size={16}
                color={COLORS.secondaryText}
              />
              <Text style={styles.heroMetaText}>
                {formatDate(createdAt)}
              </Text>
            </View>

            <View style={styles.metaDot} />

            <View style={styles.heroMetaItem}>
              <Icon
                name="time-outline"
                size={16}
                color={COLORS.secondaryText}
              />
              <Text style={styles.heroMetaText}>
                {formatTime(createdAt)}
              </Text>
            </View>
          </View>
        </View>

        {/* Pickup and destination */}
        <View style={styles.card}>
          <SectionHeading
            icon="navigate-outline"
            title="Trip route"
            subtitle="Pickup and destination"
          />

          <View style={styles.routeRow}>
            <View style={styles.routeRail}>
              <View style={styles.pickupDot}>
                <View style={styles.pickupDotInner} />
              </View>

              <View style={styles.routeLine} />

              <View style={styles.destinationDot}>
                <Icon name="flag" size={13} color={COLORS.surface} />
              </View>
            </View>

            <View style={styles.routeContent}>
              <View style={styles.routePoint}>
                <Text style={[styles.routeLabel, {color: COLORS.green}]}>
                  PICKUP LOCATION
                </Text>
                <Text selectable style={styles.routeValue}>
                  {pickupText}
                </Text>
              </View>

              <View style={styles.routePointDestination}>
                <Text style={[styles.routeLabel, {color: COLORS.red}]}>
                  DESTINATION
                </Text>
                <Text selectable style={styles.routeValue}>
                  {destinationText}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Fare and trip statistics */}
        <View style={styles.fareCard}>
          <View style={styles.fareCardHeader}>
            <View>
              <Text style={styles.fareEyebrow}>TOTAL FARE</Text>
              <Text style={styles.fareAmount}>
                {currency === 'INR' ? '₹' : `${currency} `}
                {typeof fareAmount === 'number'
                  ? fareAmount.toFixed(2)
                  : fareAmount || '0.00'}
              </Text>
            </View>

            <View style={styles.fareIconWrap}>
              <Icon
                name="wallet-outline"
                size={24}
                color={COLORS.primary}
              />
            </View>
          </View>

          <View style={styles.fareStats}>
            <View style={styles.fareStat}>
              <View style={styles.statIconWrap}>
                <Icon
                  name="speedometer-outline"
                  size={17}
                  color={COLORS.primary}
                />
              </View>

              <View>
                <Text style={styles.statLabel}>Distance</Text>
                <Text style={styles.statValue}>
                  {distance !== undefined && distance !== null
                    ? `${distance} km`
                    : 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.statSeparator} />

            <View style={styles.fareStat}>
              <View style={styles.statIconWrap}>
                <Icon
                  name="hourglass-outline"
                  size={17}
                  color={COLORS.primary}
                />
              </View>

              <View>
                <Text style={styles.statLabel}>Duration</Text>
                <Text style={styles.statValue}>
                  {duration !== undefined && duration !== null
                    ? `${duration} min`
                    : 'N/A'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Driver details */}
        <View style={styles.card}>
          <SectionHeading
            icon="person-circle-outline"
            title="Driver details"
            subtitle="Your assigned driver"
          />

          {driverLoading ? (
            <View style={styles.driverLoading}>
              <ActivityIndicator size="small" color={COLORS.primary} />
              <Text style={styles.loadingText}>
                Loading driver information...
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.driverHeader}>
                <View style={styles.driverAvatarContainer}>
                  {driverAvatar ? (
                    <Image
                      source={{uri: driverAvatar}}
                      style={styles.driverAvatarImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.driverAvatarFallback}>
                      <Icon
                        name="person"
                        size={31}
                        color={COLORS.primary}
                      />
                    </View>
                  )}
                </View>

                <View style={styles.driverTitleContainer}>
                  <Text style={styles.driverTitle}>{driverName}</Text>

                  <View style={styles.driverRoleRow}>
                    <Icon
                      name="shield-checkmark"
                      size={14}
                      color={COLORS.green}
                    />
                    <Text style={styles.driverSubtitle}>
                      Assigned driver
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.sectionDivider} />

              <InfoRow
                icon="call-outline"
                label="Phone number"
                value={driverPhone}
              />

              <InfoRow
                icon="person-outline"
                label="Driver ID"
                value={driverId}
                last
              />
            </>
          )}
        </View>

        {/* OTP */}
        <View style={styles.card}>
          <SectionHeading
            icon="shield-checkmark-outline"
            title="Ride verification"
            subtitle="Keep this code secure"
          />

          <View style={styles.otpPanel}>
            <View style={styles.otpIconWrap}>
              <Icon
                name="keypad-outline"
                size={23}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.otpTextWrap}>
              <Text style={styles.otpLabel}>YOUR RIDE OTP</Text>
              <Text selectable style={styles.otpValue}>
                {otp || 'N/A'}
              </Text>
            </View>

            <Icon
              name="lock-closed-outline"
              size={19}
              color={COLORS.muted}
            />
          </View>

          <View style={styles.otpNoteRow}>
            <Icon
              name="information-circle-outline"
              size={17}
              color={COLORS.secondaryText}
            />

            <Text style={styles.otpDescription}>
              Share this code with your driver only when required to verify
              your ride.
            </Text>
          </View>
        </View>

        {/* Ride information */}
        <View style={styles.card}>
          <SectionHeading
            icon="receipt-outline"
            title="Ride information"
            subtitle="Reference details"
          />

          <InfoRow
            icon="calendar-outline"
            label="Ride date"
            value={formatDate(createdAt)}
          />

          <InfoRow
            icon="time-outline"
            label="Ride time"
            value={formatTime(createdAt)}
          />

          <InfoRow
            icon="document-text-outline"
            label="Ride ID"
            value={ride?._id || 'N/A'}
            last
          />
        </View>

        <View style={styles.footerNote}>
          <Icon
            name="checkmark-circle-outline"
            size={16}
            color={COLORS.green}
          />
          <Text style={styles.footerNoteText}>
            Ride details at a glance
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    minHeight: 76,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  headerTitleWrap: {
    flex: 1,
    marginLeft: 13,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 3,
  },
  headerRight: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: {width: 0, height: 5},
    elevation: 2,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  heroTitleWrap: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    color: COLORS.secondaryText,
    marginBottom: 5,
  },
  statusText: {
    fontSize: 19,
    fontWeight: '800',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginLeft: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  heroDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  heroMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  heroMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heroMetaText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    fontWeight: '600',
  },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.muted,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 4},
    elevation: 2,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 19,
  },
  sectionHeadingIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sectionHeadingText: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.2,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 4,
  },
  routeRow: {
    flexDirection: 'row',
  },
  routeRail: {
    width: 28,
    alignItems: 'center',
    marginRight: 12,
  },
  pickupDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  pickupDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.green,
  },
  routeLine: {
    width: 2,
    height: 42,
    backgroundColor: COLORS.primary,
    marginVertical: 3,
  },
  destinationDot: {
    width: 22,
    height: 22,
    borderRadius: 8,
    backgroundColor: COLORS.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeContent: {
    flex: 1,
  },
  routePoint: {
    minHeight: 64,
    paddingBottom: 15,
  },
  routePointDestination: {
    paddingTop: 3,
  },
  routeLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.secondaryText,
    marginBottom: 7,
  },
  routeValue: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.text,
    fontWeight: '600',
  },
  fareCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 19,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.primary,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 4},
    elevation: 2,
  },
  fareCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 18,
  },
  fareEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.secondaryText,
    marginBottom: 7,
  },
  fareAmount: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.7,
    color: COLORS.primaryDark,
  },
  fareIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 17,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fareStats: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 16,
  },
  fareStat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
  },
  statSeparator: {
    width: 1,
    height: 34,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatarContainer: {
    width: 66,
    height: 66,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginRight: 14,
  },
  driverAvatarImage: {
    width: '100%',
    height: '100%',
  },
  driverAvatarFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primarySoft,
  },
  driverTitleContainer: {
    flex: 1,
  },
  driverTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  driverRoleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    gap: 5,
  },
  driverSubtitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    fontWeight: '600',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 17,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoRowLast: {
    marginBottom: 0,
  },
  infoIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.secondaryText,
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
  driverLoading: {
    minHeight: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginLeft: 10,
    fontSize: 13,
    color: COLORS.secondaryText,
  },
  otpPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  otpIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  otpTextWrap: {
    flex: 1,
  },
  otpLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.secondaryText,
    marginBottom: 5,
  },
  otpValue: {
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 5,
    color: COLORS.text,
  },
  otpNoteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 13,
    gap: 8,
  },
  otpDescription: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.secondaryText,
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 5,
  },
  footerNoteText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  emptyIconWrap: {
    width: 76,
    height: 76,
    borderRadius: 25,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.secondaryText,
    marginTop: 9,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingHorizontal: 28,
    paddingVertical: 13,
    marginTop: 22,
  },
  primaryButtonText: {
    color: COLORS.surface,
    fontSize: 14,
    fontWeight: '800',
  },
});

export default RideDetails;
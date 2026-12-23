import React, {
  useCallback,
  useContext,
  useState,
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';

import { ThemeContext } from '../Theme/ThemeContext';
import { getUserRideHistory } from '../api/rideApi';

const PastRides = ({ navigation }) => {
  // =====================================================
  // HOOKS
  // =====================================================

  const { theme } = useContext(ThemeContext);

  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // =====================================================
  // LOAD PAST RIDES
  // =====================================================

  const loadPastRides = useCallback(async () => {
    try {
      setLoading(true);

      console.log('Fetching user ride history...');

      const response = await getUserRideHistory({
        page: 1,
        limit: 10,
      });

      console.log(
        'PAST RIDES RESPONSE:',
        JSON.stringify(response, null, 2)
      );

      const rideData = response?.data?.rides || [];

      console.log('PAST RIDES COUNT:', rideData.length);

      setRides(rideData);
    } catch (error) {
      console.log(
        'PAST RIDES ERROR:',
        error?.response?.data ||
          error?.message ||
          error
      );

      setRides([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // =====================================================
  // LOAD WHEN SCREEN COMES INTO FOCUS
  // =====================================================

  useFocusEffect(
    useCallback(() => {
      loadPastRides();
    }, [loadPastRides])
  );

  // =====================================================
  // PULL TO REFRESH
  // =====================================================

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await loadPastRides();
    } catch (error) {
      console.log(
        'REFRESH ERROR:',
        error?.message || error
      );
    } finally {
      setRefreshing(false);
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
      return new Date(date).toLocaleDateString();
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
      return new Date(date).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return 'N/A';
    }
  };

  // =====================================================
  // FORMAT STATUS
  // =====================================================

  const getStatusText = status => {
    if (!status) {
      return 'Unknown';
    }

    return (
      status.charAt(0).toUpperCase() +
      status.slice(1)
    );
  };

  // =====================================================
  // STATUS COLOR
  // =====================================================

  const getStatusColor = status => {
    if (status === 'completed') {
      return '#16A34A';
    }

    if (status === 'cancelled') {
      return '#DC2626';
    }

    return theme.primary;
  };

  // =====================================================
  // LOCATION TEXT
  // =====================================================

  const getPickupText = ride => {
    if (ride?.pickup?.address) {
      return ride.pickup.address;
    }

    if (
      ride?.pickup?.lat !== undefined &&
      ride?.pickup?.lng !== undefined
    ) {
      return `${ride.pickup.lat}, ${ride.pickup.lng}`;
    }

    return 'Pickup location unavailable';
  };

  const getDropoffText = ride => {
    if (ride?.dropoff?.address) {
      return ride.dropoff.address;
    }

    if (
      ride?.dropoff?.lat !== undefined &&
      ride?.dropoff?.lng !== undefined
    ) {
      return `${ride.dropoff.lat}, ${ride.dropoff.lng}`;
    }

    return 'Destination unavailable';
  };

  // =====================================================
  // RIDE CARD
  // =====================================================

  const renderRide = ({ item }) => {
    const statusColor = getStatusColor(item?.status);

    return (
      <TouchableOpacity
        style={[
          styles.rideCard,
          {
            backgroundColor:
              theme.card || theme.background,
          },
        ]}
        activeOpacity={0.88}
        onPress={() => {
          navigation.navigate('RideDetails', {
            ride: item,
          });
        }}
      >
        {/* CARD HEADER */}

        <View style={styles.cardHeader}>
          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: statusColor,
                },
              ]}
            />

            <Text
              style={[
                styles.statusText,
                {
                  color: statusColor,
                },
              ]}
            >
              {getStatusText(item?.status)}
            </Text>
          </View>

          <View style={styles.dateContainer}>
            <Icon
              name="calendar-outline"
              size={14}
              color={
                theme.secondaryText ||
                '#777777'
              }
            />

            <Text
              style={[
                styles.dateText,
                {
                  color:
                    theme.secondaryText ||
                    '#777777',
                },
              ]}
            >
              {formatDate(item?.createdAt)}
            </Text>
          </View>
        </View>

        {/* TIME */}

        <View style={styles.timeRow}>
          <Icon
            name="time-outline"
            size={14}
            color={
              theme.secondaryText ||
              '#777777'
            }
          />

          <Text
            style={[
              styles.timeText,
              {
                color:
                  theme.secondaryText ||
                  '#777777',
              },
            ]}
          >
            {formatTime(item?.createdAt)}
          </Text>
        </View>

        {/* ROUTE */}

        <View style={styles.routeContainer}>
          {/* PICKUP */}

          <View style={styles.locationRow}>
            <View
              style={[
                styles.locationIcon,
                {
                  backgroundColor:
                    `${theme.primary}15`,
                },
              ]}
            >
              <Icon
                name="location"
                size={16}
                color={theme.primary}
              />
            </View>

            <View style={styles.locationContent}>
              <Text
                style={[
                  styles.locationLabel,
                  {
                    color:
                      theme.secondaryText ||
                      '#777777',
                  },
                ]}
              >
                PICKUP
              </Text>

              <Text
                style={[
                  styles.locationText,
                  {
                    color: theme.text,
                  },
                ]}
                numberOfLines={1}
              >
                {getPickupText(item)}
              </Text>
            </View>
          </View>

          {/* CONNECTOR */}

          <View
            style={[
              styles.routeLine,
              {
                backgroundColor:
                  `${theme.primary}35`,
              },
            ]}
          />

          {/* DESTINATION */}

          <View style={styles.locationRow}>
            <View
              style={[
                styles.locationIcon,
                {
                  backgroundColor:
                    `${theme.primary}15`,
                },
              ]}
            >
              <Icon
                name="flag"
                size={16}
                color={theme.primary}
              />
            </View>

            <View style={styles.locationContent}>
              <Text
                style={[
                  styles.locationLabel,
                  {
                    color:
                      theme.secondaryText ||
                      '#777777',
                  },
                ]}
              >
                DESTINATION
              </Text>

              <Text
                style={[
                  styles.locationText,
                  {
                    color: theme.text,
                  },
                ]}
                numberOfLines={1}
              >
                {getDropoffText(item)}
              </Text>
            </View>
          </View>
        </View>

        {/* DIVIDER */}

        <View
          style={[
            styles.divider,
            {
              backgroundColor:
                `${theme.text}12`,
            },
          ]}
        />

        {/* FOOTER */}

        <View style={styles.cardFooter}>
          <View>
            <Text
              style={[
                styles.footerLabel,
                {
                  color:
                    theme.secondaryText ||
                    '#777777',
                },
              ]}
            >
              FARE
            </Text>

            <Text
              style={[
                styles.fareText,
                {
                  color: theme.primary,
                },
              ]}
            >
              ₹{item?.fare?.amount ?? 0}
            </Text>
          </View>

          <View style={styles.distanceContainer}>
            <Icon
              name="speedometer-outline"
              size={17}
              color={theme.primary}
            />

            <View>
              <Text
                style={[
                  styles.footerLabel,
                  {
                    color:
                      theme.secondaryText ||
                      '#777777',
                  },
                ]}
              >
                DISTANCE
              </Text>

              <Text
                style={[
                  styles.distanceText,
                  {
                    color: theme.text,
                  },
                ]}
              >
                {item?.fare?.distance ?? 0} km
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.arrowButton,
              {
                backgroundColor:
                  `${theme.primary}12`,
              },
            ]}
          >
            <Icon
              name="chevron-forward"
              size={20}
              color={theme.primary}
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.7}
          onPress={() => {
           navigation.goBack();
          }}
        >
          <Icon
            name="arrow-back"
            size={23}
            color={theme.text}
          />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text
            style={[
              styles.headerTitle,
              {
                color: theme.text,
              },
            ]}
          >
            Past Rides
          </Text>

          <Text
            style={[
              styles.headerSubtitle,
              {
                color:
                  theme.secondaryText ||
                  '#777777',
              },
            ]}
          >
            Your ride history
          </Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      {/* CONTENT */}

      {loading && rides.length === 0 ? (
        <View style={styles.center}>
          <View
            style={[
              styles.loadingIcon,
              {
                backgroundColor:
                  `${theme.primary}12`,
              },
            ]}
          >
            <ActivityIndicator
              size="large"
              color={theme.primary}
            />
          </View>

          <Text
            style={[
              styles.loadingText,
              {
                color: theme.text,
              },
            ]}
          >
            Loading your rides...
          </Text>

          <Text
            style={[
              styles.loadingSubText,
              {
                color:
                  theme.secondaryText ||
                  '#777777',
              },
            ]}
          >
            Please wait a moment
          </Text>
        </View>
      ) : (
        <FlatList
          data={rides}
          keyExtractor={(item, index) => {
            if (item?._id) {
              return item._id.toString();
            }

            return index.toString();
          }}
          renderItem={renderRide}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.primary}
            />
          }
          contentContainerStyle={
            rides.length === 0
              ? styles.emptyContainer
              : styles.listContainer
          }
          ListHeaderComponent={
            rides.length > 0 ? (
              <View style={styles.listHeader}>
                <View>
                  <Text
                    style={[
                      styles.sectionTitle,
                      {
                        color: theme.text,
                      },
                    ]}
                  >
                    Recent rides
                  </Text>

                  <Text
                    style={[
                      styles.sectionSubtitle,
                      {
                        color:
                          theme.secondaryText ||
                          '#777777',
                      },
                    ]}
                  >
                    {rides.length} ride
                    {rides.length !== 1
                      ? 's'
                      : ''}{' '}
                    found
                  </Text>
                </View>

                <View
                  style={[
                    styles.countBadge,
                    {
                      backgroundColor:
                        `${theme.primary}15`,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.countText,
                      {
                        color: theme.primary,
                      },
                    ]}
                  >
                    {rides.length}
                  </Text>
                </View>
              </View>
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.emptyView}>
              <View
                style={[
                  styles.emptyIconContainer,
                  {
                    backgroundColor:
                      `${theme.primary}12`,
                  },
                ]}
              >
                <Icon
                  name="car-outline"
                  size={48}
                  color={theme.primary}
                />
              </View>

              <Text
                style={[
                  styles.emptyTitle,
                  {
                    color: theme.text,
                  },
                ]}
              >
                No Past Rides
              </Text>

              <Text
                style={[
                  styles.emptyText,
                  {
                    color:
                      theme.secondaryText ||
                      '#777777',
                  },
                ]}
              >
                Your completed and cancelled
                rides will appear here.
              </Text>

              <TouchableOpacity
                style={[
                  styles.emptyButton,
                  {
                    backgroundColor:
                      theme.primary,
                  },
                ]}
                activeOpacity={0.85}
                onPress={() => {
                 navigation.goBack();
                }}
              >
                <Text
                  style={[
                    styles.emptyButtonText,
                    {
                      color:
                        theme.buttonText ||
                        '#FFFFFF',
                    },
                  ]}
                >
                  Back to Activity
                </Text>

                <Icon
                  name="arrow-forward"
                  size={18}
                  color={
                    theme.buttonText ||
                    '#FFFFFF'
                  }
                />
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  );
};

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
  },

  // =====================================================
  // HEADER
  // =====================================================

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 18,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',

    // No gray border / shadow
    borderWidth: 0,
    backgroundColor: 'transparent',
    elevation: 0,
    shadowColor: 'transparent',
    shadowOpacity: 0,
    shadowRadius: 0,
  },

  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
  },

  headerSubtitle: {
    fontSize: 12,
    marginTop: 3,
  },

  headerSpacer: {
    width: 42,
  },

  // =====================================================
  // LIST
  // =====================================================

  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },

  sectionSubtitle: {
    fontSize: 12,
    marginTop: 3,
  },

  countBadge: {
    minWidth: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  countText: {
    fontSize: 13,
    fontWeight: '800',
  },

  // =====================================================
  // RIDE CARD
  // =====================================================

 rideCard: {
  padding: 17,
  marginBottom: 14,

  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.04,
  shadowRadius: 5,
  elevation: 2,
},

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 7,
  },

  statusText: {
    fontSize: 13,
    fontWeight: '800',
  },

  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  dateText: {
    fontSize: 11.5,
  },

  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    marginBottom: 16,
    gap: 5,
  },

  timeText: {
    fontSize: 11.5,
  },

  // =====================================================
  // ROUTE
  // =====================================================

  routeContainer: {
    paddingLeft: 2,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  locationIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  locationContent: {
    flex: 1,
    marginLeft: 11,
  },

  locationLabel: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 3,
  },

  locationText: {
    fontSize: 13,
    fontWeight: '500',
  },

  routeLine: {
    width: 1,
    height: 18,
    marginLeft: 16,
    marginVertical: 3,
  },

  // =====================================================
  // CARD FOOTER
  // =====================================================

  divider: {
    height: 1,
    marginTop: 17,
    marginBottom: 14,
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  footerLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginBottom: 3,
  },

  fareText: {
    fontSize: 17,
    fontWeight: '800',
  },

  distanceContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 30,
    gap: 8,
  },

  distanceText: {
    fontSize: 13,
    fontWeight: '600',
  },

  arrowButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // =====================================================
  // LOADING
  // =====================================================

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  loadingIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  loadingText: {
    fontSize: 15,
    fontWeight: '700',
  },

  loadingSubText: {
    fontSize: 12,
    marginTop: 5,
  },

  // =====================================================
  // EMPTY
  // =====================================================

  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 50,
  },

  emptyView: {
    alignItems: 'center',
  },

  emptyIconContainer: {
    width: 92,
    height: 92,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 21,
    fontWeight: '800',
  },

  emptyText: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 280,
  },

  emptyButton: {
    minHeight: 48,
    borderRadius: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    gap: 8,
  },

  emptyButtonText: {
    fontSize: 13.5,
    fontWeight: '800',
  },
});

export default PastRides;


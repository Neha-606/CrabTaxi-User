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
  // ALL HOOKS MUST STAY AT THE TOP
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

      /*
       * Expected backend response:
       *
       * {
       *   success: true,
       *   data: {
       *     rides: [],
       *     pagination: {}
       *   }
       * }
       *
       * Therefore:
       * response.data.rides
       */

      const rideData =
        response?.data?.rides || [];

      console.log(
        'PAST RIDES COUNT:',
        rideData.length
      );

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

  const formatDate = (date) => {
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

  const formatTime = (date) => {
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

  const getStatusText = (status) => {
    if (!status) {
      return 'Unknown';
    }

    return (
      status.charAt(0).toUpperCase() +
      status.slice(1)
    );
  };


  // =====================================================
  // GET STATUS COLOR
  // =====================================================

  const getStatusColor = (status) => {
    if (status === 'completed') {
      return '#16A34A';
    }

    if (status === 'cancelled') {
      return '#DC2626';
    }

    return theme.primary;
  };


  // =====================================================
  // GET LOCATION TEXT
  // =====================================================

  const getPickupText = (ride) => {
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


  const getDropoffText = (ride) => {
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
    const statusColor = getStatusColor(
      item?.status
    );

    return (
      <TouchableOpacity
        style={[
          styles.item,
          {
            borderColor: theme.primary,
            backgroundColor: theme.background,
          },
        ]}
        activeOpacity={0.8}
        onPress={() => {
          navigation.navigate('RideDetails', {
            ride: item,
          });
        }}
      >

        {/* LEFT SIDE */}

        <View style={styles.rideInfo}>

          {/* STATUS */}

          <View style={styles.statusRow}>

            <Text
              style={[
                styles.itemText,
                {
                  color: theme.text,
                },
              ]}
            >
              {getStatusText(item?.status)}
            </Text>

            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: statusColor,
                },
              ]}
            />

          </View>


          {/* DATE */}

          <Text
            style={[
              styles.dateText,
              {
                color: theme.text,
              },
            ]}
          >
            {formatDate(item?.createdAt)}
            {' • '}
            {formatTime(item?.createdAt)}
          </Text>


          {/* PICKUP */}

          <View style={styles.locationRow}>

            <Icon
              name="location"
              size={16}
              color={theme.primary}
            />

            <View style={styles.locationContent}>

              <Text
                style={[
                  styles.locationLabel,
                  {
                    color: theme.text,
                  },
                ]}
              >
                Pickup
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


          {/* DROPOFF */}

          <View style={styles.locationRow}>

            <Icon
              name="flag"
              size={16}
              color={theme.primary}
            />

            <View style={styles.locationContent}>

              <Text
                style={[
                  styles.locationLabel,
                  {
                    color: theme.text,
                  },
                ]}
              >
                Destination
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


          {/* FARE / DISTANCE */}

          <View style={styles.bottomRow}>

            <Text
              style={[
                styles.fareText,
                {
                  color: theme.primary,
                },
              ]}
            >
              Fare: ₹
              {item?.fare?.amount ?? 0}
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


        {/* RIGHT ARROW */}

        <Icon
          name="chevron-forward-outline"
          size={24}
          color={theme.primary}
        />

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

      {/* ================= HEADER ================= */}

      <TouchableOpacity
        style={styles.header}
        onPress={() => {
          navigation.navigate('Activity');
        }}
      >

        <Icon
          name="close"
          size={28}
          color={theme.primary}
          style={[
            styles.closeIcon,
            {
              borderColor: theme.primary,
            },
          ]}
        />

        <Text
          style={[
            styles.headerText,
            {
              color: theme.primary,
            },
          ]}
        >
          Past Rides
        </Text>

      </TouchableOpacity>


      {/* ================= LOADING ================= */}

      {loading && rides.length === 0 ? (

        <View style={styles.center}>

          <ActivityIndicator
            size="large"
            color={theme.primary}
          />

          <Text
            style={[
              styles.loadingText,
              {
                color: theme.text,
              },
            ]}
          >
            Loading past rides...
          </Text>

        </View>

      ) : (

        /* ================= RIDE LIST ================= */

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

          ListEmptyComponent={

            <View style={styles.emptyView}>

              <Icon
                name="car-outline"
                size={60}
                color={theme.primary}
              />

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
                    color: theme.text,
                  },
                ]}
              >
                Your completed and cancelled rides
                will appear here.
              </Text>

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
    paddingVertical: 40,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },

  closeIcon: {
    borderWidth: 2,
    padding: 4,
  },

  headerText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    marginRight: 32,
  },

  listContainer: {
    paddingBottom: 20,
  },

  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingVertical: 15,
    paddingHorizontal: 12,

    borderWidth: 2,
    borderRadius: 10,

    marginBottom: 20,
  },

  rideInfo: {
    flex: 1,
    paddingRight: 10,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },

  itemText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 5,
  },

  dateText: {
    fontSize: 13,
    marginBottom: 12,
    opacity: 0.7,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  locationContent: {
    flex: 1,
    marginLeft: 7,
  },

  locationLabel: {
    fontSize: 11,
    opacity: 0.6,
    marginBottom: 2,
  },

  locationText: {
    fontSize: 13,
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },

  fareText: {
    fontSize: 15,
    fontWeight: '700',
  },

  distanceText: {
    fontSize: 13,
    opacity: 0.7,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    marginTop: 10,
    fontSize: 14,
  },

  emptyView: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 15,
  },

  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.7,
  },

});

export default PastRides;
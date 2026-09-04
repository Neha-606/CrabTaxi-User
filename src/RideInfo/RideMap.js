
import React, {useEffect, useState, useRef} from 'react';

import {
  View,
  Text,
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import MapView, {
  Marker,
  PROVIDER_GOOGLE,
} from 'react-native-maps';

import MapViewDirections from 'react-native-maps-directions';

import {
  getNearbyDrivers,
  createRide,
} from '../api/rideApi';

const GOOGLE_MAPS_API_KEY =
  'AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic';

const RideMap = ({route, navigation}) => {
  const {
    pickup,
    destination,

    pickupLat,
    pickupLng,

    destinationLat,
    destinationLng,

    fare,
    distance,
    duration,

    // Vehicle category selected by user
    vehicleCategory,
  } = route.params;

  const [creatingRide, setCreatingRide] =
    useState(false);

  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const mapRef = useRef(null);

  // =====================================================
  // CONFIRM RIDE
  // =====================================================

  const handleConfirmRide = async () => {
    if (creatingRide) {
      return;
    }

    if (!vehicleCategory) {
      Alert.alert(
        'Vehicle Error',
        'Vehicle category is missing. Please select a vehicle again.',
      );
      return;
    }

    try {
      setCreatingRide(true);

      // =================================================
      // CREATE RIDE BODY
      // =================================================

      const rideData = {
        pickup: {
          lat: Number(pickupLat),
          lng: Number(pickupLng),
        },

        dropoff: {
          lat: Number(destinationLat),
          lng: Number(destinationLng),
        },

        // Required by backend
        vehicleCategory,
      };

      console.log(
        'CREATE RIDE BODY:',
        rideData,
      );

      const response = await createRide(
        rideData,
      );

      console.log(
        'CREATE RIDE RESPONSE:',
        response,
      );

      const rideId =
        response?.data?.ride?._id;

      if (!rideId) {
        Alert.alert(
          'Error',
          'Ride was created but ride ID was not received.',
        );
        return;
      }

      console.log(
        'RIDE CREATED:',
        rideId,
      );

      // =================================================
      // GO TO MATCHING DRIVER
      // =================================================

      navigation.replace(
        'MatchingDriver',
        {
          rideId,
        },
      );
    } catch (error) {
      console.log(
        'CREATE RIDE ERROR:',
        error?.response?.data ||
          error?.message ||
          error,
      );

      Alert.alert(
        'Error',
        error?.response?.data?.message ||
          error?.message ||
          'Failed to create ride',
      );
    } finally {
      setCreatingRide(false);
    }
  };

  // =====================================================
  // FETCH NEARBY DRIVERS
  // =====================================================

  useEffect(() => {
    if (
      pickupLat !== null &&
      pickupLng !== null &&
      vehicleCategory
    ) {
      fetchDrivers();
    }
  }, [
    pickupLat,
    pickupLng,
    vehicleCategory,
  ]);

  const fetchDrivers = async () => {
    try {
      setLoading(true);

      console.log(
        'FETCHING NEARBY DRIVERS:',
        pickupLat,
        pickupLng,
        vehicleCategory,
      );

      // IMPORTANT:
      // Backend now requires vehicleCategory
      const response =
        await getNearbyDrivers(
          pickupLat,
          pickupLng,
          vehicleCategory,
        );

      console.log(
        'NEARBY DRIVERS:',
        response,
      );

      setDrivers(
        response?.data?.drivers || [],
      );
    } catch (error) {
      console.log(
        'DRIVER ERROR:',
        error?.response?.data ||
          error?.message ||
          error,
      );

      Alert.alert(
        'Error',
        'Failed to fetch nearby drivers',
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOCATION CHECK
  // =====================================================

  if (
    pickupLat === null ||
    pickupLng === null
  ) {
    return (
      <View style={styles.center}>
        <Text>
          Waiting for location...
        </Text>
      </View>
    );
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
        />
      </View>
    );
  }

  // =====================================================
  // MAP
  // =====================================================

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: Number(pickupLat),
          longitude: Number(pickupLng),
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* =================================================
            PICKUP MARKER
        ================================================= */}

        <Marker
          coordinate={{
            latitude: Number(pickupLat),
            longitude: Number(pickupLng),
          }}
          title="Pickup"
          description="Pickup Location"
        />

        {/* =================================================
            DESTINATION MARKER
        ================================================= */}

        {destinationLat !== null &&
          destinationLng !== null && (
            <Marker
              coordinate={{
                latitude: Number(
                  destinationLat,
                ),
                longitude: Number(
                  destinationLng,
                ),
              }}
              title="Destination"
              description={destination}
              pinColor="green"
            />
          )}

        {/* =================================================
            ROUTE
        ================================================= */}

        {destinationLat !== null &&
          destinationLng !== null && (
            <MapViewDirections
              origin={{
                latitude: Number(pickupLat),
                longitude: Number(pickupLng),
              }}
              destination={{
                latitude: Number(
                  destinationLat,
                ),
                longitude: Number(
                  destinationLng,
                ),
              }}
              apikey={GOOGLE_MAPS_API_KEY}
              strokeWidth={5}
              strokeColor="blue"
              onReady={result => {
                console.log(
                  'ROUTE DISTANCE:',
                  result.distance,
                );

                console.log(
                  'ROUTE DURATION:',
                  result.duration,
                );

                mapRef.current?.fitToCoordinates(
                  result.coordinates,
                  {
                    edgePadding: {
                      top: 80,
                      right: 80,
                      bottom: 300,
                      left: 80,
                    },
                    animated: true,
                  },
                );
              }}
              onError={error => {
                console.log(
                  'DIRECTIONS ERROR:',
                  error,
                );
              }}
            />
          )}

        {/* =================================================
            NEARBY DRIVERS
        ================================================= */}

        {drivers.map(driver => {
          const lat = Number(
            driver?.location?.coordinates?.[1],
          );

          const lng = Number(
            driver?.location?.coordinates?.[0],
          );

          if (
            isNaN(lat) ||
            isNaN(lng)
          ) {
            return null;
          }

          return (
            <Marker
              key={driver?._id}
              coordinate={{
                latitude: lat,
                longitude: lng,
              }}
              title={
                driver?.fullname ||
                'Driver'
              }
            >
              <Image
                source={require('../assets/car.png')}
                style={{
                  width: 70,
                  height: 45,
                  resizeMode: 'contain',
                }}
              />
            </Marker>
          );
        })}
      </MapView>

      {/* =================================================
          RIDE INFORMATION CARD
      ================================================= */}

      <View style={styles.infoCard}>
        <Image
          source={require('../assets/car.png')}
          style={styles.carImage}
        />

        <Text style={styles.infoTitle}>
          Ride Details
        </Text>

        <Text style={styles.infoText}>
          Pickup: {pickup}
        </Text>

        <Text style={styles.infoText}>
          Dropoff: {destination}
        </Text>

        <Text style={styles.infoText}>
          Vehicle:{' '}
          {vehicleCategory ===
          'TWO_WHEELER'
            ? 'Bike'
            : vehicleCategory ===
              'SEDAN'
            ? 'Sedan'
            : vehicleCategory ===
              'SUV'
            ? 'SUV'
            : vehicleCategory ===
              'PREMIUM_SUV'
            ? 'Premium SUV'
            : vehicleCategory}
        </Text>

        <Text style={styles.infoText}>
          Distance: {distance} km
        </Text>

        <Text style={styles.infoText}>
          Duration: {duration} min
        </Text>

        <Text style={styles.fareText}>
          Fare: ₹{fare}
        </Text>

        <TouchableOpacity
          style={[
            styles.confirmBtn,
            {
              opacity: creatingRide
                ? 0.6
                : 1,
            },
          ]}
          onPress={
            handleConfirmRide
          }
          disabled={creatingRide}
        >
          <Text style={styles.confirmText}>
            {creatingRide
              ? 'Creating Ride...'
              : 'Confirm Ride'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RideMap;

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    flex: 1,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  infoCard: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    elevation: 6,
  },

  carImage: {
    width: 120,
    height: 70,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 10,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },

  infoText: {
    fontSize: 15,
    marginBottom: 5,
  },

  fareText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'green',
    marginTop: 10,
    textAlign: 'center',
  },

  confirmBtn: {
    marginTop: 15,
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  confirmText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});


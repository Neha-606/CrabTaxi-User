import React, { useEffect, useState, useRef } from 'react';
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

import { getCoordinates } from '../utils/distanceApi';

const GOOGLE_MAPS_API_KEY =
  'AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic';

const RideMap = ({ route, navigation }) => {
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
    vehicleCategory,
  } = route?.params || {};

  const [creatingRide, setCreatingRide] = useState(false);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const mapRef = useRef(null);

  // =====================================================
  // DEBUG - ROUTE PARAMETERS
  // =====================================================

  useEffect(() => {
    console.log('==========================================');
    console.log('RIDE MAP SCREEN LOADED');
    console.log('==========================================');

    console.log('PICKUP:', pickup);
    console.log('DESTINATION:', destination);

    console.log('PICKUP LAT:', pickupLat);
    console.log('PICKUP LNG:', pickupLng);

    console.log('DESTINATION LAT:', destinationLat);
    console.log('DESTINATION LNG:', destinationLng);

    console.log('FARE:', fare);
    console.log('DISTANCE:', distance);
    console.log('DURATION:', duration);

    console.log('VEHICLE CATEGORY:', vehicleCategory);

    console.log('==========================================');
  }, []);

  // =====================================================
  // HELPERS
  // =====================================================

  const isValidCoordinate = (lat, lng) => {
    const numericLat = Number(lat);
    const numericLng = Number(lng);

    return (
      Number.isFinite(numericLat) &&
      Number.isFinite(numericLng) &&
      numericLat >= -90 &&
      numericLat <= 90 &&
      numericLng >= -180 &&
      numericLng <= 180 &&
      !(numericLat === 0 && numericLng === 0)
    );
  };

  // =====================================================
  // CONFIRM RIDE
  // =====================================================

  const handleConfirmRide = async () => {
    if (creatingRide) {
      console.log('CREATE RIDE BLOCKED: Ride creation already in progress');
      return;
    }

    console.log('==========================================');
    console.log('CONFIRM RIDE CLICKED');
    console.log('==========================================');

    console.log('PICKUP TEXT:', pickup);
    console.log('DESTINATION TEXT:', destination);

    console.log('ORIGINAL PICKUP LAT:', pickupLat);
    console.log('ORIGINAL PICKUP LNG:', pickupLng);

    console.log('ORIGINAL DESTINATION LAT:', destinationLat);
    console.log('ORIGINAL DESTINATION LNG:', destinationLng);

    console.log('VEHICLE CATEGORY:', vehicleCategory);

    // =================================================
    // VEHICLE VALIDATION
    // =================================================

    if (!vehicleCategory) {
      console.log('ERROR: VEHICLE CATEGORY IS MISSING');

      Alert.alert(
        'Vehicle Error',
        'Vehicle category is missing. Please select a vehicle again.',
      );

      return;
    }

    // =================================================
    // PICKUP VALIDATION
    // =================================================

    if (!isValidCoordinate(pickupLat, pickupLng)) {
      console.log('INVALID PICKUP COORDINATES:', {
        pickupLat,
        pickupLng,
      });

      Alert.alert(
        'Pickup Error',
        'Pickup coordinates are invalid. Please select pickup location again.',
      );

      return;
    }

    // =================================================
    // DESTINATION COORDINATES
    // =================================================

    let finalDestinationLat = Number(destinationLat);
    let finalDestinationLng = Number(destinationLng);

    console.log('INITIAL DESTINATION COORDINATES:', {
      lat: finalDestinationLat,
      lng: finalDestinationLng,
    });

    // =================================================
    // FALLBACK GEOCODING
    // If destination coordinates are missing or 0,0
    // =================================================

    if (
      !isValidCoordinate(
        finalDestinationLat,
        finalDestinationLng,
      )
    ) {
      console.log(
        'DESTINATION COORDINATES INVALID OR 0,0'
      );

      console.log(
        'TRYING TO GET DESTINATION COORDINATES FROM ADDRESS:',
        destination
      );

      if (!destination?.trim()) {
        Alert.alert(
          'Destination Error',
          'Destination coordinates are invalid and destination address is missing.',
        );

        return;
      }

      try {
        const geocodedDestination =
          await getCoordinates(destination);

        console.log(
          'GEOCODED DESTINATION RESPONSE:',
          geocodedDestination
        );

        if (
          !geocodedDestination ||
          !isValidCoordinate(
            geocodedDestination.lat,
            geocodedDestination.lng
          )
        ) {
          console.log(
            'FAILED TO GET VALID DESTINATION COORDINATES'
          );

          Alert.alert(
            'Destination Error',
            `Could not find valid coordinates for ${destination}.`,
          );

          return;
        }

        finalDestinationLat =
          Number(geocodedDestination.lat);

        finalDestinationLng =
          Number(geocodedDestination.lng);

        console.log(
          'FALLBACK DESTINATION COORDINATES:',
          {
            lat: finalDestinationLat,
            lng: finalDestinationLng,
          }
        );
      } catch (error) {
        console.error(
          'DESTINATION GEOCODING ERROR:',
          error
        );

        Alert.alert(
          'Destination Error',
          'Unable to find destination coordinates.',
        );

        return;
      }
    }

    // =================================================
    // FINAL VALIDATION
    // =================================================

    if (
      !isValidCoordinate(
        finalDestinationLat,
        finalDestinationLng
      )
    ) {
      console.log(
        'FINAL DESTINATION VALIDATION FAILED:',
        {
          finalDestinationLat,
          finalDestinationLng,
        }
      );

      Alert.alert(
        'Destination Error',
        'Invalid destination coordinates.',
      );

      return;
    }

    try {
      setCreatingRide(true);

      console.log('==========================================');
      console.log('PREPARING CREATE RIDE REQUEST');
      console.log('==========================================');

      // =================================================
      // CREATE RIDE BODY
      // =================================================

      const rideData = {
        pickup: {
          lat: Number(pickupLat),
          lng: Number(pickupLng),
        },

        dropoff: {
          lat: Number(finalDestinationLat),
          lng: Number(finalDestinationLng),
        },

        vehicleCategory,
      };

      console.log(
        'CREATE RIDE BODY:',
        JSON.stringify(rideData, null, 2)
      );

      console.log(
        'FINAL PICKUP:',
        rideData.pickup
      );

      console.log(
        'FINAL DROPOFF:',
        rideData.dropoff
      );

      console.log(
        'FINAL VEHICLE CATEGORY:',
        rideData.vehicleCategory
      );

      // =================================================
      // EXTRA SAFETY CHECK
      // =================================================

      if (
        rideData.pickup.lat === 0 &&
        rideData.pickup.lng === 0
      ) {
        console.log(
          'ERROR: PICKUP IS 0,0'
        );

        throw new Error(
          'Pickup coordinates cannot be 0,0'
        );
      }

      if (
        rideData.dropoff.lat === 0 &&
        rideData.dropoff.lng === 0
      ) {
        console.log(
          'ERROR: DROPOFF IS 0,0'
        );

        throw new Error(
          'Destination coordinates cannot be 0,0'
        );
      }

      // =================================================
      // CREATE RIDE API
      // =================================================

      console.log(
        'CALLING createRide() API...'
      );

      const response = await createRide(
        rideData
      );

      console.log('==========================================');
      console.log('CREATE RIDE API RESPONSE');
      console.log('==========================================');

      console.log(
        JSON.stringify(
          response,
          null,
          2
        )
      );

      // =================================================
      // GET RIDE ID
      // =================================================

      const rideId =
        response?.data?.ride?._id;

      console.log(
        'EXTRACTED RIDE ID:',
        rideId
      );

      if (!rideId) {
        console.log(
          'ERROR: RIDE ID NOT RECEIVED'
        );

        Alert.alert(
          'Error',
          'Ride was created but ride ID was not received.'
        );

        return;
      }

      console.log(
        'RIDE CREATED SUCCESSFULLY:',
        rideId
      );

      // =================================================
      // CHECK NEARBY DRIVERS FROM CREATE RESPONSE
      // =================================================

      const nearbyDrivers =
        response?.data?.nearbyDrivers || [];

      console.log(
        'NEARBY DRIVERS FROM CREATE RIDE:',
        nearbyDrivers
      );

      console.log(
        'NEARBY DRIVER COUNT:',
        nearbyDrivers.length
      );

      // =================================================
      // GO TO MATCHING DRIVER
      // =================================================

      console.log(
        'NAVIGATING TO MATCHING DRIVER...'
      );

      navigation.replace(
        'MatchingDriver',
        {
          rideId,
        }
      );

    } catch (error) {
      console.error('==========================================');
      console.error('CREATE RIDE ERROR');
      console.error('==========================================');

      console.error(
        'ERROR OBJECT:',
        error
      );

      console.error(
        'ERROR RESPONSE:',
        error?.response
      );

      console.error(
        'ERROR RESPONSE DATA:',
        error?.response?.data
      );

      console.error(
        'ERROR MESSAGE:',
        error?.message
      );

      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to create ride';

      Alert.alert(
        'Error',
        message
      );

    } finally {
      setCreatingRide(false);

      console.log(
        'CREATE RIDE PROCESS FINISHED'
      );
    }
  };

  // =====================================================
  // FETCH NEARBY DRIVERS
  // =====================================================

  useEffect(() => {
    console.log('==========================================');
    console.log('NEARBY DRIVER useEffect');
    console.log('==========================================');

    console.log(
      'pickupLat:',
      pickupLat
    );

    console.log(
      'pickupLng:',
      pickupLng
    );

    console.log(
      'vehicleCategory:',
      vehicleCategory
    );

    if (
      pickupLat !== null &&
      pickupLat !== undefined &&
      pickupLng !== null &&
      pickupLng !== undefined &&
      vehicleCategory
    ) {
      console.log(
        'VALID DATA FOR NEARBY DRIVER SEARCH'
      );

      fetchDrivers();
    } else {
      console.log(
        'CANNOT FETCH NEARBY DRIVERS - REQUIRED DATA MISSING'
      );
    }
  }, [
    pickupLat,
    pickupLng,
    vehicleCategory,
  ]);

  // =====================================================
  // FETCH DRIVERS FUNCTION
  // =====================================================

  const fetchDrivers = async () => {
    try {
      setLoading(true);

      console.log('==========================================');
      console.log('FETCHING NEARBY DRIVERS');
      console.log('==========================================');

      console.log(
        'LAT:',
        pickupLat
      );

      console.log(
        'LNG:',
        pickupLng
      );

      console.log(
        'VEHICLE CATEGORY:',
        vehicleCategory
      );

      const response =
        await getNearbyDrivers(
          Number(pickupLat),
          Number(pickupLng),
          vehicleCategory,
        );

      console.log(
        'NEARBY DRIVER RAW RESPONSE:',
        JSON.stringify(
          response,
          null,
          2
        )
      );

      console.log(
        'NEARBY DRIVER RESPONSE DATA:',
        response?.data
      );

      console.log(
        'TOTAL DRIVERS:',
        response?.data?.totalDrivers
      );

      console.log(
        'DRIVERS:',
        response?.data?.drivers
      );

      const driverList =
        response?.data?.drivers || [];

      console.log(
        'FINAL DRIVER LIST:',
        driverList
      );

      console.log(
        'FINAL DRIVER COUNT:',
        driverList.length
      );

      setDrivers(driverList);

    } catch (error) {
      console.error('==========================================');
      console.error('NEARBY DRIVER ERROR');
      console.error('==========================================');

      console.error(
        'ERROR:',
        error
      );

      console.error(
        'ERROR RESPONSE:',
        error?.response
      );

      console.error(
        'ERROR RESPONSE DATA:',
        error?.response?.data
      );

      console.error(
        'ERROR MESSAGE:',
        error?.message
      );

      setDrivers([]);

      Alert.alert(
        'Error',
        'Failed to fetch nearby drivers',
      );

    } finally {
      setLoading(false);

      console.log(
        'NEARBY DRIVER SEARCH FINISHED'
      );
    }
  };

  // =====================================================
  // LOCATION CHECK
  // =====================================================

  if (
    pickupLat === null ||
    pickupLat === undefined ||
    pickupLng === null ||
    pickupLng === undefined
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

        <Text style={{ marginTop: 10 }}>
          Finding nearby drivers...
        </Text>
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

        {isValidCoordinate(
          destinationLat,
          destinationLng
        ) && (
          <Marker
            coordinate={{
              latitude: Number(destinationLat),
              longitude: Number(destinationLng),
            }}
            title="Destination"
            description={destination}
            pinColor="green"
          />
        )}

        {/* =================================================
            ROUTE
        ================================================= */}

        {isValidCoordinate(
          destinationLat,
          destinationLng
        ) && (
          <MapViewDirections
            origin={{
              latitude: Number(pickupLat),
              longitude: Number(pickupLng),
            }}
            destination={{
              latitude: Number(destinationLat),
              longitude: Number(destinationLng),
            }}
            apikey={GOOGLE_MAPS_API_KEY}
            strokeWidth={5}
            strokeColor="blue"
            onReady={result => {

              console.log(
                '=========================================='
              );

              console.log(
                'ROUTE READY'
              );

              console.log(
                'ROUTE DISTANCE:',
                result.distance
              );

              console.log(
                'ROUTE DURATION:',
                result.duration
              );

              console.log(
                'ROUTE COORDINATES:',
                result.coordinates
              );

              console.log(
                '=========================================='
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
              console.error(
                'DIRECTIONS ERROR:',
                error
              );
            }}
          />
        )}

        {/* =================================================
            NEARBY DRIVERS
        ================================================= */}

        {drivers.map(driver => {

          const lat = Number(
            driver?.location?.coordinates?.[1]
          );

          const lng = Number(
            driver?.location?.coordinates?.[0]
          );

          console.log(
            'DRIVER MARKER:',
            {
              id: driver?._id,
              name: driver?.fullname,
              lat,
              lng,
            }
          );

          if (
            !Number.isFinite(lat) ||
            !Number.isFinite(lng)
          ) {
            console.log(
              'INVALID DRIVER LOCATION:',
              driver
            );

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
          {vehicleCategory === 'TWO_WHEELER'
            ? 'Bike'
            : vehicleCategory === 'SEDAN'
              ? 'Sedan'
              : vehicleCategory === 'SUV'
                ? 'SUV'
                : vehicleCategory === 'PREMIUM_SUV'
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
              opacity: creatingRide ? 0.6 : 1,
            },
          ]}
          onPress={handleConfirmRide}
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
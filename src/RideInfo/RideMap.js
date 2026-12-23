import React, {useEffect, useState, useRef, useContext} from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import Icon from 'react-native-vector-icons/Ionicons';

import {ThemeContext} from '../Theme/ThemeContext';
import {getNearbyDrivers, createRide} from '../api/rideApi';
import {getCoordinates} from '../utils/distanceApi';

const GOOGLE_MAPS_API_KEY = 'AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic';

const VEHICLE_META = {
  TWO_WHEELER: {name: 'Bike', icon: 'bicycle-outline'},
  SEDAN: {name: 'Sedan', icon: 'car-outline'},
  SUV: {name: 'SUV', icon: 'car-sport-outline'},
  PREMIUM_SUV: {name: 'Premium SUV', icon: 'diamond-outline'},
};

const RideMap = ({route, navigation}) => {
  const {theme} = useContext(ThemeContext);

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
    console.log('RIDE MAP SCREEN LOADED');
    console.log('PICKUP:', pickup);
    console.log('DESTINATION:', destination);
    console.log('PICKUP LAT/LNG:', pickupLat, pickupLng);
    console.log('DESTINATION LAT/LNG:', destinationLat, destinationLng);
    console.log('FARE:', fare);
    console.log('DISTANCE:', distance);
    console.log('DURATION:', duration);
    console.log('VEHICLE CATEGORY:', vehicleCategory);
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

    console.log('CONFIRM RIDE CLICKED');
    console.log('PICKUP TEXT:', pickup);
    console.log('DESTINATION TEXT:', destination);
    console.log('ORIGINAL PICKUP LAT/LNG:', pickupLat, pickupLng);
    console.log('ORIGINAL DESTINATION LAT/LNG:', destinationLat, destinationLng);
    console.log('VEHICLE CATEGORY:', vehicleCategory);

    // VEHICLE VALIDATION
    if (!vehicleCategory) {
      console.log('ERROR: VEHICLE CATEGORY IS MISSING');

      Alert.alert(
        'Vehicle Error',
        'Vehicle category is missing. Please select a vehicle again.',
      );

      return;
    }

    // PICKUP VALIDATION
    if (!isValidCoordinate(pickupLat, pickupLng)) {
      console.log('INVALID PICKUP COORDINATES:', {pickupLat, pickupLng});

      Alert.alert(
        'Pickup Error',
        'Pickup coordinates are invalid. Please select pickup location again.',
      );

      return;
    }

    // DESTINATION COORDINATES
    let finalDestinationLat = Number(destinationLat);
    let finalDestinationLng = Number(destinationLng);

    console.log('INITIAL DESTINATION COORDINATES:', {
      lat: finalDestinationLat,
      lng: finalDestinationLng,
    });

    // FALLBACK GEOCODING (if destination coordinates are missing or 0,0)
    if (!isValidCoordinate(finalDestinationLat, finalDestinationLng)) {
      console.log('DESTINATION COORDINATES INVALID OR 0,0');
      console.log(
        'TRYING TO GET DESTINATION COORDINATES FROM ADDRESS:',
        destination,
      );

      if (!destination?.trim()) {
        Alert.alert(
          'Destination Error',
          'Destination coordinates are invalid and destination address is missing.',
        );

        return;
      }

      try {
        const geocodedDestination = await getCoordinates(destination);

        console.log('GEOCODED DESTINATION RESPONSE:', geocodedDestination);

        if (
          !geocodedDestination ||
          !isValidCoordinate(geocodedDestination.lat, geocodedDestination.lng)
        ) {
          console.log('FAILED TO GET VALID DESTINATION COORDINATES');

          Alert.alert(
            'Destination Error',
            `Could not find valid coordinates for ${destination}.`,
          );

          return;
        }

        finalDestinationLat = Number(geocodedDestination.lat);
        finalDestinationLng = Number(geocodedDestination.lng);

        console.log('FALLBACK DESTINATION COORDINATES:', {
          lat: finalDestinationLat,
          lng: finalDestinationLng,
        });
      } catch (error) {
        console.error('DESTINATION GEOCODING ERROR:', error);

        Alert.alert('Destination Error', 'Unable to find destination coordinates.');

        return;
      }
    }

    // FINAL VALIDATION
    if (!isValidCoordinate(finalDestinationLat, finalDestinationLng)) {
      console.log('FINAL DESTINATION VALIDATION FAILED:', {
        finalDestinationLat,
        finalDestinationLng,
      });

      Alert.alert('Destination Error', 'Invalid destination coordinates.');

      return;
    }

    try {
      setCreatingRide(true);

      console.log('PREPARING CREATE RIDE REQUEST');

      // CREATE RIDE BODY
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

      console.log('CREATE RIDE BODY:', JSON.stringify(rideData, null, 2));
      console.log('FINAL PICKUP:', rideData.pickup);
      console.log('FINAL DROPOFF:', rideData.dropoff);
      console.log('FINAL VEHICLE CATEGORY:', rideData.vehicleCategory);

      // EXTRA SAFETY CHECK
      if (rideData.pickup.lat === 0 && rideData.pickup.lng === 0) {
        console.log('ERROR: PICKUP IS 0,0');

        throw new Error('Pickup coordinates cannot be 0,0');
      }

      if (rideData.dropoff.lat === 0 && rideData.dropoff.lng === 0) {
        console.log('ERROR: DROPOFF IS 0,0');

        throw new Error('Destination coordinates cannot be 0,0');
      }

      // CREATE RIDE API
      console.log('CALLING createRide() API...');

      const response = await createRide(rideData);

      console.log('CREATE RIDE API RESPONSE');
      console.log(JSON.stringify(response, null, 2));

      // GET RIDE ID
      const rideId = response?.data?.ride?._id;

      console.log('EXTRACTED RIDE ID:', rideId);

      if (!rideId) {
        console.log('ERROR: RIDE ID NOT RECEIVED');

        Alert.alert('Error', 'Ride was created but ride ID was not received.');

        return;
      }

      console.log('RIDE CREATED SUCCESSFULLY:', rideId);

      // CHECK NEARBY DRIVERS FROM CREATE RESPONSE
      const nearbyDrivers = response?.data?.nearbyDrivers || [];

      console.log('NEARBY DRIVERS FROM CREATE RIDE:', nearbyDrivers);
      console.log('NEARBY DRIVER COUNT:', nearbyDrivers.length);

      // GO TO MATCHING DRIVER
      console.log('NAVIGATING TO MATCHING DRIVER...');

      navigation.replace('MatchingDriver', {
        rideId,
      });
    } catch (error) {
      console.error('CREATE RIDE ERROR');
      console.error('ERROR OBJECT:', error);
      console.error('ERROR RESPONSE:', error?.response);
      console.error('ERROR RESPONSE DATA:', error?.response?.data);
      console.error('ERROR MESSAGE:', error?.message);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to create ride';

      Alert.alert('Error', message);
    } finally {
      setCreatingRide(false);

      console.log('CREATE RIDE PROCESS FINISHED');
    }
  };

  // =====================================================
  // FETCH NEARBY DRIVERS
  // =====================================================

  useEffect(() => {
    console.log('NEARBY DRIVER useEffect');
    console.log('pickupLat:', pickupLat);
    console.log('pickupLng:', pickupLng);
    console.log('vehicleCategory:', vehicleCategory);

    if (
      pickupLat !== null &&
      pickupLat !== undefined &&
      pickupLng !== null &&
      pickupLng !== undefined &&
      vehicleCategory
    ) {
      console.log('VALID DATA FOR NEARBY DRIVER SEARCH');

      fetchDrivers();
    } else {
      console.log('CANNOT FETCH NEARBY DRIVERS - REQUIRED DATA MISSING');
    }
  }, [pickupLat, pickupLng, vehicleCategory]);

  // =====================================================
  // FETCH DRIVERS FUNCTION
  // =====================================================

  const fetchDrivers = async () => {
    try {
      setLoading(true);

      console.log('FETCHING NEARBY DRIVERS');
      console.log('LAT:', pickupLat);
      console.log('LNG:', pickupLng);
      console.log('VEHICLE CATEGORY:', vehicleCategory);

      const response = await getNearbyDrivers(
        Number(pickupLat),
        Number(pickupLng),
        vehicleCategory,
      );

      console.log('NEARBY DRIVER RAW RESPONSE:', JSON.stringify(response, null, 2));
      console.log('NEARBY DRIVER RESPONSE DATA:', response?.data);
      console.log('TOTAL DRIVERS:', response?.data?.totalDrivers);
      console.log('DRIVERS:', response?.data?.drivers);

      const driverList = response?.data?.drivers || [];

      console.log('FINAL DRIVER LIST:', driverList);
      console.log('FINAL DRIVER COUNT:', driverList.length);

      setDrivers(driverList);
    } catch (error) {
      console.error('NEARBY DRIVER ERROR');
      console.error('ERROR:', error);
      console.error('ERROR RESPONSE:', error?.response);
      console.error('ERROR RESPONSE DATA:', error?.response?.data);
      console.error('ERROR MESSAGE:', error?.message);

      setDrivers([]);

      Alert.alert('Error', 'Failed to fetch nearby drivers');
    } finally {
      setLoading(false);

      console.log('NEARBY DRIVER SEARCH FINISHED');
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
      <View style={[styles.center, {backgroundColor: theme.background}]}>
        <Icon name="location-outline" size={44} color={theme.primary} />
        <Text style={[styles.centerText, {color: theme.text}]}>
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
      <View style={[styles.center, {backgroundColor: theme.background}]}>
        <ActivityIndicator size="large" color={theme.primary} />

        <Text style={[styles.centerText, {color: theme.text}]}>
          Finding nearby drivers...
        </Text>
      </View>
    );
  }

  // =====================================================
  // MAP
  // =====================================================

  const vehicleMeta = VEHICLE_META[vehicleCategory] || {
    name: vehicleCategory,
    icon: 'car-outline',
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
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
        {/* PICKUP MARKER */}

        <Marker
          coordinate={{
            latitude: Number(pickupLat),
            longitude: Number(pickupLng),
          }}
          title="Pickup"
          description="Pickup Location"
        />

        {/* DESTINATION MARKER */}

        {isValidCoordinate(destinationLat, destinationLng) && (
          <Marker
            coordinate={{
              latitude: Number(destinationLat),
              longitude: Number(destinationLng),
            }}
            title="Destination"
            description={destination}
            pinColor={theme.primary}
          />
        )}

        {/* ROUTE */}

        {isValidCoordinate(destinationLat, destinationLng) && (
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
            strokeColor={theme.primary}
            onReady={result => {
              console.log('ROUTE READY');
              console.log('ROUTE DISTANCE:', result.distance);
              console.log('ROUTE DURATION:', result.duration);
              console.log('ROUTE COORDINATES:', result.coordinates);

              mapRef.current?.fitToCoordinates(result.coordinates, {
                edgePadding: {
                  top: 120,
                  right: 80,
                  bottom: 380,
                  left: 80,
                },
                animated: true,
              });
            }}
            onError={error => {
              console.error('DIRECTIONS ERROR:', error);
            }}
          />
        )}

        {/* NEARBY DRIVERS */}

        {drivers.map(driver => {
          const lat = Number(driver?.location?.coordinates?.[1]);
          const lng = Number(driver?.location?.coordinates?.[0]);

          console.log('DRIVER MARKER:', {
            id: driver?._id,
            name: driver?.fullname,
            lat,
            lng,
          });

          if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            console.log('INVALID DRIVER LOCATION:', driver);

            return null;
          }

          return (
            <Marker
              key={driver?._id}
              coordinate={{
                latitude: lat,
                longitude: lng,
              }}
              title={driver?.fullname || 'Driver'}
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

      {/* BACK BUTTON */}

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.goBack()}
        style={[
          styles.backButton,
          {backgroundColor: theme.background, borderColor: theme.primary},
        ]}
      >
        <Icon name="arrow-back" size={24} color={theme.primary} />
      </TouchableOpacity>

      {/* NEARBY DRIVERS BADGE */}

      <View
        style={[
          styles.driversBadge,
          {backgroundColor: theme.background, borderColor: theme.primary},
        ]}
      >
        <Icon name="car-outline" size={16} color={theme.primary} />
        <Text style={[styles.driversBadgeText, {color: theme.text}]}>
          {drivers.length} nearby
        </Text>
      </View>

      {/* RIDE INFORMATION SHEET */}

      <View
        style={[
          styles.sheet,
          {backgroundColor: theme.background, borderColor: '#ddd'},
        ]}
      >
        <View style={styles.handle} />

        {/* Vehicle + Fare */}

        <View style={styles.vehicleRow}>
          <View
            style={[styles.vehicleIcon, {backgroundColor: theme.primary}]}
          >
            <Icon name={vehicleMeta.icon} size={28} color={theme.text} />
          </View>

          <View style={styles.vehicleInfo}>
            <Text style={[styles.vehicleName, {color: theme.text}]}>
              {vehicleMeta.name}
            </Text>

            <View style={styles.statsRow}>
              <Icon name="navigate-outline" size={13} color={theme.primary} />
              <Text style={[styles.statText, {color: theme.text}]}>
                {distance} km
              </Text>

              <Icon
                name="time-outline"
                size={13}
                color={theme.primary}
                style={styles.statGap}
              />
              <Text style={[styles.statText, {color: theme.text}]}>
                {duration} min
              </Text>
            </View>
          </View>

          <Text style={[styles.fareText, {color: theme.text}]}>₹{fare}</Text>
        </View>

        <View style={styles.divider} />

        {/* Route */}

        <View style={styles.routeRow}>
          <View style={styles.timeline}>
            <View style={[styles.dot, {borderColor: theme.primary}]}>
              <View
                style={[styles.dotInner, {backgroundColor: theme.primary}]}
              />
            </View>

            <View style={[styles.timelineLine, {borderColor: theme.primary}]} />

            <Icon name="flag" size={18} color={theme.primary} />
          </View>

          <View style={styles.routeText}>
            <View style={styles.routeBlock}>
              <Text style={[styles.routeLabel, {color: theme.text}]}>
                Pickup
              </Text>
              <Text
                style={[styles.routeValue, {color: theme.text}]}
                numberOfLines={1}
              >
                {pickup}
              </Text>
            </View>

            <View style={styles.routeBlock}>
              <Text style={[styles.routeLabel, {color: theme.text}]}>
                Dropoff
              </Text>
              <Text
                style={[styles.routeValue, {color: theme.text}]}
                numberOfLines={1}
              >
                {destination}
              </Text>
            </View>
          </View>
        </View>

        {/* Confirm */}

        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.confirmBtn,
            {
              backgroundColor: theme.primary,
              opacity: creatingRide ? 0.7 : 1,
            },
          ]}
          onPress={handleConfirmRide}
          disabled={creatingRide}
        >
          {creatingRide ? (
            <View style={styles.btnRow}>
              <ActivityIndicator size="small" color={theme.text} />
              <Text style={[styles.confirmText, {color: theme.text}]}>
                Creating Ride...
              </Text>
            </View>
          ) : (
            <View style={styles.btnRow}>
              <Text style={[styles.confirmText, {color: theme.text}]}>
                Confirm Ride
              </Text>
              <Icon name="arrow-forward" size={20} color={theme.text} />
            </View>
          )}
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

  centerText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
  },

  // Floating controls

  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  driversBadge: {
    position: 'absolute',
    top: 56,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },

  driversBadgeText: {
    fontSize: 13,
    fontWeight: '700',
  },

  // Bottom sheet

  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
  },

  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#ddd',
    marginBottom: 16,
  },

  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  vehicleIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  vehicleInfo: {
    flex: 1,
  },

  vehicleName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  statGap: {
    marginLeft: 8,
  },

  statText: {
    fontSize: 13,
    opacity: 0.7,
  },

  fareText: {
    fontSize: 24,
    fontWeight: '800',
  },

  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 16,
  },

  // Route

  routeRow: {
    flexDirection: 'row',
  },

  timeline: {
    width: 22,
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 6,
  },

  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dotInner: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  timelineLine: {
    flex: 1,
    borderLeftWidth: 2,
    borderStyle: 'dashed',
    marginVertical: 4,
    opacity: 0.5,
  },

  routeText: {
    flex: 1,
    marginLeft: 10,
  },

  routeBlock: {
    minHeight: 50,
    justifyContent: 'center',
  },

  routeLabel: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.55,
    marginBottom: 2,
  },

  routeValue: {
    fontSize: 15,
    fontWeight: '600',
  },

  // Button

  confirmBtn: {
    marginTop: 18,
    minHeight: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  confirmText: {
    fontSize: 18,
    fontWeight: '700',
  },
});
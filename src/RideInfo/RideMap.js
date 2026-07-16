import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  TouchableOpacity
} from "react-native";

import MapView, {
  Marker,
  PROVIDER_GOOGLE,
} from "react-native-maps";

import MapViewDirections from "react-native-maps-directions";

import { getNearbyDrivers , createRide} from "../api/rideApi";

const GOOGLE_MAPS_API_KEY =
  "AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic";

const RideMap = ({ route ,navigation }) => {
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
  } = route.params;

const [creatingRide, setCreatingRide] =
  useState(false);

const handleConfirmRide = async () => {
  try {
    setCreatingRide(true);

    const rideData = {
      pickup: {
        lat: Number(pickupLat),
        lng: Number(pickupLng),
      },

      dropoff: {
        lat: Number(destinationLat),
        lng: Number(destinationLng),
      },
    };

    // console.log("CREATE BODY:", rideData);

    const response = await createRide(
      rideData
    );

    // console.log(
    //   "CREATE RESPONSE:",
    //   response
    // );

   const rideId = response?.data?.ride?._id;

navigation.replace("MatchingDriver", {
  rideId,
});

  } catch (error) {
    // console.log(
    //   "CREATE RIDE ERROR:",
    //   error.response?.data ||
    //     error.message
    // );

    Alert.alert(
      "Error",
      error.response?.data?.message ||
        "Failed to create ride"
    );
  } finally {
    setCreatingRide(false);
  }
};
  
  const mapRef = useRef(null);

  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (pickupLat && pickupLng) {
      fetchDrivers();
    }
  }, []);

  const fetchDrivers = async () => {
    try {
      const response = await getNearbyDrivers(
        pickupLat,
        pickupLng
      );

      // console.log(
      //   "NEARBY DRIVERS:",
      //   response
      // );

      setDrivers(
        response?.data?.drivers || []
      );
    } catch (error) {
      // console.log(
      //   "DRIVER ERROR:",
      //   error.response?.data ||
      //     error.message
      // );

      Alert.alert(
        "Error",
        "Failed to fetch nearby drivers"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!pickupLat || !pickupLng) {
    return (
      <View style={styles.center}>
        <Text>
          Waiting for location...
        </Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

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
        {/* Pickup Marker */}
        <Marker
          coordinate={{
            latitude: Number(pickupLat),
            longitude: Number(pickupLng),
          }}
          title="Pickup"
          description="Pickup Location"
        />

        {/* Destination Marker */}
        {destinationLat &&
          destinationLng && (
            <Marker
              coordinate={{
                latitude: Number(
                  destinationLat
                ),
                longitude: Number(
                  destinationLng
                ),
              }}
              title="Destination"
              description={
                destination
              }
              pinColor="green"
            />
          )}

        {/* Route */}
        {destinationLat &&
          destinationLng && (
            <MapViewDirections
              origin={{
                latitude: Number(
                  pickupLat
                ),
                longitude: Number(
                  pickupLng
                ),
              }}
              destination={{
                latitude: Number(
                  destinationLat
                ),
                longitude: Number(
                  destinationLng
                ),
              }}
              apikey={
                GOOGLE_MAPS_API_KEY
              }
              strokeWidth={5}
              strokeColor="blue"
              onReady={(result) => {
                // console.log(
                //   "Distance:",
                //   result.distance,
                //   "km"
                // );

                // console.log(
                //   "Duration:",
                //   result.duration,
                //   "mins"
                // );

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
                  }
                );
              }}
              onError={(error) => {
                // console.log(
                //   "DIRECTIONS ERROR:",
                //   error
                // );
              }}
            />
          )}

        {/* Nearby Drivers */}
        {drivers.map((driver) => {
          const lat = Number(
            driver?.location
              ?.coordinates?.[1]
          );

          const lng = Number(
            driver?.location
              ?.coordinates?.[0]
          );

          if (
            isNaN(lat) ||
            isNaN(lng)
          ) {
            return null;
          }

          return (
            <Marker
              key={driver._id}
              coordinate={{
                latitude: lat,
                longitude: lng,
              }}
              title={
                driver.fullname
              }
            >
              <Image
                source={require("../assets/car.png")}
                style={{
                  width: 70,
                  height: 45,
                  resizeMode:
                    "contain",
                }}
              />
            </Marker>
          );
        })}
      </MapView>

      {/* Ride Information Card */}
      <View style={styles.infoCard}>
        <Image
          source={require("../assets/car.png")}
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
          Distance: {distance} km
        </Text>

        <Text style={styles.infoText}>
          Duration: {duration} min
        </Text>

        <Text style={styles.fareText}>
          Fare: ₹{fare}
        </Text>

        <TouchableOpacity
  style={styles.confirmBtn}
  onPress={handleConfirmRide}
  disabled={creatingRide}
>
  <Text style={styles.confirmText}>
    {creatingRide
      ? "Creating Ride..."
      : "Confirm Ride"}
  </Text>
</TouchableOpacity>
      </View>
    </View>
  );
};

export default RideMap;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    flex: 1,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  infoCard: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    elevation: 6,
  },

  carImage: {
    width: 120,
    height: 70,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 10,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },

  infoText: {
    fontSize: 15,
    marginBottom: 5,
  },

  fareText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "green",
    marginTop: 10,
    textAlign: "center",
  },

  confirmBtn: {
  marginTop: 15,
  backgroundColor: "#000",
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: "center",
},

confirmText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},
});


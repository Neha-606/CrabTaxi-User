// import React, { useState, useEffect, useContext } from 'react';
// import {
//   View,
//   ScrollView,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   PermissionsAndroid,
//   Platform,
//   Alert,
// } from 'react-native';

// import Geolocation from '@react-native-community/geolocation';
// import Icon from 'react-native-vector-icons/Ionicons';

// import { ThemeContext } from '../Theme/ThemeContext';

// import { calculateFare } from '../api/rideApi';

// import { getDistance } from '../utils/distanceApi';

// import { AuthContext } from '../context/AuthContext';
// import socket from '../utils/socket';

// const PlanRide = ({ navigation }) => {
//   const { theme } = useContext(ThemeContext);
//   const { user } = useContext(AuthContext);
//   // console.log('USER DATA:', user);

//   const [pickup, setPickup] = useState('');
//   const [destination, setDestination] = useState('');

//   const [pickupLat, setPickupLat] = useState(null);
//   const [pickupLng, setPickupLng] = useState(null);

//   const [pickupError, setPickupError] = useState('');
//   const [destinationError, setDestinationError] = useState('');

//   useEffect(() => {
//     const registerUser = () => {
//       if (user?._id) {
//         // console.log('SOCKET CONNECTED:', socket.id);

//         // console.log('EMITTING registerUser:', user._id);

//         // socket.emit('registerUser', {
//         //   userId: user._id,
//         // });
//         socket.emit('user-online', user._id);
//       } else {
//         // console.log('USER NOT AVAILABLE');
//       }
//     };

//     if (socket.connected) {
//       registerUser();
//     } else {
//       socket.connect();

//       socket.on('connect', registerUser);
//     }

//     return () => {
//       socket.off('connect', registerUser);
//     };
//   }, [user]);

//   // Location Permission
//   const requestLocationPermission = async () => {
//     if (Platform.OS === 'android') {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//       );

//       return granted === PermissionsAndroid.RESULTS.GRANTED;
//     }

//     return true;
//   };

//   // Get Current Location
//   useEffect(() => {
//     const getLocation = async () => {
//       const granted = await requestLocationPermission();

//       if (!granted) {
//         Alert.alert('Permission Denied', 'Location permission required');
//         return;
//       }

//       Geolocation.getCurrentPosition(
//         async position => {
//           const lat = position.coords.latitude;
//           const lng = position.coords.longitude;

//           // console.log('LAT:', lat);
//           // console.log('LNG:', lng);

//           setPickupLat(lat);
//           setPickupLng(lng);

//           try {
//             const response = await fetch(
//               `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic`,
//             );
//             const data = await response.json();

//             // console.log('GEOCODE RESPONSE:', data);

//             if (data.results && data.results.length > 0) {
//               const address = data.results[0].formatted_address;

//               setPickup(address);
//             } else {
//               setPickup(`${lat}, ${lng}`);
//             }
//           } catch (error) {
//             console.log('Geocode Error:', error);
//             setPickup(`${lat}, ${lng}`);
//           }
//         },

//         error => {
//           // console.log('LOCATION ERROR:', error);

//           Alert.alert('Location Error', error.message);
//         },

//         {
//           enableHighAccuracy: false,
//           timeout: 60000,
//           maximumAge: 10000,
//         },
//       );
//     };

//     getLocation();
//   }, []);

//   const handleRideDetails = async () => {
//     try {
//       if (!destination.trim()) {
//         setDestinationError('Destination is required');
//         return;
//       }

//       if (!pickupLat || !pickupLng) {
//         Alert.alert('Location Error', 'Current location not available');
//         return;
//       }

//       const distanceData = await getDistance(pickupLat, pickupLng, destination);

//       if (!distanceData) {
//         Alert.alert('Error', 'Unable to find destination coordinates');
//         return;
//       }

//       const rideData = {
//         pickup: {
//           lat: pickupLat,
//           lng: pickupLng,
//         },

//         dropoff: {
//           lat: distanceData.destinationLat,
//           lng: distanceData.destinationLng,
//         },
//       };

//       // console.log('RIDE DATA:', rideData);

//       const response = await calculateFare(rideData);

//       // console.log('FARE RESPONSE:', response);

//       navigation.navigate('RideMap', {
//         pickup,
//         destination,

//         pickupLat,
//         pickupLng,

//         destinationLat: distanceData.destinationLat,

//         destinationLng: distanceData.destinationLng,

//         fare: response.data.fare,
//         distance: response.data.distance,
//         duration: response.data.duration,
//       });
//     } catch (error) {
//       // console.log(error);

//       Alert.alert('Error', 'Failed to calculate fare');
//     }
//   };

//   return (
//     <ScrollView
//       style={[
//         styles.container,
//         {
//           backgroundColor: theme.background,
//         },
//       ]}
//     >
//       <View style={styles.header}>
//         <View style={styles.logoRow}>
//           <Image
//             source={require('../assets/logo.png')}
//             style={{
//               width: 200,
//               height: 60,
//             }}
//           />
//         </View>

//         <Icon
//           name="menu"
//           size={40}
//           color={theme.primary}
//           onPress={() => navigation.openDrawer()}
//         />
//       </View>

//       <Text style={[styles.title, { color: theme.text }]}>Plan your ride</Text>

//       {/* Pickup */}
//       <TouchableOpacity style={styles.inputBox}>
//         <Icon name="location" size={22} color={theme.primary} />

//         <Text
//           style={{
//             flex: 1,
//             marginLeft: 10,
//             color: theme.text,
//           }}
//           numberOfLines={1}
//         >
//           {pickup || 'Fetching current location...'}
//         </Text>
//       </TouchableOpacity>
//       {pickupError ? <Text style={styles.errorText}>{pickupError}</Text> : null}

//       {/* Destination */}
//       <View
//         style={[
//           styles.inputBox,
//           {
//             borderColor: destinationError ? 'red' : theme.primary,
//           },
//         ]}
//       >
//         <Icon name="flag" size={22} color="green" />

//         <TextInput
//           placeholder="Enter Destination"
//           placeholderTextColor="#888"
//           style={[
//             styles.input,
//             {
//               color: theme.text,
//             },
//           ]}
//           value={destination}
//           onChangeText={text => {
//             setDestination(text);
//             setDestinationError('');
//           }}
//         />
//       </View>

//       {destinationError ? (
//         <Text style={styles.errorText}>{destinationError}</Text>
//       ) : null}

//       <TouchableOpacity
//         style={[
//           styles.primaryBtn,
//           {
//             backgroundColor: theme.primary,
//           },
//         ]}
//         onPress={handleRideDetails}
//       >
//         <Text
//           style={[
//             styles.primaryText,
//             {
//               color: theme.text,
//             },
//           ]}
//         >
//           Book Now
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={[
//           styles.primaryBtn,
//           {
//             backgroundColor: theme.primary,
//           },
//         ]}
//       >
//         <Text
//           style={[
//             styles.primaryText,
//             {
//               color: theme.text,
//             },
//           ]}
//         >
//           Book Cab For Later
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     paddingVertical: 40,
//   },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginTop: 20,
//   },

//   logoRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   title: {
//     fontSize: 26,
//     fontWeight: '700',
//     textAlign: 'center',
//     marginVertical: 40,
//   },

//   inputBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     height: 55,
//     marginBottom: 18,
//   },

//   input: {
//     flex: 1,
//     fontSize: 16,
//     marginLeft: 10,
//   },

//   primaryBtn: {
//     height: 55,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 10,
//   },

//   primaryText: {
//     fontSize: 18,
//     fontWeight: '600',
//   },

//   errorText: {
//     color: 'red',
//     fontSize: 14,
//     marginTop: -10,
//     marginBottom: 15,
//     marginLeft: 5,
//   },
// });

// export default PlanRide;


import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  PermissionsAndroid,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';

import Geolocation from '@react-native-community/geolocation';
import Icon from 'react-native-vector-icons/Ionicons';

import { ThemeContext } from '../Theme/ThemeContext';
import { calculateFare } from '../api/rideApi';
import { getDistance } from '../utils/distanceApi';
import { AuthContext } from '../context/AuthContext';
import socket from '../utils/socket';

const PlanRide = ({ navigation }) => {
  // =====================================================
  // ALL HOOKS ARE DECLARED HERE, UNCONDITIONALLY
  // =====================================================

  const { theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');

  const [pickupLat, setPickupLat] = useState(null);
  const [pickupLng, setPickupLng] = useState(null);

  const [pickupError, setPickupError] = useState('');
  const [destinationError, setDestinationError] = useState('');

  const [loading, setLoading] = useState(false);

  // =====================================================
  // REGISTER USER WITH SOCKET
  // =====================================================

  useEffect(() => {
    const registerUser = () => {
      if (user?._id) {
        console.log('USER ONLINE:', user._id);

        socket.emit('user-online', user._id);
      }
    };

    if (socket.connected) {
      registerUser();
    } else {
      socket.connect();
      socket.on('connect', registerUser);
    }

    return () => {
      socket.off('connect', registerUser);
    };
  }, [user]);

  // =====================================================
  // LOCATION PERMISSION
  // =====================================================

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return true;
  };

  // =====================================================
  // GET CURRENT LOCATION
  // =====================================================

  useEffect(() => {
    let mounted = true;

    const getLocation = async () => {
      const granted = await requestLocationPermission();

      if (!mounted) return;

      if (!granted) {
        Alert.alert(
          'Permission Denied',
          'Location permission is required',
        );
        return;
      }

      Geolocation.getCurrentPosition(
        async position => {
          if (!mounted) return;

          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          console.log('CURRENT LAT:', lat);
          console.log('CURRENT LNG:', lng);

          setPickupLat(lat);
          setPickupLng(lng);

          try {
            const response = await fetch(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic`,
            );

            const data = await response.json();

            if (!mounted) return;

            if (
              data.results &&
              data.results.length > 0
            ) {
              setPickup(
                data.results[0].formatted_address,
              );
            } else {
              setPickup(`${lat}, ${lng}`);
            }
          } catch (error) {
            console.log('Geocode Error:', error);

            if (mounted) {
              setPickup(`${lat}, ${lng}`);
            }
          }
        },

        error => {
          if (!mounted) return;

          console.log('LOCATION ERROR:', error);

          Alert.alert(
            'Location Error',
            error.message,
          );
        },

        {
          enableHighAccuracy: false,
          timeout: 60000,
          maximumAge: 10000,
        },
      );
    };

    getLocation();

    return () => {
      mounted = false;
    };
  }, []);

  // =====================================================
  // BOOK RIDE
  // =====================================================

  const handleRideDetails = async () => {
    if (loading) {
      return;
    }

    if (!destination.trim()) {
      setDestinationError('Destination is required');
      return;
    }

    if (pickupLat === null || pickupLng === null) {
      Alert.alert(
        'Location Error',
        'Current location is not available yet. Please wait and try again.',
      );
      return;
    }

    try {
      setLoading(true);

      console.log('BOOK NOW CLICKED');

      // Get destination coordinates
      console.log('Getting destination coordinates...');

      const distanceData = await getDistance(
        pickupLat,
        pickupLng,
        destination,
      );

      console.log(
        'DISTANCE DATA:',
        distanceData,
      );

      if (!distanceData) {
        Alert.alert(
          'Error',
          'Unable to find destination coordinates',
        );
        return;
      }

      if (
        distanceData.destinationLat === undefined ||
        distanceData.destinationLng === undefined
      ) {
        Alert.alert(
          'Error',
          'Destination coordinates not found',
        );
        return;
      }

      // Prepare ride data
      const rideData = {
        pickup: {
          lat: pickupLat,
          lng: pickupLng,
        },

        dropoff: {
          lat: distanceData.destinationLat,
          lng: distanceData.destinationLng,
        },
      };

      console.log('RIDE DATA:', rideData);

      // Calculate fare
      console.log('Calculating fare...');

      const response = await calculateFare(rideData);

      console.log(
        'FARE RESPONSE:',
        response,
      );

      if (!response || !response.data) {
        Alert.alert(
          'Error',
          'Unable to calculate fare',
        );
        return;
      }

      // Navigate
      navigation.navigate('RideMap', {
        pickup,
        destination,

        pickupLat,
        pickupLng,

        destinationLat:
          distanceData.destinationLat,

        destinationLng:
          distanceData.destinationLng,

        fare: response.data.fare,
        distance: response.data.distance,
        duration: response.data.duration,
      });
    } catch (error) {
      console.log(
        'RIDE DETAILS ERROR:',
        error?.response?.data || error,
      );

      Alert.alert(
        'Error',
        error?.response?.data?.message ||
          error?.message ||
          'Failed to calculate ride details',
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <ScrollView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      {/* HEADER */}

      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.openDrawer()}
          style={styles.menuButton}
        >
          <Icon
            name="menu"
            size={36}
            color={theme.primary}
          />
        </TouchableOpacity>
      </View>

      {/* TITLE */}

      <Text
        style={[
          styles.title,
          {
            color: theme.text,
          },
        ]}
      >
        Plan Your Ride
      </Text>

      {/* PICKUP LABEL */}

      <Text
        style={[
          styles.label,
          {
            color: theme.text,
          },
        ]}
      >
        Pickup Location
      </Text>

      {/* PICKUP */}

      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.inputBox,
          {
            borderColor: theme.primary,
            backgroundColor: theme.card,
          },
        ]}
      >
        <Icon
          name="location"
          size={23}
          color={theme.primary}
        />

        <Text
          style={[
            styles.pickupText,
            {
              color: theme.text,
            },
          ]}
          numberOfLines={1}
        >
          {pickup || 'Fetching current location...'}
        </Text>
      </TouchableOpacity>

      {pickupError ? (
        <Text style={styles.errorText}>
          {pickupError}
        </Text>
      ) : null}

      {/* DESTINATION LABEL */}

      <Text
        style={[
          styles.label,
          {
            color: theme.text,
          },
        ]}
      >
        Destination
      </Text>

      {/* DESTINATION */}

      <View
        style={[
          styles.inputBox,
          {
            borderColor: destinationError
              ? 'red'
              : theme.primary,
            backgroundColor: theme.card,
          },
        ]}
      >
        <Icon
          name="flag"
          size={23}
          color={theme.primary}
        />

        <TextInput
          placeholder="Enter Destination"
          placeholderTextColor="#888"
          style={[
            styles.input,
            {
              color: theme.text,
            },
          ]}
          value={destination}
          onChangeText={text => {
            setDestination(text);
            setDestinationError('');
          }}
        />
      </View>

      {destinationError ? (
        <Text style={styles.errorText}>
          {destinationError}
        </Text>
      ) : null}

      {/* BOOK NOW */}

      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.primaryBtn,
          {
            backgroundColor: theme.primary,
            opacity: loading ? 0.7 : 1,
          },
        ]}
        onPress={handleRideDetails}
        disabled={loading}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="small"
              color={theme.text}
            />

            <Text
              style={[
                styles.primaryText,
                {
                  color: theme.text,
                },
              ]}
            >
              Calculating...
            </Text>
          </View>
        ) : (
          <Text
            style={[
              styles.primaryText,
              {
                color: theme.text,
              },
            ]}
          >
            Book Now
          </Text>
        )}
      </TouchableOpacity>

      {/* BOOK FOR LATER */}

      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.primaryBtn,
          {
            backgroundColor: theme.primary,
          },
        ]}
      >
        <Text
          style={[
            styles.primaryText,
            {
              color: theme.text,
            },
          ]}
        >
          Book Cab For Later
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  logo: {
    width: 200,
    height: 60,
  },

  menuButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 40,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 3,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 55,
    marginBottom: 18,
  },

  pickupText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
  },

  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },

  primaryBtn: {
    minHeight: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  primaryText: {
    fontSize: 18,
    fontWeight: '600',
  },

  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  errorText: {
    color: 'red',
    fontSize: 14,
    marginTop: -10,
    marginBottom: 15,
    marginLeft: 5,
  },
});

export default PlanRide;
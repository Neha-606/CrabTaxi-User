// // import React, { useState, useEffect, useContext } from 'react';
// // import {
// //   View,
// //   ScrollView,
// //   Text,
// //   StyleSheet,
// //   TextInput,
// //   TouchableOpacity,
// //   Image,
// //   PermissionsAndroid,
// //   Platform,
// //   Alert,
// // } from 'react-native';

// // import Geolocation from '@react-native-community/geolocation';
// // import Icon from 'react-native-vector-icons/Ionicons';

// // import { ThemeContext } from '../Theme/ThemeContext';

// // import { calculateFare } from '../api/rideApi';

// // import { getDistance } from '../utils/distanceApi';

// // import { AuthContext } from '../context/AuthContext';
// // import socket from '../utils/socket';

// // const PlanRide = ({ navigation }) => {
// //   const { theme } = useContext(ThemeContext);
// //   const { user } = useContext(AuthContext);
// //   // console.log('USER DATA:', user);

// //   const [pickup, setPickup] = useState('');
// //   const [destination, setDestination] = useState('');

// //   const [pickupLat, setPickupLat] = useState(null);
// //   const [pickupLng, setPickupLng] = useState(null);

// //   const [pickupError, setPickupError] = useState('');
// //   const [destinationError, setDestinationError] = useState('');

// //   useEffect(() => {
// //     const registerUser = () => {
// //       if (user?._id) {
// //         // console.log('SOCKET CONNECTED:', socket.id);

// //         // console.log('EMITTING registerUser:', user._id);

// //         // socket.emit('registerUser', {
// //         //   userId: user._id,
// //         // });
// //         socket.emit('user-online', user._id);
// //       } else {
// //         // console.log('USER NOT AVAILABLE');
// //       }
// //     };

// //     if (socket.connected) {
// //       registerUser();
// //     } else {
// //       socket.connect();

// //       socket.on('connect', registerUser);
// //     }

// //     return () => {
// //       socket.off('connect', registerUser);
// //     };
// //   }, [user]);

// //   // Location Permission
// //   const requestLocationPermission = async () => {
// //     if (Platform.OS === 'android') {
// //       const granted = await PermissionsAndroid.request(
// //         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
// //       );

// //       return granted === PermissionsAndroid.RESULTS.GRANTED;
// //     }

// //     return true;
// //   };

// //   // Get Current Location
// //   useEffect(() => {
// //     const getLocation = async () => {
// //       const granted = await requestLocationPermission();

// //       if (!granted) {
// //         Alert.alert('Permission Denied', 'Location permission required');
// //         return;
// //       }

// //       Geolocation.getCurrentPosition(
// //         async position => {
// //           const lat = position.coords.latitude;
// //           const lng = position.coords.longitude;

// //           // console.log('LAT:', lat);
// //           // console.log('LNG:', lng);

// //           setPickupLat(lat);
// //           setPickupLng(lng);

// //           try {
// //             const response = await fetch(
// //               `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic`,
// //             );
// //             const data = await response.json();

// //             // console.log('GEOCODE RESPONSE:', data);

// //             if (data.results && data.results.length > 0) {
// //               const address = data.results[0].formatted_address;

// //               setPickup(address);
// //             } else {
// //               setPickup(`${lat}, ${lng}`);
// //             }
// //           } catch (error) {
// //             console.log('Geocode Error:', error);
// //             setPickup(`${lat}, ${lng}`);
// //           }
// //         },

// //         error => {
// //           // console.log('LOCATION ERROR:', error);

// //           Alert.alert('Location Error', error.message);
// //         },

// //         {
// //           enableHighAccuracy: false,
// //           timeout: 60000,
// //           maximumAge: 10000,
// //         },
// //       );
// //     };

// //     getLocation();
// //   }, []);

// //   const handleRideDetails = async () => {
// //     try {
// //       if (!destination.trim()) {
// //         setDestinationError('Destination is required');
// //         return;
// //       }

// //       if (!pickupLat || !pickupLng) {
// //         Alert.alert('Location Error', 'Current location not available');
// //         return;
// //       }

// //       const distanceData = await getDistance(pickupLat, pickupLng, destination);

// //       if (!distanceData) {
// //         Alert.alert('Error', 'Unable to find destination coordinates');
// //         return;
// //       }

// //       const rideData = {
// //         pickup: {
// //           lat: pickupLat,
// //           lng: pickupLng,
// //         },

// //         dropoff: {
// //           lat: distanceData.destinationLat,
// //           lng: distanceData.destinationLng,
// //         },
// //       };

// //       // console.log('RIDE DATA:', rideData);

// //       const response = await calculateFare(rideData);

// //       // console.log('FARE RESPONSE:', response);

// //       navigation.navigate('RideMap', {
// //         pickup,
// //         destination,

// //         pickupLat,
// //         pickupLng,

// //         destinationLat: distanceData.destinationLat,

// //         destinationLng: distanceData.destinationLng,

// //         fare: response.data.fare,
// //         distance: response.data.distance,
// //         duration: response.data.duration,
// //       });
// //     } catch (error) {
// //       // console.log(error);

// //       Alert.alert('Error', 'Failed to calculate fare');
// //     }
// //   };

// //   return (
// //     <ScrollView
// //       style={[
// //         styles.container,
// //         {
// //           backgroundColor: theme.background,
// //         },
// //       ]}
// //     >
// //       <View style={styles.header}>
// //         <View style={styles.logoRow}>
// //           <Image
// //             source={require('../assets/logo.png')}
// //             style={{
// //               width: 200,
// //               height: 60,
// //             }}
// //           />
// //         </View>

// //         <Icon
// //           name="menu"
// //           size={40}
// //           color={theme.primary}
// //           onPress={() => navigation.openDrawer()}
// //         />
// //       </View>

// //       <Text style={[styles.title, { color: theme.text }]}>Plan your ride</Text>

// //       {/* Pickup */}
// //       <TouchableOpacity style={styles.inputBox}>
// //         <Icon name="location" size={22} color={theme.primary} />

// //         <Text
// //           style={{
// //             flex: 1,
// //             marginLeft: 10,
// //             color: theme.text,
// //           }}
// //           numberOfLines={1}
// //         >
// //           {pickup || 'Fetching current location...'}
// //         </Text>
// //       </TouchableOpacity>
// //       {pickupError ? <Text style={styles.errorText}>{pickupError}</Text> : null}

// //       {/* Destination */}
// //       <View
// //         style={[
// //           styles.inputBox,
// //           {
// //             borderColor: destinationError ? 'red' : theme.primary,
// //           },
// //         ]}
// //       >
// //         <Icon name="flag" size={22} color="green" />

// //         <TextInput
// //           placeholder="Enter Destination"
// //           placeholderTextColor="#888"
// //           style={[
// //             styles.input,
// //             {
// //               color: theme.text,
// //             },
// //           ]}
// //           value={destination}
// //           onChangeText={text => {
// //             setDestination(text);
// //             setDestinationError('');
// //           }}
// //         />
// //       </View>

// //       {destinationError ? (
// //         <Text style={styles.errorText}>{destinationError}</Text>
// //       ) : null}

// //       <TouchableOpacity
// //         style={[
// //           styles.primaryBtn,
// //           {
// //             backgroundColor: theme.primary,
// //           },
// //         ]}
// //         onPress={handleRideDetails}
// //       >
// //         <Text
// //           style={[
// //             styles.primaryText,
// //             {
// //               color: theme.text,
// //             },
// //           ]}
// //         >
// //           Book Now
// //         </Text>
// //       </TouchableOpacity>

// //       <TouchableOpacity
// //         style={[
// //           styles.primaryBtn,
// //           {
// //             backgroundColor: theme.primary,
// //           },
// //         ]}
// //       >
// //         <Text
// //           style={[
// //             styles.primaryText,
// //             {
// //               color: theme.text,
// //             },
// //           ]}
// //         >
// //           Book Cab For Later
// //         </Text>
// //       </TouchableOpacity>
// //     </ScrollView>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     padding: 20,
// //     paddingVertical: 40,
// //   },

// //   header: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     marginTop: 20,
// //   },

// //   logoRow: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //   },

// //   title: {
// //     fontSize: 26,
// //     fontWeight: '700',
// //     textAlign: 'center',
// //     marginVertical: 40,
// //   },

// //   inputBox: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     borderWidth: 2,
// //     borderRadius: 12,
// //     paddingHorizontal: 12,
// //     height: 55,
// //     marginBottom: 18,
// //   },

// //   input: {
// //     flex: 1,
// //     fontSize: 16,
// //     marginLeft: 10,
// //   },

// //   primaryBtn: {
// //     height: 55,
// //     borderRadius: 12,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 10,
// //   },

// //   primaryText: {
// //     fontSize: 18,
// //     fontWeight: '600',
// //   },

// //   errorText: {
// //     color: 'red',
// //     fontSize: 14,
// //     marginTop: -10,
// //     marginBottom: 15,
// //     marginLeft: 5,
// //   },
// // });

// // export default PlanRide;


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
//   ActivityIndicator,
// } from 'react-native';

// import Geolocation from '@react-native-community/geolocation';
// import Icon from 'react-native-vector-icons/Ionicons';

// import { ThemeContext } from '../Theme/ThemeContext';
// import { calculateFare } from '../api/rideApi';
// import { getDistance } from '../utils/distanceApi';
// import { AuthContext } from '../context/AuthContext';
// import socket from '../utils/socket';

// const PlanRide = ({ navigation }) => {
//   // =====================================================
//   // ALL HOOKS ARE DECLARED HERE, UNCONDITIONALLY
//   // =====================================================

//   const { theme } = useContext(ThemeContext);
//   const { user } = useContext(AuthContext);

//   const [pickup, setPickup] = useState('');
//   const [destination, setDestination] = useState('');

//   const [pickupLat, setPickupLat] = useState(null);
//   const [pickupLng, setPickupLng] = useState(null);

//   const [pickupError, setPickupError] = useState('');
//   const [destinationError, setDestinationError] = useState('');

//   const [loading, setLoading] = useState(false);

//   // =====================================================
//   // REGISTER USER WITH SOCKET
//   // =====================================================

//   useEffect(() => {
//     const registerUser = () => {
//       if (user?._id) {
//         console.log('USER ONLINE:', user._id);

//         socket.emit('user-online', user._id);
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

//   // =====================================================
//   // LOCATION PERMISSION
//   // =====================================================

//   const requestLocationPermission = async () => {
//     if (Platform.OS === 'android') {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//       );

//       return granted === PermissionsAndroid.RESULTS.GRANTED;
//     }

//     return true;
//   };

//   // =====================================================
//   // GET CURRENT LOCATION
//   // =====================================================

//   useEffect(() => {
//     let mounted = true;

//     const getLocation = async () => {
//       const granted = await requestLocationPermission();

//       if (!mounted) return;

//       if (!granted) {
//         Alert.alert(
//           'Permission Denied',
//           'Location permission is required',
//         );
//         return;
//       }

//       Geolocation.getCurrentPosition(
//         async position => {
//           if (!mounted) return;

//           const lat = position.coords.latitude;
//           const lng = position.coords.longitude;

//           console.log('CURRENT LAT:', lat);
//           console.log('CURRENT LNG:', lng);

//           setPickupLat(lat);
//           setPickupLng(lng);

//           try {
//             const response = await fetch(
//               `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic`,
//             );

//             const data = await response.json();

//             if (!mounted) return;

//             if (
//               data.results &&
//               data.results.length > 0
//             ) {
//               setPickup(
//                 data.results[0].formatted_address,
//               );
//             } else {
//               setPickup(`${lat}, ${lng}`);
//             }
//           } catch (error) {
//             console.log('Geocode Error:', error);

//             if (mounted) {
//               setPickup(`${lat}, ${lng}`);
//             }
//           }
//         },

//         error => {
//           if (!mounted) return;

//           console.log('LOCATION ERROR:', error);

//           Alert.alert(
//             'Location Error',
//             error.message,
//           );
//         },

//         {
//           enableHighAccuracy: false,
//           timeout: 60000,
//           maximumAge: 10000,
//         },
//       );
//     };

//     getLocation();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   // =====================================================
//   // BOOK RIDE
//   // =====================================================

//   const handleRideDetails = async () => {
//     if (loading) {
//       return;
//     }

//     if (!destination.trim()) {
//       setDestinationError('Destination is required');
//       return;
//     }

//     if (pickupLat === null || pickupLng === null) {
//       Alert.alert(
//         'Location Error',
//         'Current location is not available yet. Please wait and try again.',
//       );
//       return;
//     }

//     try {
//       setLoading(true);

//       console.log('BOOK NOW CLICKED');

//       // Get destination coordinates
//       console.log('Getting destination coordinates...');

//       const distanceData = await getDistance(
//         pickupLat,
//         pickupLng,
//         destination,
//       );

//       console.log(
//         'DISTANCE DATA:',
//         distanceData,
//       );

//       if (!distanceData) {
//         Alert.alert(
//           'Error',
//           'Unable to find destination coordinates',
//         );
//         return;
//       }

//       if (
//         distanceData.destinationLat === undefined ||
//         distanceData.destinationLng === undefined
//       ) {
//         Alert.alert(
//           'Error',
//           'Destination coordinates not found',
//         );
//         return;
//       }

//       // Prepare ride data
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

//       console.log('RIDE DATA:', rideData);

//       // Calculate fare
//       console.log('Calculating fare...');

//       const response = await calculateFare(rideData);

//       console.log(
//         'FARE RESPONSE:',
//         response,
//       );

//       if (!response || !response.data) {
//         Alert.alert(
//           'Error',
//           'Unable to calculate fare',
//         );
//         return;
//       }

//       // Navigate
//       navigation.navigate('RideMap', {
//         pickup,
//         destination,

//         pickupLat,
//         pickupLng,

//         destinationLat:
//           distanceData.destinationLat,

//         destinationLng:
//           distanceData.destinationLng,

//         fare: response.data.fare,
//         distance: response.data.distance,
//         duration: response.data.duration,
//       });
//     } catch (error) {
//       console.log(
//         'RIDE DETAILS ERROR:',
//         error?.response?.data || error,
//       );

//       Alert.alert(
//         'Error',
//         error?.response?.data?.message ||
//           error?.message ||
//           'Failed to calculate ride details',
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =====================================================
//   // UI
//   // =====================================================

//   return (
//     <ScrollView
//       style={[
//         styles.container,
//         {
//           backgroundColor: theme.background,
//         },
//       ]}
//       contentContainerStyle={styles.scrollContent}
//       keyboardShouldPersistTaps="handled"
//     >
//       {/* HEADER */}

//       <View style={styles.header}>
//         <View style={styles.logoRow}>
//           <Image
//             source={require('../assets/logo.png')}
//             style={styles.logo}
//             resizeMode="contain"
//           />
//         </View>

//         <TouchableOpacity
//           activeOpacity={0.7}
//           onPress={() => navigation.openDrawer()}
//           style={styles.menuButton}
//         >
//           <Icon
//             name="menu"
//             size={36}
//             color={theme.primary}
//           />
//         </TouchableOpacity>
//       </View>

//       {/* TITLE */}

//       <Text
//         style={[
//           styles.title,
//           {
//             color: theme.text,
//           },
//         ]}
//       >
//         Plan Your Ride
//       </Text>

//       {/* PICKUP LABEL */}

//       <Text
//         style={[
//           styles.label,
//           {
//             color: theme.text,
//           },
//         ]}
//       >
//         Pickup Location
//       </Text>

//       {/* PICKUP */}

//       <TouchableOpacity
//         activeOpacity={0.8}
//         style={[
//           styles.inputBox,
//           {
//             borderColor: theme.primary,
//             backgroundColor: theme.card,
//           },
//         ]}
//       >
//         <Icon
//           name="location"
//           size={23}
//           color={theme.primary}
//         />

//         <Text
//           style={[
//             styles.pickupText,
//             {
//               color: theme.text,
//             },
//           ]}
//           numberOfLines={1}
//         >
//           {pickup || 'Fetching current location...'}
//         </Text>
//       </TouchableOpacity>

//       {pickupError ? (
//         <Text style={styles.errorText}>
//           {pickupError}
//         </Text>
//       ) : null}

//       {/* DESTINATION LABEL */}

//       <Text
//         style={[
//           styles.label,
//           {
//             color: theme.text,
//           },
//         ]}
//       >
//         Destination
//       </Text>

//       {/* DESTINATION */}

//       <View
//         style={[
//           styles.inputBox,
//           {
//             borderColor: destinationError
//               ? 'red'
//               : theme.primary,
//             backgroundColor: theme.card,
//           },
//         ]}
//       >
//         <Icon
//           name="flag"
//           size={23}
//           color={theme.primary}
//         />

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
//         <Text style={styles.errorText}>
//           {destinationError}
//         </Text>
//       ) : null}

//       {/* BOOK NOW */}

//       <TouchableOpacity
//         activeOpacity={0.8}
//         style={[
//           styles.primaryBtn,
//           {
//             backgroundColor: theme.primary,
//             opacity: loading ? 0.7 : 1,
//           },
//         ]}
//         onPress={handleRideDetails}
//         disabled={loading}
//       >
//         {loading ? (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator
//               size="small"
//               color={theme.text}
//             />

//             <Text
//               style={[
//                 styles.primaryText,
//                 {
//                   color: theme.text,
//                 },
//               ]}
//             >
//               Calculating...
//             </Text>
//           </View>
//         ) : (
//           <Text
//             style={[
//               styles.primaryText,
//               {
//                 color: theme.text,
//               },
//             ]}
//           >
//             Book Now
//           </Text>
//         )}
//       </TouchableOpacity>

//       {/* BOOK FOR LATER */}

//       <TouchableOpacity
//         activeOpacity={0.8}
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
//   },

//   scrollContent: {
//     padding: 20,
//     paddingTop: 40,
//     paddingBottom: 40,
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
//     flex: 1,
//   },

//   logo: {
//     width: 200,
//     height: 60,
//   },

//   menuButton: {
//     width: 50,
//     height: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   title: {
//     fontSize: 26,
//     fontWeight: '700',
//     textAlign: 'center',
//     marginVertical: 40,
//   },

//   label: {
//     fontSize: 15,
//     fontWeight: '600',
//     marginBottom: 8,
//     marginLeft: 3,
//   },

//   inputBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     minHeight: 55,
//     marginBottom: 18,
//   },

//   pickupText: {
//     flex: 1,
//     marginLeft: 10,
//     fontSize: 15,
//   },

//   input: {
//     flex: 1,
//     fontSize: 16,
//     marginLeft: 10,
//   },

//   primaryBtn: {
//     minHeight: 55,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 10,
//   },

//   primaryText: {
//     fontSize: 18,
//     fontWeight: '600',
//   },

//   loadingContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 10,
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


import React, {useState, useEffect, useContext} from 'react';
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

import {ThemeContext} from '../Theme/ThemeContext';
import {calculateFare} from '../api/rideApi';
import {getDistance} from '../utils/distanceApi';
import {AuthContext} from '../context/AuthContext';
import socket from '../utils/socket';

const VEHICLE_CATEGORIES = [
  {
    id: 'TWO_WHEELER',
    name: 'Bike',
    icon: 'bicycle-outline',
    description: 'Affordable & quick',
  },
  {
    id: 'SEDAN',
    name: 'Sedan',
    icon: 'car-outline',
    description: 'Comfortable ride',
  },
  {
    id: 'SUV',
    name: 'SUV',
    icon: 'car-sport-outline',
    description: 'More space',
  },
  {
    id: 'PREMIUM_SUV',
    name: 'Premium SUV',
    icon: 'diamond-outline',
    description: 'Premium comfort',
  },
];

const PlanRide = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const {user} = useContext(AuthContext);

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');

  const [pickupLat, setPickupLat] = useState(null);
  const [pickupLng, setPickupLng] = useState(null);

  const [pickupError, setPickupError] = useState('');
  const [destinationError, setDestinationError] = useState('');

  const [loading, setLoading] = useState(false);

  // Vehicle/fare states
  const [vehicleFares, setVehicleFares] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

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

      if (!mounted) {
        return;
      }

      if (!granted) {
        Alert.alert(
          'Permission Denied',
          'Location permission is required',
        );
        return;
      }

      Geolocation.getCurrentPosition(
        async position => {
          if (!mounted) {
            return;
          }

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

            if (!mounted) {
              return;
            }

            if (data.results && data.results.length > 0) {
              setPickup(data.results[0].formatted_address);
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
          if (!mounted) {
            return;
          }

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
  // CALCULATE FARES FOR ALL VEHICLES
  // =====================================================

  const calculateAllVehicleFares = async (
    pickupData,
    dropoffData,
  ) => {
    try {
      console.log('CALCULATING ALL VEHICLE FARES...');

      const fareResponses = await Promise.all(
        VEHICLE_CATEGORIES.map(async vehicle => {
          try {
            console.log(
              `CALCULATING FARE FOR: ${vehicle.id}`,
            );

            const response = await calculateFare({
              pickup: pickupData,
              dropoff: dropoffData,
              vehicleCategory: vehicle.id,
            });

            console.log(
              `FARE RESPONSE - ${vehicle.id}:`,
              response,
            );

            return {
              ...vehicle,
              fareData: response?.data || null,
            };
          } catch (error) {
            console.log(
              `FARE ERROR - ${vehicle.id}:`,
              error?.response?.data || error?.message,
            );

            return {
              ...vehicle,
              fareData: null,
            };
          }
        }),
      );

      const validFares = fareResponses.filter(
        item => item.fareData,
      );

      console.log('VALID VEHICLE FARES:', validFares);

      if (validFares.length === 0) {
        throw new Error(
          'Unable to calculate fare for available vehicles',
        );
      }

      setVehicleFares(validFares);

      // Automatically select Sedan if available
      const defaultVehicle = validFares.find(
        item => item.id === 'SEDAN',
      );

      if (defaultVehicle) {
        setSelectedVehicle(defaultVehicle);
      } else {
        setSelectedVehicle(validFares[0]);
      }

      return validFares;
    } catch (error) {
      console.log(
        'CALCULATE ALL FARES ERROR:',
        error,
      );

      throw error;
    }
  };

  // =====================================================
  // BOOK NOW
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

      // -------------------------------------------------
      // GET DESTINATION COORDINATES
      // -------------------------------------------------

      console.log(
        'Getting destination coordinates...',
      );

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

      // -------------------------------------------------
      // PREPARE LOCATIONS
      // -------------------------------------------------

      const pickupData = {
        lat: Number(pickupLat),
        lng: Number(pickupLng),
      };

      const dropoffData = {
        lat: Number(distanceData.destinationLat),
        lng: Number(distanceData.destinationLng),
      };

      console.log('PICKUP DATA:', pickupData);
      console.log('DROPOFF DATA:', dropoffData);

      // -------------------------------------------------
      // CALCULATE ALL VEHICLE FARES
      // -------------------------------------------------

      await calculateAllVehicleFares(
        pickupData,
        dropoffData,
      );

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
  // CONTINUE WITH SELECTED VEHICLE
  // =====================================================

  const handleContinue = () => {
    if (!selectedVehicle) {
      Alert.alert(
        'Select Vehicle',
        'Please select a vehicle to continue.',
      );
      return;
    }

    if (!selectedVehicle.fareData) {
      Alert.alert(
        'Fare Error',
        'Fare information is not available.',
      );
      return;
    }

    console.log(
      'SELECTED VEHICLE:',
      selectedVehicle,
    );

    navigation.navigate('RideMap', {
      pickup,
      destination,

      pickupLat,
      pickupLng,

      destinationLat:
        selectedVehicle.fareData
          ?.destinationLat || null,

      destinationLng:
        selectedVehicle.fareData
          ?.destinationLng || null,

      // We already have the destination coordinates
      // from getDistance. Use them from the screen state
      // below instead.
      vehicleCategory: selectedVehicle.id,

      fare: selectedVehicle.fareData.fare,

      distance:
        selectedVehicle.fareData.distance,

      duration:
        selectedVehicle.fareData.duration,
    });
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

            // Reset vehicle selection when destination changes
            setVehicleFares([]);
            setSelectedVehicle(null);
          }}
        />
      </View>

      {destinationError ? (
        <Text style={styles.errorText}>
          {destinationError}
        </Text>
      ) : null}

      {/* BOOK NOW */}

      {vehicleFares.length === 0 && (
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
                Calculating Fares...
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
      )}

      {/* VEHICLE SELECTION */}

      {vehicleFares.length > 0 && (
        <View style={styles.vehicleSection}>
          <Text
            style={[
              styles.vehicleTitle,
              {
                color: theme.text,
              },
            ]}
          >
            Choose Your Vehicle
          </Text>

          <Text
            style={[
              styles.vehicleSubtitle,
              {
                color: theme.text,
              },
            ]}
          >
            Select a vehicle for your ride
          </Text>

          {vehicleFares.map(vehicle => {
            const isSelected =
              selectedVehicle?.id === vehicle.id;

            const fare = vehicle.fareData?.fare;
            const distance =
              vehicle.fareData?.distance;
            const duration =
              vehicle.fareData?.duration;

            return (
              <TouchableOpacity
                key={vehicle.id}
                activeOpacity={0.8}
                onPress={() =>
                  setSelectedVehicle(vehicle)
                }
                style={[
                  styles.vehicleCard,
                  {
                    backgroundColor: theme.card,
                    borderColor: isSelected
                      ? theme.primary
                      : '#ddd',
                    borderWidth: isSelected ? 2 : 1,
                  },
                ]}
              >
                {/* Vehicle Icon */}

                <View
                  style={[
                    styles.vehicleIconContainer,
                    {
                      backgroundColor: isSelected
                        ? theme.primary
                        : '#f2f2f2',
                    },
                  ]}
                >
                  <Icon
                    name={vehicle.icon}
                    size={30}
                    color={
                      isSelected
                        ? theme.text
                        : theme.primary
                    }
                  />
                </View>

                {/* Vehicle Details */}

                <View style={styles.vehicleDetails}>
                  <Text
                    style={[
                      styles.vehicleName,
                      {
                        color: theme.text,
                      },
                    ]}
                  >
                    {vehicle.name}
                  </Text>

                  <Text
                    style={[
                      styles.vehicleDescription,
                      {
                        color: theme.text,
                      },
                    ]}
                  >
                    {vehicle.description}
                  </Text>

                  <Text
                    style={[
                      styles.vehicleTripInfo,
                      {
                        color: theme.text,
                      },
                    ]}
                  >
                    {distance} km • {duration} min
                  </Text>
                </View>

                {/* Fare */}

                <View style={styles.vehicleFareContainer}>
                  <Text
                    style={[
                      styles.vehicleFare,
                      {
                        color: theme.text,
                      },
                    ]}
                  >
                    ₹{fare}
                  </Text>

                  {isSelected && (
                    <Icon
                      name="checkmark-circle"
                      size={24}
                      color={theme.primary}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}

          {/* CONTINUE */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.primaryBtn,
              {
                backgroundColor: theme.primary,
              },
            ]}
            onPress={handleContinue}
          >
            <Text
              style={[
                styles.primaryText,
                {
                  color: theme.text,
                },
              ]}
            >
              Continue with{' '}
              {selectedVehicle?.name || 'Vehicle'}
            </Text>
          </TouchableOpacity>

          {/* CHANGE DESTINATION / RECALCULATE */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.changeRideButton}
            onPress={() => {
              setVehicleFares([]);
              setSelectedVehicle(null);
            }}
          >
            <Text
              style={[
                styles.changeRideText,
                {
                  color: theme.primary,
                },
              ]}
            >
              Change Destination
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* BOOK FOR LATER */}

      {vehicleFares.length === 0 && (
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
      )}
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
    paddingHorizontal: 15,
  },

  primaryText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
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

  // =====================================================
  // VEHICLE SECTION
  // =====================================================

  vehicleSection: {
    marginTop: 20,
  },

  vehicleTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 5,
  },

  vehicleSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 15,
  },

  vehicleCard: {
    minHeight: 90,
    borderRadius: 16,
    marginBottom: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  vehicleIconContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  vehicleDetails: {
    flex: 1,
  },

  vehicleName: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 2,
  },

  vehicleDescription: {
    fontSize: 12,
    opacity: 0.65,
    marginBottom: 5,
  },

  vehicleTripInfo: {
    fontSize: 12,
    opacity: 0.7,
  },

  vehicleFareContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginLeft: 8,
  },

  vehicleFare: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 5,
  },

  changeRideButton: {
    minHeight: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  changeRideText: {
    fontSize: 15,
    fontWeight: '600',
  },
});

export default PlanRide;
// import React, { useContext, useEffect, useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

// import MapView, { Marker, Polyline } from 'react-native-maps';

// import MapViewDirections from 'react-native-maps-directions';

// import { SafeAreaView } from 'react-native-safe-area-context';

// import { ThemeContext } from '../Theme/ThemeContext';
// import { getDriverDetails } from '../api/rideApi';

// import { Linking, Alert, Modal, TextInput } from 'react-native';
// import socket from '../utils/socket';
// import getDistance from '../utils/distanceHelper';
// import { createRoom } from '../api/chatApi';
// import { AuthContext } from '../context/AuthContext';

// const GOOGLE_MAPS_APIKEY = 'AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic';

// const PickupMap = ({ route, navigation }) => {
//   console.log('PickupMap Socket:', socket.id);
//   console.count('PickupMap Render');

//   useEffect(() => {
//     console.log('PickupMap Mounted');

//     return () => {
//       console.log('PickupMap Unmounted');
//     };
//   }, []);
//   const ride = route?.params?.ride;
//   //   console.log("Route Params:", route?.params);
//   // console.log("Ride:", ride);

//   //   console.log("ROUTE =", route);
//   // console.log("ROUTE PARAMS =", route?.params);

//   const { user } = useContext(AuthContext);
//   useEffect(() => {
//     if (!user?._id) return;

//     socket.emit('user-online', user._id);

//     console.log('USER ONLINE AGAIN:', user._id);
//   }, [user]);

//   const [cancelModalVisible, setCancelModalVisible] = useState(false);
//   const [reason, setReason] = useState('');

//   //Cancel ride
//   const cancelRide = () => {
//     setCancelModalVisible(true);
//   };

//   // console.log("Ride Object:", ride);
//   // console.log("Ride ID:", ride.rideId);

//   const submitCancellation = () => {
//     if (!reason.trim()) {
//       Alert.alert('Reason Required', 'Please enter a cancellation reason.');
//       return;
//     }

//     console.log('Passenger Cancel Request', {
//       rideId: ride.rideId,
//       passengerId: user._id,
//       cancellationReason: reason,
//     });

//     socket.emit('cancelRideByPassenger', {
//       rideId: ride.rideId,
//       passengerId: user._id,
//       cancellationReason: reason.trim(),
//     });

//     setCancelModalVisible(false);
//     setReason('');
//   };

//   //call driver
//   const handleCallDriver = () => {
//     if (!driver?.phoneNumber) {
//       Alert.alert('Driver Number not available');
//       return;
//     }
//     Linking.openURL(`tel:${driver.phoneNumber}`);
//   };

//   //chat with driver
//   const openChat = async () => {
//     try {
//       console.log('Chat button clicked');
//       console.log('Ride:', ride);

//       // Create or fetch chat room
//       const response = await createRoom({
//         roomType: 'RIDE',
//         rideId: ride.rideId,
//       });

//       console.log('FULL RESPONSE =', JSON.stringify(response.data, null, 2));

//       const room = response.data.data;

//       navigation.navigate('InboxStack', {
//         screen: 'ChatScreen',
//         params: {
//           roomId: room._id,
//           driver,
//           ride,
//           passengerId: room.participants.find(p => p.role === 'USER').userId,
//         },
//       });
//     } catch (error) {
//       console.log('Status:', error.response?.status);
//       console.log('Response Data:', error.response?.data);
//       console.log('Message:', error.message);
//     }
//   };

//   const [driver, setDriver] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [driverLocation, setDriverLocation] = useState(null);

//   useEffect(() => {
//     let mounted = true;

//     const fetchDriverDetails = async () => {
//       try {
//         console.log('Fetching Driver:', ride?.driverId);

//         const response = await getDriverDetails(ride.driverId);

//         if (!mounted) return;

//         setDriver(response.data);

//         if (response.data?.driverProfile?.location) {
//           setDriverLocation({
//             latitude: response.data.driverProfile.location.coordinates[1],
//             longitude: response.data.driverProfile.location.coordinates[0],
//           });
//         }
//       } catch (error) {
//         console.log(error.response?.data || error.message);
//       } finally {
//         if (mounted) {
//           setLoading(false);
//         }
//       }
//     };

//     fetchDriverDetails();

//     return () => {
//       mounted = false;
//     };
//   }, [ride?.driverId]);

//   //listen cancellation
//   useEffect(() => {
//     const handleRideCancelled = data => {
//       console.log('INSIDE HANDLER');
//       console.log(data);

//       Alert.alert(
//         'Ride Cancelled',
//         data.message,
//         [
//           {
//             text: 'OK',
//             onPress: () => navigation.popToTop(),
//           },
//         ],
//         { cancelable: false },
//       );
//     };

//     console.log('Before:', socket.listeners('rideCancelled').length);

//     socket.on('rideCancelled', handleRideCancelled);

//     console.log('After:', socket.listeners('rideCancelled').length);

//     return () => {
//       socket.off('rideCancelled', handleRideCancelled);
//     };
//   }, [navigation]);
//   //driver moved
//   useEffect(() => {
//     const onDriverMoved = data => {
//       console.log('driverMoved:', data);

//       if (data.driverId !== ride?.driverId) {
//         return;
//       }

//       setDriverLocation(prev => {
//         if (prev && prev.latitude === data.lat && prev.longitude === data.lng) {
//           return prev;
//         }

//         return {
//           latitude: data.lat,
//           longitude: data.lng,
//         };
//       });
//     };

//     socket.on('driverMoved', onDriverMoved);

//     return () => {
//       socket.off('driverMoved', onDriverMoved);
//     };
//   }, [ride?.driverId]);
//   // Driver Arrived
//   const [driverArrived, setDriverArrived] = useState(false);

//   useEffect(() => {
//     if (!driverLocation || driverArrived) return;

//     const distance = getDistance(
//       driverLocation.latitude,
//       driverLocation.longitude,
//       pickupLocation.latitude,
//       pickupLocation.longitude,
//     );

//     console.log('Distance:', distance);

//     if (distance <= 30) {
//       setDriverArrived(true);

//       Alert.alert('Driver Arrived', 'Your driver has arrived.');
//     }
//   }, [driverLocation, driverArrived]);

//   //ride started
//   useEffect(() => {
//     const handleRideStarted = () => {
//       Alert.alert('Ride Started', 'Enjoy your ride!');
//     };

//     socket.on('rideStarted', handleRideStarted);

//     return () => {
//       socket.off('rideStarted', handleRideStarted);
//     };
//   }, []);

//   //ride completion
//   useEffect(() => {
//     socket.on('rideCompleted', data => {
//       Alert.alert('Ride Completed', 'Thank you for riding!');

//       navigation.replace('RatingScreen', {
//         rideId: data.rideId,
//         driverId: data.driverId,
//       });
//     });

//     return () => socket.off('rideCompleted');
//   }, []);

//   useEffect(() => {
//     socket.onAny((event, data) => {
//       console.log('Socket:', socket.id);
//       console.log('EVENT RECEIVED:', event, data);
//     });

//     return () => {
//       socket.offAny();
//     };
//   }, []);

//   const { theme } = useContext(ThemeContext);

//   const pickupLocation = {
//     latitude: Number(ride?.pickup?.lat),
//     longitude: Number(ride?.pickup?.lng),
//   };

//   const dropLocation = {
//     latitude: Number(ride?.dropoff?.lat),
//     longitude: Number(ride?.dropoff?.lng),
//   };

//   useEffect(() => {
//     console.log('RIDE DATA', ride);
//     console.log('DRIVER ID', ride?.driverId);
//     console.log('PICKUP', pickupLocation);
//     console.log('DROP', dropLocation);
//   }, []);

//   useEffect(() => {
//     if (driver) {
//       // console.log("Driver Name =", driver.driverProfile?.fullname);
//       // console.log("Avatar =", driver.driverProfile?.avatar);
//     }
//   }, [driver]);

//   if (loading) {
//     return (
//       <View
//         style={{
//           flex: 1,
//           justifyContent: 'center',
//           alignItems: 'center',
//         }}
//       >
//         <Text>Loading Driver...</Text>
//       </View>
//     );
//   }
//   // console.log('Driver Name =', driver?.driverProfile?.fullname);
//   // console.log('Avatar =', driver?.driverProfile?.avatar);
//   return (
//     <SafeAreaView
//       style={[
//         styles.container,
//         {
//           backgroundColor: theme.background,
//         },
//       ]}
//     >
//       <View style={styles.mapWrapper}>
//         <MapView
//           style={styles.map}
//           initialRegion={{
//             latitude: pickupLocation.latitude,

//             longitude: pickupLocation.longitude,

//             latitudeDelta: 0.3,
//             longitudeDelta: 0.3,
//           }}
//         >
//           {/* Pickup Marker */}
//           <Marker coordinate={pickupLocation} title="Pickup" pinColor="green" />

//           {/* Drop Marker */}
//           <Marker coordinate={dropLocation} title="Drop" pinColor="red" />

//           {driverLocation && (
//             <Marker
//               coordinate={driverLocation}
//               title="Driver"
//               description={driver?.driverProfile?.fullname}
//             >
//               <Image
//                 source={require('../assets/car.png')}
//                 style={{
//                   width: 50,
//                   height: 45,
//                   resizeMode: 'contain',
//                 }}
//               />
//             </Marker>
//           )}

//           {!driverArrived && driverLocation && (
//             <Polyline
//               coordinates={[driverLocation, pickupLocation]}
//               strokeWidth={4}
//             />
//           )}

//           <Polyline
//             coordinates={[pickupLocation, dropLocation]}
//             strokeWidth={4}
//           />

//           {/* <MapViewDirections
//             origin={pickupLocation}
//             destination={dropLocation}
//             apikey={GOOGLE_MAPS_APIKEY}
//             strokeWidth={5}
//             strokeColor={theme.primary}
//           /> */}
//         </MapView>
//       </View>

//       <View
//         style={[
//           styles.card,
//           {
//             backgroundColor: theme.card,
//             borderColor: theme.primary,
//           },
//         ]}
//       >
//         <Text style={[styles.heading, { color: theme.text }]}>
//           Ride Details
//         </Text>

//         <View style={styles.driverCard}>
//           <Image
//             source={{
//               uri: driver?.driverProfile?.avatar,
//             }}
//             style={styles.avatar}
//           />

//           <View style={{ flex: 1 }}>
//             <Text style={styles.driverName}>
//               {driver?.driverProfile?.fullname}
//             </Text>

//             <Text style={styles.driverRating}>
//               {driver?.driverProfile?.rating}⭐
//             </Text>
//           </View>
//         </View>
//         {/* OTP */}
//         <View style={styles.otpContainer}>
//           <Text style={styles.otpLabel}>RIDE OTP</Text>

//           <Text style={styles.otpText}>{ride?.otp}</Text>
//         </View>

//         {/* Fare */}
//         <Text style={[styles.text, { color: theme.text }]}>
//           Fare: ₹{ride?.fare?.amount}
//         </Text>

//         {/* Distance */}
//         <Text style={[styles.text, { color: theme.text }]}>
//           Distance: {ride?.fare?.distance} km
//         </Text>

//         {/* Duration */}
//         <Text style={[styles.text, { color: theme.text }]}>
//           Duration: {ride?.fare?.duration} min
//         </Text>

//         {/* Status */}
//         <Text style={[styles.text, { color: theme.text }]}>
//           Status: {ride?.status}
//         </Text>

//         {/* Buttons */}
//         <View style={styles.buttonRow}>
//           <TouchableOpacity
//             style={styles.callButton}
//             onPress={handleCallDriver}
//           >
//             <Text style={styles.buttonText}>Call Driver</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.chatButton} onPress={openChat}>
//             <Text style={styles.buttonText}>Chat Driver</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity style={styles.cancelBtn} onPress={cancelRide}>
//           <Text style={styles.cancelText}>Cancel Ride</Text>
//         </TouchableOpacity>
//       </View>

//       <Modal visible={cancelModalVisible} transparent animationType="fade">
//         <View
//           style={{
//             flex: 1,
//             backgroundColor: 'rgba(0,0,0,0.5)',
//             justifyContent: 'center',
//             alignItems: 'center',
//             padding: 20,
//           }}
//         >
//           <View
//             style={{
//               width: '100%',
//               backgroundColor: '#fff',
//               borderRadius: 15,
//               padding: 20,
//             }}
//           >
//             <Text
//               style={{
//                 fontSize: 18,
//                 fontWeight: 'bold',
//                 marginBottom: 15,
//               }}
//             >
//               Cancel Ride
//             </Text>

//             <TextInput
//               placeholder="Why are you cancelling?"
//               value={reason}
//               onChangeText={setReason}
//               multiline
//               style={{
//                 borderWidth: 1,
//                 borderColor: '#ccc',
//                 borderRadius: 10,
//                 padding: 10,
//                 minHeight: 90,
//                 textAlignVertical: 'top',
//               }}
//             />

//             <View
//               style={{
//                 flexDirection: 'row',
//                 justifyContent: 'space-between',
//                 marginTop: 20,
//               }}
//             >
//               <TouchableOpacity
//                 onPress={() => {
//                   setCancelModalVisible(false);
//                   setReason('');
//                 }}
//                 style={{
//                   flex: 1,
//                   backgroundColor: '#999',
//                   padding: 12,
//                   borderRadius: 10,
//                   alignItems: 'center',
//                   marginRight: 10,
//                 }}
//               >
//                 <Text style={{ color: '#fff', fontWeight: 'bold' }}>Back</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 onPress={submitCancellation}
//                 style={{
//                   flex: 1,
//                   backgroundColor: '#E53935',
//                   padding: 12,
//                   borderRadius: 10,
//                   alignItems: 'center',
//                 }}
//               >
//                 <Text style={{ color: '#fff', fontWeight: 'bold' }}>
//                   Cancel Ride
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// export default PickupMap;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   mapWrapper: {
//     flex: 1,
//     marginHorizontal: 15,
//     marginTop: 15,
//     borderRadius: 20,
//     overflow: 'hidden',
//   },

//   map: {
//     flex: 1,
//   },

//   card: {
//     marginHorizontal: 15,
//     marginBottom: 15,
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     borderWidth: 2,
//     borderRadius: 20,
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   text: {
//     fontSize: 14,
//     marginBottom: 4,
//   },

//   otpContainer: {
//     backgroundColor: '#00bf63',
//     borderRadius: 12,
//     paddingVertical: 8,
//     marginBottom: 8,
//     alignItems: 'center',
//   },

//   otpLabel: {
//     color: '#fff',
//   },

//   otpText: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#fff',
//   },

//   buttonRow: {
//     flexDirection: 'row',
//     marginTop: 10,
//   },
//   callButton: {
//     flex: 1,
//     backgroundColor: '#00bf63',
//     padding: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginRight: 5,
//   },

//   chatButton: {
//     flex: 1,
//     backgroundColor: '#2196F3',
//     padding: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginLeft: 5,
//   },

//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },

//   driverCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 4,
//     marginBottom: 8,
//   },

//   avatar: {
//     width: 55,
//     height: 55,
//     borderRadius: 28,
//     marginRight: 12,
//   },

//   driverName: {
//     fontSize: 16,
//     fontWeight: '700',
//     marginBottom: 2,
//   },

//   driverRating: {
//     fontSize: 13,
//     color: '#666',
//   },
//   cancelBtn: {
//     marginTop: 15,
//     backgroundColor: '#E53935',
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: 'center',
//   },

//   cancelText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });


import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

import MapView, { Marker, Polyline } from 'react-native-maps';

import MapViewDirections from 'react-native-maps-directions';

import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemeContext } from '../Theme/ThemeContext';
import { getDriverDetails } from '../api/rideApi';
import Sound from 'react-native-sound';
import {
  Linking,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import socket from '../utils/socket';
import getDistance from '../utils/distanceHelper';
import { createRoom } from '../api/chatApi';
import { AuthContext } from "../context/AuthContext";

const GOOGLE_MAPS_APIKEY = 'AIzaSyBpvvYTAHDS9Led16ScxnJELmRPAX7sOic';

const PickupMap = ({ route, navigation }) => {
  console.log("PickupMap Socket:", socket.id);
  console.count("PickupMap Render");

  useEffect(() => {
  console.log("PickupMap Mounted");

  return () => {
    console.log("PickupMap Unmounted");
  };
}, []);
   const ride = route?.params?.ride;
//   console.log("Route Params:", route?.params);
// console.log("Ride:", ride);

//   console.log("ROUTE =", route);
// console.log("ROUTE PARAMS =", route?.params);

  const { user } = useContext(AuthContext);
  useEffect(() => {
  if (!user?._id) return;

  socket.emit("user-online", user._id);

  console.log("USER ONLINE AGAIN:", user._id);
}, [user]);
useEffect(() => {
  const setupChatRoom = async () => {
    if (!user?._id || !ride?.driverId || !ride?.rideId) {
      console.log("❌ Missing user/driver/ride ID");
      return;
    }

    try {
      console.log("🔥 Creating/fetching USER chat room...");

      const res = await createRoom({
        roomType: "RIDE",
        rideId: ride.rideId,

        participants: [
          {
            role: "DRIVER",
            userId: ride.driverId,
          },
          {
            role: "USER",
            userId: user._id,
          },
        ],
      });

      const id = res.data.data._id;

      console.log("🔥 USER CHAT ROOM ID:", id);

      setRoomId(id);

      // Join room immediately
      socket.emit("joinRoom", {
        roomId: id,
      });

      console.log("🔥 USER PICKUP MAP JOINED ROOM:", id);

    } catch (error) {
      console.log(
        "❌ CHAT ROOM ERROR:",
        error.response?.data || error.message
      );
    }
  };

  setupChatRoom();

}, [user?._id, ride?.driverId, ride?.rideId]);

useEffect(() => {
  const handleNewMessage = (message) => {
    console.log(" NEW MESSAGE ON USER PICKUP MAP:", message);

    setUnreadMessages(prev => prev + 1);

    playNotificationSound();
  };

  console.log("👂 USER PICKUP MAP LISTENING FOR newMessage");

  socket.on("newMessage", handleNewMessage);

  return () => {
    console.log("🧹 Removing USER PICKUP MAP newMessage listener");

    socket.off("newMessage", handleNewMessage);
  };
}, []);
//noti
const playNotificationSound = () => {
  const sound = new Sound(
    'message.mp3',
    Sound.MAIN_BUNDLE,
    error => {
      if (error) {
        console.log('❌ Failed to load notification sound:', error);
        return;
      }

      sound.play(success => {
        if (!success) {
          console.log('❌ Sound playback failed');
        }

        sound.release();
      });
    }
  );
};

  const [cancelModalVisible, setCancelModalVisible] = useState(false);
const [reason, setReason] = useState("");
const [unreadMessages, setUnreadMessages] = useState(0);
const [roomId, setRoomId] = useState(null);

  //Cancel ride
const cancelRide = () => {
  setCancelModalVisible(true);
};

// console.log("Ride Object:", ride);
// console.log("Ride ID:", ride.rideId);

const submitCancellation = () => {
  if (!reason.trim()) {
    Alert.alert("Reason Required", "Please enter a cancellation reason.");
    return;
  }

  console.log("Passenger Cancel Request", {
  rideId: ride.rideId,
  passengerId: user._id,
  cancellationReason: reason,
});

  socket.emit("cancelRideByPassenger", {
    rideId: ride.rideId,
    passengerId: user._id,
    cancellationReason: reason.trim(),
  });

  setCancelModalVisible(false);
  setReason("");
};

  //call driver
  const handleCallDriver = () => {
    if (!driver?.phoneNumber) {
      Alert.alert('Driver Number not available');
      return;
    }
    Linking.openURL(`tel:${driver.phoneNumber}`);
  };

  //chat with driver
  const openChat = () => {
    // Clear notification badge
    setUnreadMessages(0);
  
    if (!roomId) {
      console.log("❌ Room ID not available yet");
      return;
    }
  
    console.log("🔥 Opening Chat:", roomId);
  
    navigation.navigate("InboxStack", {
      screen: "ChatScreen",
      params: {
        roomId,
        driver,
        ride,
        passengerId: user?._id,
      },
    });
  };
  
 

  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [driverLocation, setDriverLocation] = useState(null);
  

  useEffect(() => {
  let mounted = true;

  const fetchDriverDetails = async () => {
    try {
      console.log("Fetching Driver:", ride?.driverId);

      const response = await getDriverDetails(ride.driverId);

      if (!mounted) return;

      setDriver(response.data);

      if (response.data?.driverProfile?.location) {
        setDriverLocation({
          latitude: response.data.driverProfile.location.coordinates[1],
          longitude: response.data.driverProfile.location.coordinates[0],
        });
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      if (mounted) {
        setLoading(false);
      }
    }
  };

  fetchDriverDetails();

  return () => {
    mounted = false;
  };
}, [ride?.driverId]);

  //listen cancellation
useEffect(() => {
  const handleRideCancelled = data => {
    console.log("INSIDE HANDLER");
    console.log(data);

    Alert.alert(
      "Ride Cancelled",
      data.message,
      [
        {
          text: "OK",
          onPress: () => navigation.popToTop(),
        },
      ],
      { cancelable: false }
    );
  };

  console.log(
    "Before:",
    socket.listeners("rideCancelled").length
  );

  socket.on("rideCancelled", handleRideCancelled);

  console.log(
    "After:",
    socket.listeners("rideCancelled").length
  );

  return () => {
    socket.off("rideCancelled", handleRideCancelled);
  };
}, [navigation]);
  //driver moved
useEffect(() => {
  const onDriverMoved = data => {
    console.log("driverMoved:", data);

    if (data.driverId !== ride?.driverId) {
      return;
    }

    setDriverLocation(prev => {
      if (
        prev &&
        prev.latitude === data.lat &&
        prev.longitude === data.lng
      ) {
        return prev;
      }

      return {
        latitude: data.lat,
        longitude: data.lng,
      };
    });
  };

  socket.on("driverMoved", onDriverMoved);

  return () => {
    socket.off("driverMoved", onDriverMoved);
  };
}, [ride?.driverId]);
  // Driver Arrived
  const [driverArrived, setDriverArrived] = useState(false);

 useEffect(() => {
  if (!driverLocation || driverArrived) return;

  const distance = getDistance(
    driverLocation.latitude,
    driverLocation.longitude,
    pickupLocation.latitude,
    pickupLocation.longitude,
  );

  console.log("Distance:", distance);

  if (distance <= 30) {
    setDriverArrived(true);

    Alert.alert("Driver Arrived", "Your driver has arrived.");
  }
}, [driverLocation, driverArrived]);

  //ride started
  useEffect(() => {
  const handleRideStarted = () => {
    Alert.alert("Ride Started", "Enjoy your ride!");
  };

  socket.on("rideStarted", handleRideStarted);

  return () => {
    socket.off("rideStarted", handleRideStarted);
  };
}, []);

  //ride completion
  useEffect(() => {
    socket.on('rideCompleted', data => {
      Alert.alert('Ride Completed', 'Thank you for riding!');

      navigation.replace('RatingScreen', {
        rideId: data.rideId,
        driverId: data.driverId
      });
    });

    return () => socket.off('rideCompleted');
  }, []);


  useEffect(() => {
 socket.onAny((event, data) => {
  console.log("Socket:", socket.id);
  console.log("EVENT RECEIVED:", event, data);
});

  return () => {
    socket.offAny();
  };
}, []);


  const { theme } = useContext(ThemeContext);

  const pickupLocation = {
    latitude: Number(ride?.pickup?.lat),
    longitude: Number(ride?.pickup?.lng),
  };

  const dropLocation = {
    latitude: Number(ride?.dropoff?.lat),
    longitude: Number(ride?.dropoff?.lng),
  };

 useEffect(() => {
  console.log("RIDE DATA", ride);
  console.log("DRIVER ID", ride?.driverId);
  console.log("PICKUP", pickupLocation);
  console.log("DROP", dropLocation);
}, []);

useEffect(() => {
  if (driver) {
    // console.log("Driver Name =", driver.driverProfile?.fullname);
    // console.log("Avatar =", driver.driverProfile?.avatar);
  }
}, [driver]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text>Loading Driver...</Text>
      </View>
    );
  }
  // console.log('Driver Name =', driver?.driverProfile?.fullname);
  // console.log('Avatar =', driver?.driverProfile?.avatar);
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <View style={styles.mapWrapper}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: pickupLocation.latitude,

            longitude: pickupLocation.longitude,

            latitudeDelta: 0.3,
            longitudeDelta: 0.3,
          }}
        >
          {/* Pickup Marker */}
          <Marker coordinate={pickupLocation} title="Pickup" pinColor="green" />

          {/* Drop Marker */}
          <Marker coordinate={dropLocation} title="Drop" pinColor="red" />

          {driverLocation && (
            <Marker
              coordinate={driverLocation}
              title="Driver"
              description={driver?.driverProfile?.fullname}
            >
              <Image
                source={require('../assets/car.png')}
                style={{
                  width: 50,
                  height: 45,
                  resizeMode: 'contain',
                }}
              />
            </Marker>
          )}

          {!driverArrived && driverLocation && (
            <Polyline
              coordinates={[driverLocation, pickupLocation]}
              strokeWidth={4}
            />
          )}

          <Polyline
            coordinates={[pickupLocation, dropLocation]}
            strokeWidth={4}
          />

          {/* <MapViewDirections
            origin={pickupLocation}
            destination={dropLocation}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={5}
            strokeColor={theme.primary}
          /> */}
        </MapView>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.card,
            borderColor: theme.primary,
          },
        ]}
      >
        <Text style={[styles.heading, { color: theme.text }]}>
          Ride Details
        </Text>

        <View style={styles.driverCard}>
          <Image
            source={{
              uri: driver?.driverProfile?.avatar,
            }}
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.driverName}>
              {driver?.driverProfile?.fullname}
            </Text>

            <Text style={styles.driverRating}>
              {driver?.driverProfile?.rating}⭐
            </Text>
          </View>
        </View>
        {/* OTP */}
        <View style={styles.otpContainer}>
          <Text style={styles.otpLabel}>RIDE OTP</Text>

          <Text style={styles.otpText}>{ride?.otp}</Text>
        </View>

        {/* Fare */}
        <Text style={[styles.text, { color: theme.text }]}>
          Fare: ₹{ride?.fare?.amount}
        </Text>

        {/* Distance */}
        <Text style={[styles.text, { color: theme.text }]}>
          Distance: {ride?.fare?.distance} km
        </Text>

        {/* Duration */}
        <Text style={[styles.text, { color: theme.text }]}>
          Duration: {ride?.fare?.duration} min
        </Text>

        {/* Status */}
        <Text style={[styles.text, { color: theme.text }]}>
          Status: {ride?.status}
        </Text>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.callButton}
            onPress={handleCallDriver}
          >
            <Text style={styles.buttonText}>Call Driver</Text>
          </TouchableOpacity>

          <View style={{ position: "relative", flex: 1, marginLeft: 5 }}>

  <TouchableOpacity
    style={styles.chatButton}
    onPress={openChat}
  >
    <Text style={styles.buttonText}>
      Chat Driver
    </Text>
  </TouchableOpacity>

  {unreadMessages > 0 && (
    <View style={styles.chatBadge}>
      <Text style={styles.chatBadgeText}>
        {unreadMessages > 99 ? "99+" : unreadMessages}
      </Text>
    </View>
  )}

</View>
        </View>

        <TouchableOpacity
  style={styles.cancelBtn}
  onPress={cancelRide}
>
  <Text style={styles.cancelText}>
    Cancel Ride
  </Text>
</TouchableOpacity>
      </View>

      <Modal
  visible={cancelModalVisible}
  transparent
  animationType="fade"
>
  <View
    style={{
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    }}
  >
    <View
      style={{
        width: "100%",
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 15,
        }}
      >
        Cancel Ride
      </Text>

      <TextInput
        placeholder="Why are you cancelling?"
        value={reason}
        onChangeText={setReason}
        multiline
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 10,
          minHeight: 90,
          textAlignVertical: "top",
        }}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 20,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setCancelModalVisible(false);
            setReason("");
          }}
          style={{
            flex: 1,
            backgroundColor: "#999",
            padding: 12,
            borderRadius: 10,
            alignItems: "center",
            marginRight: 10,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            Back
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={submitCancellation}
          style={{
            flex: 1,
            backgroundColor: "#E53935",
            padding: 12,
            borderRadius: 10,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            Cancel Ride
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
</Modal>
    </SafeAreaView>
  );
};

export default PickupMap;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  mapWrapper: {
    flex: 1,
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 20,
    overflow: 'hidden',
  },

  map: {
    flex: 1,
  },

  card: {
    marginHorizontal: 15,
    marginBottom: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 2,
    borderRadius: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
  },

  otpContainer: {
    backgroundColor: '#00bf63',
    borderRadius: 12,
    paddingVertical: 8,
    marginBottom: 8,
    alignItems: 'center',
  },

  otpLabel: {
    color: '#fff',
  },

  otpText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  callButton: {
    flex: 1,
    backgroundColor: '#00bf63',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 5,
  },

  chatButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: 5,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    marginBottom: 8,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    marginRight: 12,
  },

  driverName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },

  driverRating: {
    fontSize: 13,
    color: '#666',
  },
  cancelBtn: {
  marginTop: 15,
  backgroundColor: "#E53935",
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: "center",
},

cancelText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},
chatBadge: {
  position: "absolute",
  top: -8,
  right: -5,
  minWidth: 22,
  height: 22,
  borderRadius: 11,
  backgroundColor: "red",
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 5,
  zIndex: 10,
},

chatBadgeText: {
  color: "#fff",
  fontSize: 11,
  fontWeight: "bold",
},
});
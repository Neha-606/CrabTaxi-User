import React, { useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from "../Theme/ThemeContext";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';

import socket from '../utils/socket';

const MatchingDriver = ({ route, navigation }) => {
  const { rideId } = route.params;

  const { user } = useContext(AuthContext);
const { theme, isDark } = useContext(ThemeContext);

  const [showCancelModal, setShowCancelModal] = React.useState(false);

const [selectedReason, setSelectedReason] = React.useState("");

const [otherReason, setOtherReason] = React.useState("");

const CANCEL_REASONS = [
  "Driver is taking too long",
  "Booked by mistake",
  "Wrong pickup location",
  "Changed my mind",
  "Driver asked me to cancel",
  "Other",
];

 useEffect(() => {
  const handleRideAccepted = data => {
    console.log("DRIVER ACCEPTED:", data);

    if (data.rideId !== rideId) return;

    console.log("Navigating with:", data);

    navigation.replace("PickupMap", {
      ride: data,
    });
  };

  const handleRideCancelled = data => {
    console.log("MATCHING DRIVER: rideCancelled", data);

    Alert.alert(
      "Ride Cancelled",
      data.message || "Ride cancelled successfully.",
      [
        {
          text: "OK",
          onPress: () => navigation.popToTop(),
        },
      ],
      { cancelable: false }
    );
  };

  const handleRideError = error => {
    console.log("RIDE ERROR:", error);
    Alert.alert("Error", error.message);
  };

  socket.on("rideAccepted", handleRideAccepted);
  socket.on("rideCancelled", handleRideCancelled);
  socket.on("rideError", handleRideError);

  return () => {
    socket.off("rideAccepted", handleRideAccepted);
    socket.off("rideCancelled", handleRideCancelled);
    socket.off("rideError", handleRideError);
  };
}, [rideId, navigation]);

  useEffect(() => {
    if (!user?._id) return;

    socket.emit('user-online', user._id);

    console.log('USER ONLINE:', user._id);
  }, [user]);

  const cancelRide = () => {
  setShowCancelModal(true);
};

// console.log("Ride Object:", ride);
// console.log("Ride ID:", ride.rideId);
// console.log("Ride _id:", ride._id);

const submitCancellation = () => {
  let reason = selectedReason;

  if (!reason) {
    Alert.alert("Select a reason");
    return;
  }

  if (reason === "Other") {
    if (!otherReason.trim()) {
      Alert.alert("Please enter a reason");
      return;
    }

    reason = otherReason;
  }

  socket.emit("cancelRideByPassenger", {
    rideId,
    passengerId: user._id,
    cancellationReason: reason,
  });

  setShowCancelModal(false);

  setSelectedReason("");
  setOtherReason("");
};

  return (
    <View
  style={[
    styles.container,
    {
      backgroundColor: theme.background,
    },
  ]}
>
      <ActivityIndicator size="large" />

      <Text
  style={[
    styles.title,
    {
      color: theme.text,
    },
  ]}
>
  Searching Driver...
</Text>

      <Text
  style={[
    styles.subtitle,
    {
      color: theme.text,
      opacity: 0.7,
    },
  ]}
>
  Please wait while we find nearby drivers
</Text>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={cancelRide}>
        <Text style={styles.cancelText}>Cancel Ride</Text>
      </TouchableOpacity>

      <Modal
  visible={showCancelModal}
  transparent
  animationType="slide"
>
 <View
  style={[
    styles.modalOverlay,
    {
      backgroundColor: "rgba(0,0,0,0.5)",
    },
  ]}
>
   <View
  style={[
    styles.modalContainer,
    {
      backgroundColor: theme.background,
    },
  ]}
>

      <Text
  style={[
    styles.modalTitle,
    {
      color: theme.text,
    },
  ]}
>
  Why are you cancelling?
</Text>

      {CANCEL_REASONS.map(reason => (
        <TouchableOpacity
          key={reason}
          style={styles.reasonRow}
          onPress={() => setSelectedReason(reason)}
        >
          <Text
  style={[
    styles.reasonText,
    {
      color: theme.text,
    },
  ]}
>
  {selectedReason === reason ? "🔘 " : "⚪ "}
  {reason}
</Text>
        </TouchableOpacity>
      ))}

      {selectedReason === "Other" && (
        <TextInput
  placeholder="Enter reason"
  placeholderTextColor={isDark ? "#888" : "#666"}
  value={otherReason}
  onChangeText={setOtherReason}
  style={[
    styles.input,
    {
      backgroundColor: theme.background,
      color: theme.text,
      borderColor: "#999",
    },
  ]}
/>
      )}

      <TouchableOpacity
  style={[
    styles.submitButton,
    {
      backgroundColor: theme.primary,
    },
  ]}
  onPress={submitCancellation}
>
        <Text style={styles.submitText}>
          Cancel Ride
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setShowCancelModal(false)}
      >
        <Text
  style={{
    marginTop: 15,
    textAlign: "center",
    color: theme.text,
  }}
>
  Close
</Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>
    </View>
  );
};

export default MatchingDriver;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },

  cancelButton: {
    marginTop: 40,
    backgroundColor: '#E53935',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },

  cancelText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  modalOverlay: {
  flex: 1,
  justifyContent: "flex-end",
  backgroundColor: "rgba(0,0,0,0.5)",
},

modalContainer: {
  backgroundColor: "#fff",
  padding: 20,
  borderTopLeftRadius: 20,
  borderTopRightRadius: 20,
},

modalTitle: {
  fontSize: 20,
  fontWeight: "bold",
  marginBottom: 15,
},

reasonRow: {
  paddingVertical: 12,
},

reasonText: {
  fontSize: 16,
},

input: {
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 10,
  padding: 10,
  marginTop: 10,
},

submitButton: {
  marginTop: 20,
  backgroundColor: "#E53935",
  padding: 14,
  borderRadius: 10,
  alignItems: "center",
},

submitText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},
});
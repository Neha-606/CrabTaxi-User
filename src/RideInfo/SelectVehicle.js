import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Ionicons";
import { ThemeContext } from "../Theme/ThemeContext";

const SelectVehicle = ({ navigation, route }) => {
  const { theme } = useContext(ThemeContext);

  const {
    pickup,
    destination,
    distance,
    pickupLat,
    pickupLng,
    dropLat,
    dropLng,
    rideId,
    rideDate,
    rideTime,
  } = route.params;

  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const vehicles = [
    {
      id: 1,
      name: "Sedan Small Car",
      type: "SEDAN",
    },
    {
      id: 2,
      name: "SUV",
      type: "SUV",
    },
    {
      id: 3,
      name: "Mini",
      type: "MINI",
    },
  ];

  const handleConfirm = () => {
    if (!selectedVehicle) {
      Alert.alert("Error", "Please select a vehicle");
      return;
    }

    const vehicle = vehicles.find(
      (v) => v.id === selectedVehicle
    );

    navigation.navigate("MatchingDriver", {
      rideId,

      pickup,
      destination,
      distance,

      pickupLat,
      pickupLng,

      dropLat,
      dropLng,

      rideDate,
      rideTime,

      vehicleType: vehicle?.type,
      vehicleName: vehicle?.name,
    });
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-back"
            size={28}
            color={theme.primary}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.headerTitle,
            { color: theme.text },
          ]}
        >
          Choose Vehicle
        </Text>

        <View style={{ width: 28 }} />
      </View>

      {vehicles.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={[
            styles.card,
            {
              borderColor: theme.primary,
              backgroundColor:
                selectedVehicle === item.id
                  ? theme.primary
                  : theme.selectedCard,
            },
          ]}
          onPress={() => setSelectedVehicle(item.id)}
        >
          <Text
            style={[
              styles.vehicleText,
              {
                color:
                  selectedVehicle === item.id
                    ? theme.buttonText
                    : theme.text,
              },
            ]}
          >
            {item.name}
          </Text>

          <View
            style={[
              styles.priceIcon,
              {
                borderColor: theme.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.priceText,
                {
                  color: theme.primary,
                },
              ]}
            >
              $
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[
          styles.confirmBtn,
          { backgroundColor: theme.primary },
        ]}
        onPress={handleConfirm}
      >
        <Text
          style={[
            styles.confirmText,
            { color: theme.buttonText },
          ]}
        >
          Confirm
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 40,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 20,
    height: 65,
    marginBottom: 20,
  },

  vehicleText: {
    fontSize: 16,
    fontWeight: "600",
  },

  priceIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },

  priceText: {
    fontSize: 16,
    fontWeight: "700",
  },

  confirmBtn: {
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 30,
  },

  confirmText: {
    fontSize: 18,
    fontWeight: "600",
  },
});

export default SelectVehicle;
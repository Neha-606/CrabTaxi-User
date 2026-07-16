import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemeContext } from "../Theme/ThemeContext";
import {submitDriverRating} from "../api/ratingApi"

const RatingScreen = ({ navigation, route }) => {
  const { theme } = useContext(ThemeContext);

  const { rideId, driverId } = route.params;

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

 const submitRating = async () => {
  if (rating === 0) {
    Alert.alert("Please give a rating");
    return;
  }

  console.log("rideId:", rideId);
  console.log("driverId:", driverId);
  console.log("rating:", rating);
  console.log("review:", review);

  try {
    const response = await submitDriverRating(
  rideId,
  {
    rating,
    review,
  }
);

    console.log("Rating Response:", response.data);

    Alert.alert(
      "Thank You",
      "Your feedback has been submitted.",
      [
        {
          text: "OK",
          onPress: () => navigation.popToTop(),
        },
      ]
    );

  } catch (error) {
    console.log(error.response?.data);
    Alert.alert("Something went wrong");
  }
};

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        Rate Your Driver
      </Text>

      <Text style={[styles.subtitle, { color: theme.text }]}>
        How was your ride?
      </Text>

      <View style={styles.starRow}>
        {[1, 2, 3, 4, 5].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setRating(item)}
          >
            <Ionicons
              name={item <= rating ? "star" : "star-outline"}
              size={45}
              color="#FFD700"
            />
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={[
          styles.input,
          {
            color: theme.text,
            borderColor: theme.primary,
          },
        ]}
        placeholder="Write your feedback..."
        placeholderTextColor="#999"
        multiline
        value={review}
        onChangeText={setReview}
      />

      <TouchableOpacity
        style={styles.submitButton}
        onPress={submitRating}
      >
        <Text style={styles.buttonText}>
          Submit
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.skipText}>
          Skip
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default RatingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 35,
  },

  starRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    minHeight: 120,
    textAlignVertical: "top",
    marginBottom: 25,
  },

  submitButton: {
    backgroundColor: "#00bf63",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  skipButton: {
    marginTop: 20,
    alignItems: "center",
  },

  skipText: {
    color: "#666",
    fontSize: 16,
  },
});
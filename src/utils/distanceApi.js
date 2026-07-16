import axios from "axios";

const API_KEY = "dbd4aff3101b49539fc873cc3211d285";

// Convert address to coordinates
export const getCoordinates = async (place) => {
  try {
    const res = await axios.get(
      "https://api.geoapify.com/v1/geocode/search",
      {
        params: {
          text: place,
          apiKey: API_KEY,
        },
      }
    );

    const data =
      res.data.features[0].geometry.coordinates;

    return {
      lng: data[0],
      lat: data[1],
    };
  } catch (err) {
    console.log("Geocoding error:", err);
    return null;
  }
};

export const getDistance = async (
  pickupLat,
  pickupLng,
  destinationAddress
) => {
  try {
    const destinationCoords =
      await getCoordinates(destinationAddress);

    if (!destinationCoords) {
      return null;
    }

    const response = await axios.get(
      "https://api.geoapify.com/v1/routing",
      {
        params: {
          waypoints: `${pickupLat},${pickupLng}|${destinationCoords.lat},${destinationCoords.lng}`,
          mode: "drive",
          apiKey: API_KEY,
        },
      }
    );

    const route =
      response.data.features[0].properties;

    return {
      distanceKm: route.distance / 1000,
      destinationLat: destinationCoords.lat,
      destinationLng: destinationCoords.lng,
    };
  } catch (error) {
    console.log(
      "Distance calculation error:",
      error
    );
    return null;
  }
};
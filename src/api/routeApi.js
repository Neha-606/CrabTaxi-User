export const getRoute = async (
  pickupLat,
  pickupLng,
  destinationLat,
  destinationLng
) => {
  try {
    const response = await fetch(
      "https://api.openrouteservice.org/v2/directions/driving-car/geojson",
      {
        method: "POST",
        headers: {
          Authorization: "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6ImE0ZmVlMmE5MTY5MjRhNzNhMTFhYTliZTczOGZhNjkxIiwiaCI6Im11cm11cjY0In0=",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          coordinates: [
            [pickupLng, pickupLat],
            [destinationLng, destinationLat],
          ],
        }),
      }
    );

    const data = await response.json();

    return data.features[0].geometry.coordinates.map(
      ([lng, lat]) => ({
        latitude: lat,
        longitude: lng,
      })
    );
  } catch (error) {
    console.log(error);
    return [];
  }
};
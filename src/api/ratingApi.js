import API from "./API";

export const submitDriverRating = (rideId, data) => {
  return API.post(`/api/v1/ride/${rideId}/rating`, data);
};
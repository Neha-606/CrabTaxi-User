import API from "./API";
import AsyncStorage from '@react-native-async-storage/async-storage';

// Calculate Fare
export const calculateFare = async data => {
  try {
    const response = await API.post('/api/v1/ride/calculate-fare', data);

    console.log('RESPONSE:', response.data);

    return response.data;
  } catch (error) {
    console.log('STATUS:', error.response?.status);
    console.log('DATA:', error.response?.data);
    console.log('MESSAGE:', error.message);

    throw error;
  }
};

//create ride

export const createRide = async rideData => {
  try {
    const response = await API.post('/api/v1/ride/create', rideData);

    console.log('CREATE RIDE RESPONSE:', response.data);

    return response.data;
  } catch (error) {
    console.log('CREATE RIDE ERROR:', error.response?.data || error.message);

    throw error;
  }
};

//  UPDATE RIDER PROFILE
export const updateRiderProfile = async formData => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await API.post(
      '/api/v1/rider/rider-profile', 
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      },
    );

    console.log('UPDATE PROFILE RESPONSE:', response.data);

    return response.data;
  } catch (error) {
    console.log('RIDER PROFILE ERROR:', error.response?.data || error.message);

    throw error;
  }
};

//  CHANGE PHONE NUMBER
export const changePhoneNumber = async data => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await API.patch(
      '/api/v1/users/change-phone-number',
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.log('CHANGE PHONE ERROR:', error.response?.data || error.message);

    throw error;
  }
};

//  GET RIDER PROFILE
export const getRiderProfile = async () => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await API.get('/api/v1/rider/rider-profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('GET PROFILE RESPONSE:', response.data);

    return response.data;
  } catch (error) {
    console.log('GET PROFILE ERROR:', error.response?.data || error.message);

    throw error;
  }
};


// GET NEARBY DRIVERS
export const getNearbyDrivers = async (lat, lng, vehicleCategory) => {
  try {
    console.log("========== NEARBY DRIVER REQUEST ==========");
    console.log("LAT:", lat);
    console.log("LNG:", lng);
    console.log("VEHICLE CATEGORY:", vehicleCategory);

    const response = await API.get(
      "/api/v1/rider/nearby-drivers",
      {
        params: {
          lat,
          lng,
          vehicleCategory,
        },
      }
    );

    console.log("========== NEARBY DRIVER RESPONSE ==========");
    console.log(JSON.stringify(response.data, null, 2));

    return response.data;
  } catch (error) {
    console.log(
      "NEARBY DRIVER ERROR:",
      error.response?.data || error.message
    );

    throw error;
  }
};

//driver profile
export const getDriverDetails = async driverId => {
  const response = await API({
    method: 'GET',
    url: `/api/v1/rider/driver-profile?driverId=${driverId}`,
  });

  return response.data;
};

// Past ride history
export const getUserRideHistory = async ({
  page = 1,
  limit = 10,
  status,
} = {}) => {
  try {
    const params = {
      page,
      limit,
    };

    if (status) {
      params.status = status;
    }

    const response = await API.get('/api/v1/rider/history', {
      params,
    });

    return response.data;
  } catch (error) {
    console.log(
      'GET USER RIDE HISTORY ERROR:',
      error?.response?.data || error.message
    );

    throw error;
  }
};
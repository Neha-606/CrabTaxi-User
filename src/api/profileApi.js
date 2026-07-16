import API from './API';
import AsyncStorage from "@react-native-async-storage/async-storage";

// Create RIDER PROFILE
export const RiderProfile = async formData => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await API.post('/api/v1/rider/rider-profile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('UPDATE PROFILE RESPONSE:', response.data);

    return response.data;
  } catch (error) {
    console.log('RIDER PROFILE ERROR:', error.response?.data || error.message);

    throw error;
  }
};

//  GET RIDER PROFILE
export const getRiderProfile = async () => {
  const response = await API.get("/api/v1/rider/rider-profile");
  return response.data;
};

// UPDATE FULL NAME , GENDER AND AVATAR
export const changeFullname = data =>
  API.patch('/api/v1/rider/change-fullname', data);

export const changeGender = data =>
  API.patch('/api/v1/rider/change-gender', data);

export const changeAvatar = formData =>
  API.patch('/api/v1/rider/change-avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

// UPDATE EMAIL AND PHONE NUMBER
export const changeEmail = data => API.post('/api/v1/users/change-email', data);

export const changePhoneNumber = data =>
  API.post('/api/v1/users/change-phone-number', data);

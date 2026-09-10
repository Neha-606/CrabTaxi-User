import API from "./API";
import AsyncStorage from "@react-native-async-storage/async-storage";


// LOGIN
export const loginUser = async (data) => {
  const response = await API.post("/api/v1/users/login", data);

  const token = response.data.data.accessToken;
  const user = response.data.data.user;

  await AsyncStorage.setItem("token", token);
  await AsyncStorage.setItem("user", JSON.stringify(user));

  return response.data;
};


// REGISTER
export const registerUser = async (data) => {
  const response = await API.post("/api/v1/users/register", data);
  return response.data;
};




export const logoutUser = async () => {
  try {

    const response = await API.post("/api/v1/users/logout");

    return response.data;

  } catch (error) {

    console.log(
      "LOGOUT ERROR:",
      error.response?.data || error.message
    );

    throw error;
  }
};

export const changePassword = async (data) => {
  const token = await AsyncStorage.getItem("token");

  const response = await API.post(
    "/api/v1/users/change-password",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const forgotPassword = async (email) => {
  try {
    const response = await API.post("/api/v1/users/forgot-password", {email: email});

    return response.data;
  } catch (error) {
    console.log("Forgot Password Error:", error.response?.data || error.message);

    throw error.response?.data || error.message;
  }
};

//verifyEmailOtp
export const verifyEmailOtp = async (email, otp) => {
  const response = await API.post("/api/v1/users/verify-email", {
    email,
    otp,
  });

  return response.data;
};

//resendVerificationOtp
export const resendVerificationOtp = async (email) => {
  const response = await API.post("/api/v1/users/resend-verification", {
    email,
  });

  return response.data;
};

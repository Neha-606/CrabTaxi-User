import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Welcome from "../screens/Welcome";
import Login from "../Authentication/Login";
import Register from "../Authentication/Register";
import OtpScreen from "../Authentication/OtpScreen";
import DrawerNavigator from "./DrawerNavigator";
import SplashScreen from "../screens/SplashScreen"

const Stack = createStackNavigator();

export default function AppNavigator() {

  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        setInitialRoute("Main");
      } else {
        setInitialRoute("Splash");
      }
    };

    checkLogin();
  }, []);

  if (initialRoute === null) {
    return null;
  }

  return (
     <NavigationContainer >
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="OtpScreen" component={OtpScreen} />
        <Stack.Screen name="Main" component={DrawerNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
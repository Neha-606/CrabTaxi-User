import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import Activity from '../RideHistory/Acitivity';
import UpcomingRides from '../RideHistory/UpcomingRides';
import PastRides from '../RideHistory/PastRides';
import RideDetails from '../RideHistory/RideHistoryDetails';

const Stack = createStackNavigator();

const RideHistoryStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      
      <Stack.Screen
        name="Activity"
        component={Activity}
      />

      <Stack.Screen
        name="UpcomingRides"
        component={UpcomingRides}
      />

      <Stack.Screen
        name="PastRides"
        component={PastRides}
      />

      <Stack.Screen
        name="RideDetails"
        component={RideDetails}
      />

    </Stack.Navigator>
  );
};

export default RideHistoryStackNavigator;
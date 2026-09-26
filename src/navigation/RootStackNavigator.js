import {Text, View} from 'react-native';
import React, {Component} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import IMEIscreen from '../screens/IMEIscreen';
import DashboardScreen from '../screens/DashboardScreen';
import TestMobileScreen from '../screens/TestMobileScreen';
import TestSingleModuleScreen from '../screens/TestSingleModuleScreen';

const RootStack = createNativeStackNavigator();

export const DashboardNavigator = () => {
  return (
    <RootStack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="DashboardScreen">
      <RootStack.Screen name="DashboardScreen" component={DashboardScreen} />
    </RootStack.Navigator>
  );
};

export const TestMobileNavigator = () => {
  return (
    <RootStack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="TestMobileScreen">
      <RootStack.Screen name="TestMobileScreen" component={TestMobileScreen} />
    </RootStack.Navigator>
  );
};
export const TestSingleScreenNavigator = () => {
  return (
    <RootStack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="TestSingleModuleScreen">
      <RootStack.Screen
        name="TestSingleModuleScreen"
        component={TestSingleModuleScreen}
      />
    </RootStack.Navigator>
  );
};

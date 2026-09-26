import {Text, View} from 'react-native';
import React, {Component} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import RootStackNavigator from './RootStackNavigator';
import AuthStackNavigator from './AuthStackNavigator';
import {store} from '../redux/store';
import {useSelector} from 'react-redux';
import BottomTabNavigator from './BottomTabNavigator';
import IMEIscreen from '../screens/IMEIscreen';
import MicTestScreen from '../screens/MicTestScreen';
import RotateScreen from '../screens/RotateScreen';
import ReportScreen from '../screens/ReportScreen';
import TouchScreen from '../screens/TouchScreen';
import DrawCanvasScreen from '../screens/DrawCanvasScreen';
import TestSingleModuleScreen from '../screens/TestSingleModuleScreen';
const Stack = createNativeStackNavigator();

export default function AppStack() {
  const isLoggedin = useSelector(state => state.loginReducer.isLoggedin);

  store.getState().loginReducer.isLoggedin;

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      {!isLoggedin ? (
        <Stack.Screen name="AuthStack" component={AuthStackNavigator} />
      ) : (
        <>
          <Stack.Screen name="IMEIscreen" component={IMEIscreen} />
          <Stack.Screen name="MicTestScreen" component={MicTestScreen} />
          <Stack.Screen name="Rotate" component={RotateScreen} />
          <Stack.Screen name="Report" component={ReportScreen} />
          <Stack.Screen name="Touch" component={TouchScreen} />
          <Stack.Screen
            name="TestSingleModuleScreen"
            component={TestSingleModuleScreen}
          />
          <Stack.Screen name="DrawCanvas" component={DrawCanvasScreen} />
          <Stack.Screen name="BottomTabStack" component={BottomTabNavigator} />
        </>
      )}
    </Stack.Navigator>
  );
}

import { Text, View } from 'react-native'
import React, { Component } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import AppStack from './AppStack';
import { navigationRef } from '../helper/NavigationRoot';

export default class AppNavigationContainer extends Component {
  render() {
    return (
      <NavigationContainer ref={navigationRef}>
        <AppStack></AppStack>
      </NavigationContainer>
    )
  }
}
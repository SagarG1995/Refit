import { Text, View,StatusBar, PermissionsAndroid } from 'react-native'
import React, { Component } from 'react'
import SplashScreen from 'react-native-splash-screen';
import AppNavigationContainer from './src/navigation/AppNavigationContainer';
import colors from './src/utils/colors';
import { Provider } from 'react-redux';
import {store} from './src/redux/store'
import { checkAllPermission } from './src/permissions/checkAllPermission';
import { _requestPermission } from './src/permissions/requestPermission';

export default class App extends Component {

  componentDidMount(){
    SplashScreen.hide();        
    checkAllPermission()  
  }


  render() {
    return (
      <Provider store={store}>
      <View style={{ flex: 1 }}>
        <StatusBar backgroundColor={colors.primary_blue} barStyle="light-content" />
        <AppNavigationContainer></AppNavigationContainer>
      </View>
      </Provider>
    )
  }
}
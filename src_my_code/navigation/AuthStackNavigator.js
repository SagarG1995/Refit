import { Text, View } from 'react-native'
import React, { Component } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import LoginScreen from '../screens/LoginScreen'


const AuthStack = createNativeStackNavigator()

export default class AuthStackNavigator extends Component {
    render() {
        return (
            <AuthStack.Navigator screenOptions={{ headerShown: false }} initialRouteName="LoginScreen">
                <AuthStack.Screen name='LoginScreen' component={LoginScreen} />
            </AuthStack.Navigator>
        )
    }
}
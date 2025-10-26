import React from 'react'
import { StyleSheet } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import HomeScreen from '../screens/Home/HomeScreen'
import AccountScreen from '../screens/Account/AccountScreen'
import ProfileScreen from '../screens/Profile/ProfileScreen'

export type RootStackParamList = {
  Home: undefined
  Account: undefined
  Profile: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>()

const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Account" component={AccountScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  )
}

export default AppNavigator

const styles = StyleSheet.create({})
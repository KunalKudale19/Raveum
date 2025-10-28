import React from 'react'
import { StyleSheet } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import HomeScreen from '../screens/Home/HomeScreen'
import AccountScreen from '../screens/Account/AccountScreen'
import ProfileScreen from '../screens/Profile/ProfileScreen'
import PropertyDetailScreen from '../screens/Home/PropertyDetailScreen'

export type RootStackParamList = {
  Home: undefined
  Account: undefined
  Profile: undefined
  PropertyDetail: { property: Property }
}

type Property = {
  name?: string
  address?: string
  propertyType?: string
  propertyPrice?: string | number
  IPOProperty?: string | number
  capRatePercentage?: string | number
  rentalYeild?: string | number
  thumbnail?: string
  grade?: string
  builtYear?: number
  builtUpArea?: string | number
}

const Stack = createNativeStackNavigator<RootStackParamList>()

const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Account" component={AccountScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="PropertyDetail" component={PropertyDetailScreen} />
    </Stack.Navigator>
  )
}

export default AppNavigator

const styles = StyleSheet.create({})
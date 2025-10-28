import { StyleSheet, Text, View, ScrollView, Image } from 'react-native'
import React from 'react'
import { RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

// Types from HomeScreen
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

type RootStackParamList = {
  PropertyDetail: { property: Property }
}

type PropertyDetailScreenProps = {
  route: RouteProp<RootStackParamList, 'PropertyDetail'>
  navigation: NativeStackNavigationProp<RootStackParamList, 'PropertyDetail'>
}

const formatUSD = (value: string | number | undefined) => {
  const num = Number(value) || 0
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num)
  } catch (e) {
    return `$${num.toLocaleString()}`
  }
}

const normalizeArea = (area?: string | number) => {
  const num = Number(area) || 0
  return `${num.toLocaleString()} sq ft`
}

const PropertyDetailScreen: React.FC<PropertyDetailScreenProps> = ({ route }) => {
  const { property } = route.params
  const price = property.propertyPrice ?? property.IPOProperty
  const cap = property.capRatePercentage ?? property.rentalYeild

  return (
    <ScrollView style={styles.container}>
      {property.thumbnail && (
        <Image
          source={{ uri: property.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <View style={styles.content}>
        <Text style={styles.name}>{property.name}</Text>
        <Text style={styles.address}>{property.address}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Price:</Text>
          <Text style={styles.value}>{formatUSD(price)}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Type:</Text>
          <Text style={styles.value}>{property.propertyType}</Text>
        </View>

        {cap && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Cap Rate:</Text>
            <Text style={styles.value}>{cap}%</Text>
          </View>
        )}

        {property.grade && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Grade:</Text>
            <Text style={styles.value}>{property.grade}</Text>
          </View>
        )}

        <View style={styles.infoRow}>
          <Text style={styles.label}>Built:</Text>
          <Text style={styles.value}>
            {property.builtYear || 'N/A'} • {normalizeArea(property.builtUpArea)}
          </Text>
        </View>
      </View>
    </ScrollView>
  )
}

export default PropertyDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 250,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  address: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    flex: 2,
    textAlign: 'right',
  },
})
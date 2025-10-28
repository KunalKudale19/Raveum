import React, { useEffect, useState, useRef } from 'react'
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Alert,
} from 'react-native'
import Icon from 'react-native-vector-icons/MaterialIcons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createProperty } from '../../api/api'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

type RootStackParamList = {
  Home: undefined
  PropertyDetail: { property: Property }
}

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>
}

const FALLBACK_IMAGE = 'http://cdn.raveum.com/public/placeholder/property-placeholder.jpg'
const ASSET_BASE = 'http://cdn.raveum.com'

const ImageWithFallback = ({ source, style, ...props }: Image['props']) => {
  const [hasError, setHasError] = useState(false)

  return (
    <Image
      {...props}
      source={hasError ? { uri: FALLBACK_IMAGE } : source}
      style={style}
      onError={() => setHasError(true)}
    />
  )
}

const buildImageUrl = (path?: string) => {
  if (!path) return undefined
  if (path.startsWith('http')) return path
  // Remove leading slash if present but keep public/ prefix
  const cleanPath = path.replace(/^\//, '')
  return `${ASSET_BASE}/${cleanPath}`
}

const normalizeArea = (area?: string | number) => {
  const num = Number(area) || 0
  return `${num.toLocaleString()} sq ft`
}

type Property = {
  _id?: string
  name?: string
  address?: string
  propertyType?: string
  propertyPrice?: string | number
  IPOProperty?: string | number
  capRatePercentage?: string | number
  rentalYeild?: string | number
  thumbnail?: string
  availabilityStatus?: string
  popular?: boolean
  earlyAccess?: boolean
  grade?: string
  builtYear?: number
  builtUpArea?: string | number
}

const { width: SCREEN_WIDTH } = Dimensions.get('window')

const formatUSD = (value: string | number | undefined) => {
  const num = Number(value) || 0
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num)
  } catch (e) {
    // Fallback
    return `$${num.toLocaleString()}`
  }
}

const STORAGE_KEYS = {
  PROPERTIES: 'properties',
  FAVORITES: 'favorites',
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [properties, setProperties] = useState<Property[] | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [showFavorites, setShowFavorites] = useState(false)
  const [isError, setIsError] = useState<boolean>(false)
  const flatListRef = useRef<FlatList>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const [filteredProperties, setFilteredProperties] = useState<Property[] | null>(null)

  useEffect(() => {
    const filterProperties = async () => {
      if (!properties) return

      if (!showFavorites) {
        setFilteredProperties(properties)
        return
      }

      const favorites = await getFavorites()
      const filtered = properties.filter(item =>
        favorites.has(item._id || item.name || '')
      )
      setFilteredProperties(filtered)
    }

    filterProperties()
  }, [properties, showFavorites])  // Load favorites from AsyncStorage
  useEffect(() => {
    const loadInitialFavorites = async () => {
      const initialFavorites = await getFavorites()
      setFavorites(initialFavorites as Set<string>)
    }
    loadInitialFavorites()
  }, [])

  const getFavorites = async () => {
    try {
      const storedFavorites = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES)
      return storedFavorites ? new Set(JSON.parse(storedFavorites)) : new Set()
    } catch (error) {
      console.error('Error loading favorites:', error)
      return new Set()
    }
  }

  const toggleFavorite = async (propertyId: string) => {
    try {
      const currentFavorites = await getFavorites()
      const newFavorites = new Set(currentFavorites)

      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId)
      } else {
        newFavorites.add(propertyId)
      }

      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify([...newFavorites]))
      // Update state after successful save
      setFavorites(newFavorites)
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  const checkIsFavorite = async (propertyId: string) => {
    const favorites = await getFavorites()
    return favorites.has(propertyId)
  }

  const loadCachedProperties = async () => {
    try {
      const cachedData = await AsyncStorage.getItem(STORAGE_KEYS.PROPERTIES)
      if (cachedData) {
        return JSON.parse(cachedData)
      }
      return null
    } catch (error) {
      console.error('Error loading cached properties:', error)
      return null
    }
  }

  const savePropertiesToCache = async (data: Property[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(data))
    } catch (error) {
      console.error('Error caching properties:', error)
    }
  }

  useEffect(() => {
    const payload = { sample: true }

    const fetchData = async () => {
      setLoading(true)
      setIsError(false)

      try {
        // Try to load cached data first
        const cachedData = await loadCachedProperties()
        if (cachedData) {
          setProperties(cachedData)
        }

        // Fetch fresh data from API
        const { data, error } = await createProperty(payload)

        if (data) {
          // normalize many possible shapes to an array
          let items: Property[] = []
          if (Array.isArray(data)) items = data
          else if (Array.isArray((data as any).data)) items = (data as any).data
          else if ((data as any).properties && Array.isArray((data as any).properties)) items = (data as any).properties
          else items = [data]

          setProperties(items)
          savePropertiesToCache(items) // Cache the new data
          console.log('createProperty success:', data)
        } else {
          console.error('createProperty error:', error)
          if (!cachedData) {
            setProperties([])
            setIsError(true)
          }
          Alert.alert(
            'Connection Error',
            'Unable to fetch latest properties. ' + (cachedData ? 'Showing cached data.' : 'Please try again later.'),
            [{ text: 'OK' }]
          )
        }
      } catch (error) {
        console.error('Fetch error:', error)
        setIsError(true)
        if (!properties) {
          setProperties([])
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const PropertyCard: React.FC<{
    item: Property;
    onToggleFavorite: (id: string) => Promise<void>;
    onPress: () => void;
  }> = ({ item, onToggleFavorite, onPress }) => {
    const [isFavorite, setIsFavorite] = useState(false)
    const imageUrl = buildImageUrl(item.thumbnail)
    const price = item.propertyPrice ?? item.IPOProperty
    const cap = item.capRatePercentage ?? item.rentalYeild

    useEffect(() => {
      const checkFavorite = async () => {
        const isFav = await checkIsFavorite(item._id || item.name || '')
        setIsFavorite(isFav)
      }
      checkFavorite()
    }, [item._id, item.name])

    const handleToggleFavorite = async (e: any) => {
      e.stopPropagation()
      await onToggleFavorite(item._id || item.name || '')
      setIsFavorite(!isFavorite)
    }

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={onPress}
        accessibilityLabel={`View details for ${item.name}`}
        accessibilityHint="Opens the detailed view of this property"
      >
        {imageUrl ? (
          <ImageWithFallback source={{ uri: imageUrl }} style={styles.thumbnail} resizeMode="cover" />
        ) : (
          <ImageWithFallback source={{ uri: FALLBACK_IMAGE }} style={styles.thumbnail} resizeMode="cover" />
        )}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleToggleFavorite}
          accessibilityLabel={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Icon
            name={isFavorite ? "favorite" : "favorite-border"}
            size={24}
            color={isFavorite ? "#FF4444" : "#666"}
          />
        </TouchableOpacity>
        <View style={styles.badges}>
          {item.availabilityStatus && (
            <View
              style={[
                styles.chip,
                {
                  backgroundColor:
                    item.availabilityStatus.toLowerCase() === 'soldout' ? '#FFE5E5' : '#E5FFE9',
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: item.availabilityStatus.toLowerCase() === 'soldout' ? '#FF4444' : '#00994C',
                  },
                ]}
              >
                {item.availabilityStatus}
              </Text>
            </View>
          )}
          {item.popular && (
            <View style={[styles.chip, { backgroundColor: '#FFF3E5' }]}>
              <Text style={[styles.chipText, { color: '#FF8C00' }]}>Popular</Text>
            </View>
          )}
          {item.earlyAccess && (
            <View style={[styles.chip, { backgroundColor: '#E5F0FF' }]}>
              <Text style={[styles.chipText, { color: '#0066CC' }]}>Early Access</Text>
            </View>
          )}
          {item.grade && (
            <View style={[styles.chip, { backgroundColor: '#F5E5FF' }]}>
              <Text style={[styles.chipText, { color: '#8800CC' }]}>Grade {item.grade}</Text>
            </View>
          )}
        </View>
        <View style={styles.cardBody}>
          <Text numberOfLines={1} style={styles.title}>
            {item.name}
          </Text>
          <Text numberOfLines={1} style={styles.address}>
            {item.address}
          </Text>
          <Text style={styles.meta}>
            {item.propertyType} • {formatUSD(price)}
          </Text>
          <Text style={styles.metaSecondary}>
            Cap: {cap ?? '-'}% • Built {item.builtYear || 'N/A'} • {normalizeArea(item.builtUpArea)}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>
          {showFavorites ? 'Favorite Properties' : 'Featured Properties'}
        </Text>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFavorites(!showFavorites)}
          accessibilityLabel={showFavorites ? "Show all properties" : "Show favorite properties"}
          accessibilityHint="Toggles between all properties and favorited properties"
        >
          <Icon
            name={showFavorites ? "view-list" : "favorite"}
            size={24}
            color="#333"
          />
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="small" color="#333" />}

      {!loading && filteredProperties && filteredProperties.length === 0 && (
        <Text style={styles.empty}>
          {isError ? 'Unable to load properties. Please check your connection.' :
            showFavorites ? 'No favorite properties yet' : 'No properties available'}
        </Text>
      )}

      {!loading && filteredProperties && filteredProperties.length > 0 && (
        <View>
          <FlatList
            ref={flatListRef}
            data={filteredProperties}
            keyExtractor={(item) => item._id ?? (item.name || Math.random()).toString()}
            renderItem={({ item }) => (
              <PropertyCard
                item={item}
                onToggleFavorite={toggleFavorite}
                onPress={() => navigation.navigate('PropertyDetail', { property: item })}
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.list}
            onMomentumScrollEnd={(event) => {
              const newIndex = Math.round(
                event.nativeEvent.contentOffset.x / (CARD_WIDTH + 12) // card width + margin
              )
              setCurrentIndex(newIndex)
            }}
          />
          <View style={styles.navigationButtons}>
            <TouchableOpacity
              style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
              disabled={currentIndex === 0}
              onPress={() => {
                if (flatListRef.current && currentIndex > 0) {
                  flatListRef.current.scrollToIndex({
                    index: currentIndex - 1,
                    animated: true,
                  })
                  setCurrentIndex(currentIndex - 1)
                }
              }}
              accessibilityLabel="Previous property"
              accessibilityHint="View the previous property in the list"
            >
              <Text style={[styles.navButtonText, currentIndex === 0 && styles.navButtonTextDisabled]}>
                ←
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.navButton,
                currentIndex === (properties?.length || 0) - 1 && styles.navButtonDisabled,
              ]}
              disabled={currentIndex === (properties?.length || 0) - 1}
              onPress={() => {
                if (flatListRef.current && currentIndex < (properties?.length || 0) - 1) {
                  flatListRef.current.scrollToIndex({
                    index: currentIndex + 1,
                    animated: true,
                  })
                  setCurrentIndex(currentIndex + 1)
                }
              }}
              accessibilityLabel="Next property"
              accessibilityHint="View the next property in the list"
            >
              <Text
                style={[
                  styles.navButtonText,
                  currentIndex === (properties?.length || 0) - 1 && styles.navButtonTextDisabled,
                ]}
              >
                →
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {!loading && properties === null && <Text style={styles.loadingPlaceholder}>Loading properties...</Text>}
    </View>
  )
}

export default HomeScreen

const CARD_WIDTH = Math.min(320, SCREEN_WIDTH * 0.8)

const styles = StyleSheet.create({
  container: { padding: 16 },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 4,
  },
  filterButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  header: { fontSize: 18, fontWeight: '600' },
  list: { paddingVertical: 4 },
  card: {
    width: CARD_WIDTH,
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    borderColor: '#eee',
    borderWidth: 1,
  },
  badges: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    zIndex: 1,
  },
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  chipText: {
    fontSize: 10,
    fontWeight: '600',
  },
  thumbnail: { width: '100%', height: 120, backgroundColor: '#ddd' },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
  },
  cardBody: { padding: 10 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  address: { fontSize: 12, color: '#666', marginBottom: 6 },
  meta: { fontSize: 13, color: '#333' },
  metaSecondary: { fontSize: 12, color: '#666', marginTop: 6 },
  empty: { color: '#666', fontStyle: 'italic' },
  loadingPlaceholder: { color: '#666' },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginTop: 16,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  navButtonDisabled: {
    backgroundColor: '#f5f5f5',
    borderColor: '#eee',
    shadowOpacity: 0,
    elevation: 0,
  },
  navButtonText: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  navButtonTextDisabled: {
    color: '#999',
  },
})

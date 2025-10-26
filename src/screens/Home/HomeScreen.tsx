import { StyleSheet, Text, View, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import Collapsible from 'react-native-collapsible'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../../navigation/AppNavigator'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { BlurView } from '@react-native-community/blur'
import LinearGradient from 'react-native-linear-gradient'

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>()
  const [isCollapsed, setIsCollapsed] = useState(true)
  const [isCollapsed2, setIsCollapsed2] = useState(true)
  const [isCollapsed3, setIsCollapsed3] = useState(true)

  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 10 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Raveum</Text>

          <View style={styles.iconRow}>
            <TouchableOpacity onPress={() => navigation.navigate('Account')}>
              <MaterialIcons name="attach-money" size={24} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <MaterialIcons name="person" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          bounces={true}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.textRow}>
            <Text style={styles.text}>Invest in </Text>
            <Text style={styles.cityText}>LOS Angles</Text>
            <Text style={styles.text}> from any where</Text>
          </View>

          <View style={styles.accordionContainer}>
            <TouchableOpacity
              style={styles.accordionHeader}
              onPress={() => setIsCollapsed(!isCollapsed)}
              activeOpacity={0.7}
            >
              <View style={styles.leftIcon}>
                <MaterialIcons name="description" size={24} color="#666" />
              </View>
              <View style={styles.titleContainer}>
                <Text style={styles.accordionTitle}>How it works?</Text>
                <Text style={styles.accordionSubtitle}>Begin your investing journey</Text>
              </View>
              <View style={styles.chevronContainer}>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  color="#666"
                  style={!isCollapsed ? { transform: [{ rotate: '90deg' }] } : undefined}
                />
              </View>
            </TouchableOpacity>

            <Collapsible collapsed={isCollapsed}>
              <View style={styles.accordionContent}>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Find properties in prime LA locations</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Start with minimum investment of $5,000</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Receive monthly rental income</Text>
                </View>
              </View>
            </Collapsible>
          </View>
          {/* Accordion 2 */}
          <View style={styles.accordionContainer}>
            <TouchableOpacity
              style={styles.accordionHeader}
              onPress={() => setIsCollapsed2(!isCollapsed2)}
              activeOpacity={0.7}
            >
              <View style={styles.leftIcon}>
                <MaterialIcons name="house" size={24} color="#666" />
              </View>
              <View style={styles.titleContainer}>
                <Text style={styles.accordionTitle}>Why fractionalized US property?</Text>
                <Text style={styles.accordionSubtitle}>Smaller shares, bigger oppurtunities</Text>
              </View>
              <View style={styles.chevronContainer}>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  color="#666"
                  style={!isCollapsed2 ? { transform: [{ rotate: '90deg' }] } : undefined}
                />
              </View>
            </TouchableOpacity>

            <Collapsible collapsed={isCollapsed2}>
              <View style={styles.accordionContent}>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Dummy bullet 1</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Dummy bullet 2</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Dummy bullet 3</Text>
                </View>
              </View>
            </Collapsible>
          </View>

          {/* Accordion 3 */}
          <View style={styles.accordionContainer}>
            <TouchableOpacity
              style={styles.accordionHeader}
              onPress={() => setIsCollapsed3(!isCollapsed3)}
              activeOpacity={0.7}
            >
              <View style={styles.leftIcon}>
                <MaterialIcons name="security" size={24} color="#666" />
              </View>
              <View style={styles.titleContainer}>
                <Text style={styles.accordionTitle}>Why invest with Raveum?</Text>
                <Text style={styles.accordionSubtitle}>Secure global real estate</Text>
              </View>
              <View style={styles.chevronContainer}>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  color="#666"
                  style={!isCollapsed3 ? { transform: [{ rotate: '90deg' }] } : undefined}
                />
              </View>
            </TouchableOpacity>

            <Collapsible collapsed={isCollapsed3}>
              <View style={styles.accordionContent}>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Dummy bullet A</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Dummy bullet B</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Dummy bullet C</Text>
                </View>
              </View>
            </Collapsible>
          </View>

          <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Trending Properties</Text>
          <View style={styles.propertyCard}>
            <View style={styles.propertyDetails}>
              <Text style={styles.propertyTitle}>Texoma Dialyss</Text>
              <Text style={styles.propertyLocation}>Sherman, TX</Text>
              <Text style={styles.propertyPrice}>$290,000</Text>
            </View>

            <LinearGradient
              colors={["#ff5f6d", "#ff7a7a"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.propertyFooter}
            >
              {/* Frosted blur over the gradient */}
              <BlurView
                style={StyleSheet.absoluteFill}
                blurType="light"
                blurAmount={8}
                reducedTransparencyFallbackColor="rgba(255,255,255,0.12)"
              />

              <View style={styles.footerContent}>
                <View style={styles.footerItem}>
                  <Text style={styles.footerValue}>8.25%</Text>
                  <Text style={styles.footerLabel}>Cap Rate</Text>
                </View>

                <View style={styles.footerItem}>
                  <Text style={styles.footerValue}>6 Years</Text>
                  <Text style={styles.footerLabel}>Hold Period</Text>
                </View>

                <View style={styles.footerItem}>
                  <Text style={styles.footerValue}>8.25%</Text>
                  <Text style={styles.footerLabel}>Rental Yield</Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: { fontSize: 18, fontWeight: 'bold', color: 'blue' },
  iconRow: { flexDirection: 'row', alignItems: 'center' },
  textRow: { flexDirection: 'row', flexWrap: 'wrap', padding: 16 },
  text: { fontSize: 24, fontWeight: '400' },
  cityText: { fontSize: 24, fontWeight: '400', color: 'blue' },
  accordionContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#f8f9fa',
  },
  leftIcon: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  accordionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  chevronContainer: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accordionContent: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  bulletPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bullet: {
    fontSize: 16,
    marginRight: 8,
    lineHeight: 20,
    color: '#666',
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    color: '#333',
  }
  ,
  /* Property card styles */
  propertyCard: {
    height: 450,
    width: '90%',
    backgroundColor: 'green',
    borderRadius: 12,
    padding: 16,
    alignSelf: 'center',
    justifyContent: 'flex-end',
  },
  propertyTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  propertyLocation: { fontSize: 14, color: '#eef' },
  propertyPrice: { fontSize: 16, fontWeight: '700', color: '#fff', marginTop: 8 },
  propertyDetails: {
    marginBottom: 8,
  },
  propertyFooter: {
    height: 64,
    width: '100%',
    borderRadius: 30,
    overflow: 'hidden',
    paddingHorizontal: 0,
  },
  footerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
  },
  footerItem: { alignItems: 'center' },
  footerValue: { fontSize: 16, fontWeight: '700', color: '#fff' },
  footerLabel: { fontSize: 12, color: '#fff' }
})
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../Screens/home/HomeScreen';
import ProductDetailScreen from '../Screens/home/ProductDetailScreen';
import CheckoutScreen from '../Screens/home/CheckoutScreen';

const Stack = createNativeStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ animation: 'none' }}>
    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: 'Home', headerShown: false }}
    />
    <Stack.Screen
      name="ProductDetail"
      component={ProductDetailScreen}
      options={{ title: 'Detail Produk' }}
    />
    <Stack.Screen
      name="Checkout"
      component={CheckoutScreen}
      options={{ title: 'Checkout' }}
    />
  </Stack.Navigator>
);

export default HomeStack;
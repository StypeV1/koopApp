import React from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import ProductsScreen from '../screens/ProductsScreen';
import ProductDetail from '../screens/ProductDetail';
import CartScreen from '../screens/CartScreen';
import { useAppTheme } from '../theme/ThemeProvider';

export type RootStackParamList = {
  Home: undefined;
  About: undefined;
  Products: undefined;
  ProductDetail: { id: string };
  Cart: undefined;
};

const NativeStack = createNativeStackNavigator<RootStackParamList>();
const JsStack = createStackNavigator<RootStackParamList>();
const Stack: any = Platform.OS === 'web' ? JsStack : NativeStack;

export default function RootNavigator() {
  const { theme } = useAppTheme();
  const navTheme = {
    dark: theme.name === 'dark',
    colors: {
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: theme.colors.border,
      primary: theme.colors.primary,
      notification: theme.colors.primary,
    },
  } as const;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Products" component={ProductsScreen} />
        <Stack.Screen name="ProductDetail" component={ProductDetail} />
        <Stack.Screen name="Cart" component={CartScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ThemeProvider } from './src/theme/ThemeProvider';
import { ServiceProvider } from './src/services/ServiceProvider';
import { CartProvider } from './src/context/CartProvider';
import RootNavigator from './src/navigation';

export default function App() {
  // console.log('APP RENDER'); // istersen teşhis için aç
  return (
    <ThemeProvider>
      <ServiceProvider>
        <CartProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <StatusBar style="auto" />
            <RootNavigator />
          </GestureHandlerRootView>
        </CartProvider>
      </ServiceProvider>
    </ThemeProvider>
  );
}

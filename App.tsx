// App.tsx (root)
import React from 'react';
import { LogBox } from 'react-native';
import { StripeProvider } from '@stripe/stripe-react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context'; // ← 1. Import this
import { AppProvider } from './src/context/AppProvider.tsx';
import AppRoot from './src/AppRoot.tsx';

const STRIPE_PUBLISHABLE_KEY =
  'pk_live_51Ul1iJ44JwVNhOR4GpMbmw0OYMqUXjWfbsSJqJXnT1gSODmjEUoWnx2FqNnCzCirOPTfCmnJikj8QIHHo8rU50IW00xW5gv4OK';

LogBox.ignoreLogs(['expo-notifications: android push notifications', 'android push notifications(remote notifications)']);

export default function App() {
  return (
    // ← 2. Wrap your entire app with SafeAreaProvider at the absolute top level
    <SafeAreaProvider> 
      <StripeProvider publishableKey={STRIPE_PUBLISHABLE_KEY}>
        <AppProvider>
          <AppRoot />
        </AppProvider>
      </StripeProvider>
    </SafeAreaProvider>
  );
}
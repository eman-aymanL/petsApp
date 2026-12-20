import './global.css';
import React from 'react';
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/home/HomeScreen';

function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <HomeScreen />
    </SafeAreaProvider>
  );
}

export default App;
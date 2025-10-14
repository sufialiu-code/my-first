import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatScreen from './screens/ChatScreen';
import BettingCalculatorScreen from './screens/BettingCalculatorScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BettingCalculator">
        <Stack.Screen 
          name="BettingCalculator" 
          component={BettingCalculatorScreen}
          options={{ title: 'Soccer Betting Calculator' }}
        />
        <Stack.Screen name="Chat" component={ChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
import * as React from 'react';
import { View, Text, Button, Easing } from 'react-native';
import { createStackNavigator, TransitionSpecs, HeaderStyleInterpolators, CardStyleInterpolators } from '@react-navigation/stack';
import LoginScreen from '../screen/Auth/LoginScreen';
import LoginMenu from '../screen/Auth/LoginMenu';
const AuthStack = createStackNavigator();
function AuthNavigator() {
  const config = {
    animation: 'spring',
    config: {
      stiffness: 1000,
      damping: 50,
      mass: 3,
      overshootClamping: false,
      restDisplacementThreshold: 0.01,
      restSpeedThreshold: 0.01,
    }
  }
  const closeConfig = {
    animation: 'timing',
    config: {
      duration: 200,
      easing: Easing.linear,
    }
  }
  return (
    <AuthStack.Navigator
      initialRouteName="SignIn">
      <AuthStack.Screen name="LoginMenu" component={LoginMenu} options={{ headerShown: false }} />
      <AuthStack.Screen name="SignIn" component={LoginScreen} options={{ headerShown: false }} />
    </AuthStack.Navigator>
  );
}

export default AuthNavigator;

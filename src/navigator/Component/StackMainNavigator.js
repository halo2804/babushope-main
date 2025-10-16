import * as React from 'react';
import { View, Text, TouchableOpacity, Dimensions, Platform, Easing } from 'react-native';
import { createStackNavigator, TransitionSpecs, HeaderStyleInterpolators, CardStyleInterpolators } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import Home from '../../screen/Home/HomeScreen';
import QR from '../../screen/Home/QR';
import ScanQR from '../../screen/Home/ScanQR';
import ScanQRPlush from '../../screen/Home/ScanQRPlush';
import ScanQRPlushOrderReturn from '../../screen/Home/ScanQRPlushOrderReturn';
import ThanhToanDonHang from '../../screen/Home/ThanhToanDonHang';
import CheckInCa from '../../screen/Home/CheckInCa';
const MainStack = createStackNavigator();
export default function StackMainNavigator() {
  const users = useSelector((state) => state.user);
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
    <MainStack.Navigator
      screenOptions={{
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        gestureDirection: 'vertical',
        transitionSpec: {
          open: config,
          close: closeConfig,
        },
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
      }}
     >
      <MainStack.Screen name="Home" component={Home} options={{ headerShown: false }} />
      <MainStack.Screen name="ScanQR" component={ScanQR} options={{ headerShown: false }} />
      <MainStack.Screen name="QR" component={QR} options={{ headerShown: false }} />
      <MainStack.Screen name="ScanQRPlush" component={ScanQRPlush} options={{ headerShown: false }} />
      <MainStack.Screen name="ScanQRPlushOrderReturn" component={ScanQRPlushOrderReturn} options={{ headerShown: false }} />
      <MainStack.Screen name="ThanhToanDonHang" component={ThanhToanDonHang} options={{ headerShown: false }} />
      <MainStack.Screen name="CheckInCa" component={CheckInCa} options={{ headerShown: false }} />
    </MainStack.Navigator>
  );
}
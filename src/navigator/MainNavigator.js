import * as React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Platform,
  Easing,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {
  createStackNavigator,
  TransitionSpecs,
  HeaderStyleInterpolators,
  CardStyleInterpolators,
} from '@react-navigation/stack';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TabBar from './Component/TabBar';
//Dashboard
import StackMainNavigator from './Component/StackMainNavigator';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ThongBaoTabHeader from '../screen/ThongBao/ComponentV2/ThongBaoTabHeader';
import { useSelector } from 'react-redux';
const ThongBaoStack = createStackNavigator();
function StackThongBao() {
  return (
    <ThongBaoStack.Navigator initialRouteName={'Thongbao'}>
      <ThongBaoStack.Screen
        name="Thongbao"
        component={ThongBaoTabHeader}
        options={{ headerShown: false }}
      />
    </ThongBaoStack.Navigator>
  );
}
const Tab = createBottomTabNavigator();
const AppStacK = createStackNavigator();
function TabsMainNavigator() {
  const users = useSelector((state) => state.user);
  return (
    <Tab.Navigator initialRouteName={"Home"} tabBar={props => <TabBar {...props} />}>
      <Tab.Screen
        name="Trangchu"
        component={StackMainNavigator}
        options={{ headerShown: false, tabBarLabel: 'Trang chủ' }}
      />
     <Tab.Screen
        name="Taikhoan"
        component={StackThongBao}
        options={{ headerShown: false, tabBarLabel: 'Cài đặt' }}
      />
    </Tab.Navigator>
  );
}
function AppStack() {

  return (
    <AppStacK.Navigator
      screenOptions={{
        gestureEnabled: true,
        gestureDirection: 'vertical',
        gestureDirection: 'vertical',
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
      }}>
      <AppStacK.Screen
        name="TrangChu"
        component={TabsMainNavigator}
        options={{ headerShown: false }}
      />
    </AppStacK.Navigator>
  );
}
export default AppStack;

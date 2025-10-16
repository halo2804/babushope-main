import * as React from 'react';
import {
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableHighlight,
  Animated,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Const from '../../../uilts/const';
import AsyncStorage from '@react-native-community/async-storage';
import Entypo from 'react-native-vector-icons/Entypo';

import Fontisto from 'react-native-vector-icons/Fontisto';
//Redux
import { updateUser } from '../../../actions/userActions';

const { width, height } = Dimensions.get('screen');
import HeaderComponent from '../../component/HeaderComponent';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { NavigationContainer } from '@react-navigation/native';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SvgIconThongBao from '../../component/Icon/SvgIconThongBao';
import SvgIconHome from '../../component/Icon/SvgIconHome';
import SvgUserTabar from '../../component/Icon/SvgUserTabar';
// import Home from "../../Home/HomeScreen"
// import ThongBaoHP from './../Component/ThongBaoHP';
import ThongBaoChung from '../../ThongBao/Component/ThongBaoChung';
import ThongBaoHP from '../../ThongBao/Component/ThongBaoHP';
import DsThongBaoHP from './DsThongBaoHP';
import DsThongBaoChung from './DsThongBaoChung';
import { useDispatch, useSelector } from 'react-redux';
// const Tab = createMaterialTopTabNavigator();
export default function ThongBaoTabHeader({ navigation }) {
  const dispatch = useDispatch();
  return (
    <View style={{ flex: 1 }}>
      <HeaderComponent title="Cài đặt" nav={navigation} backgroud={true} />
      {/* <Tab.Navigator
        tabBar={props => <MyTabBarTop {...props} />}
        initialRouteName={'ThongBaoHP'}>
        <Tab.Screen name="Thông báo loại 1" component={DsThongBaoHP} />
        <Tab.Screen name="Thông báo loại 2" component={DsThongBaoChung} />
      </Tab.Navigator> */}
      <View style={{ width: width , flexDirection: "row", justifyContent: "center", alignItems: "center",height:height }}>
        <TouchableOpacity style={{
          width: width / 2 - 50, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center"
        }}
          onPress={() => {

            dispatch(updateUser({
              
            }));
          }}
        >
          <Text style={{
            textTransform: "uppercase", fontWeight: "bold", color: Const.LIGHT_COLOR,
            fontSize: RFPercentage(2)
          }}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

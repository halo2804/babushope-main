import * as React from 'react';
import { View, Text, TouchableOpacity, Dimensions, Platform } from 'react-native';
import SvgIconThongBao from '../../screen/component/Icon/SvgIconThongBao';
import SvgIconHome from '../../screen/component/Icon/SvgIconHome';
import SvgUserTabar from '../../screen/component/Icon/SvgUserTabar';
import { RFPercentage } from 'react-native-responsive-fontsize';
import Const from '../../uilts/const';
// import { createDrawerNavigator, } from '@react-navigation/drawer';
const { width, height } = Dimensions.get("screen");
import { useSelector } from 'react-redux';
import Menu from '../../screen/Menu/Menu';
// 2.2.0
import MainNavigator from "../MainNavigator";
// const Drawer = createDrawerNavigator();
export default function TabBar({ state, descriptors, navigation }) {
    const tb = useSelector((state) => state.user.counttb);
    return (
       <></>
    );
}
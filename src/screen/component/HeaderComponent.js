
import {
    Text,
    View,
    TextInput,
    ImageBackground,
    TouchableOpacity, Dimensions, Image, Keyboard, Platform, StatusBar, StyleSheet, useColorScheme
} from 'react-native';
import { useHeaderHeight } from '@react-navigation/stack';

import styles from "./style/style";
import { ifIphoneX, getStatusBarHeight } from 'react-native-iphone-x-helper'
import React from 'react';
import AsyncStorage from '@react-native-community/async-storage';
import { useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Const from '../../uilts/const';
import { RFPercentage } from 'react-native-responsive-fontsize';
const HeaderComponent = ({ nav, title, backgroud, hideback, _route }) => {
    const statusbar = getStatusBarHeight();
    const isLoggedIn = useSelector((state) => state.user.loginStatus);
    return (
        <View style={[{
            flexDirection: "row", justifyContent: "center", alignItem: "center", ...ifIphoneX({
                height: RFPercentage(12)
            }, {
                height:RFPercentage(12)
            })
        }, backgroud && { backgroundColor: Const.Header_Color }]}>
            {hideback ? <TouchableOpacity style={{ marginLeft: 20, justifyContent: "center", alignItem: "center" }} onPress={() => {}}></TouchableOpacity> :
            <TouchableOpacity style={{
                    marginLeft: 20, justifyContent: "center", alignItem: "center", ...ifIphoneX({
                        marginTop: 22.3

                    })
                }} onPress={() => {
                    if (typeof _route != "undefined") {
                        nav.navigate(_route)
                    }
                    else {
                        nav.goBack();
                    }

                }}>
                    <AntDesign name="left" size={RFPercentage(3)} color="#FFFF" />
                </TouchableOpacity>}
            <TouchableOpacity style={{ width: Dimensions.get("screen").width - 100, marginTop:RFPercentage(2.5), justifyContent: 'center', alignItem: "center", flexDirection: "row", }}>
                <Text style={{ marginTop: (Platform.OS == "ios") ? 30:15, fontWeight: "bold", fontSize:RFPercentage(2), color: "#ffff", textTransform: "uppercase" }}>{title}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ width: 50, marginTop: 15 }}></TouchableOpacity>
        </View>
    );
};

export default HeaderComponent;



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
import EvilIcons from 'react-native-vector-icons/EvilIcons';
const { width, height } = Dimensions.get("screen");
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
const HeaderComponentLogin = ({ nav, title, des }) => {
    const statusbar = getStatusBarHeight();
    const isLoggedIn = useSelector((state) => state.user.loginStatus);
    return (
        <View style={{flexDirection:"column"}}>
            <View
                style={[{ width: Dimensions.get("screen").width, backgroundColor: "#ffff" }, {
                    ...ifIphoneX({
                        height: 90
                    }, {
                        height: 110 - statusbar
                    })
                }]}>
                <TouchableOpacity style={{ marginTop: (Platform.OS == "ios") ? statusbar + 20 : 0 }} onPress={() => {
                    nav.goBack();
                }}>
                    <EvilIcons name="close" size={30} style={{ marginLeft: 10 }} />
                </TouchableOpacity>
            </View>
            {typeof title!="undefined"&&
            
                <View style={{justifyContent: 'center', alignItems: "flex-start" }}>
                <Text style={{ fontSize: RFPercentage(2.5), fontWeight: "bold", textTransform: "uppercase", color: "#25303D", marginHorizontal: 16, width: width - 32 }}>{title}</Text>
                <Text style={{ fontSize: RFPercentage(2), color: Const.BLACK, marginHorizontal: 16, width: width - 32,marginTop:10 }}>{des}</Text>
            </View>
            }
            
        </View>
    );
};
export default HeaderComponentLogin;


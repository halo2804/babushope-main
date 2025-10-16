
import {
    Text,
    View,
    TextInput,
    ImageBackground,
    TouchableOpacity, Dimensions, Image, Keyboard, Platform, StatusBar, StyleSheet, useColorScheme
} from 'react-native';
import { useHeaderHeight } from '@react-navigation/stack';
import { ifIphoneX, getStatusBarHeight } from 'react-native-iphone-x-helper'
import React from 'react';
import AsyncStorage from '@react-native-community/async-storage';
import { useSelector } from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';
import Const from "../../uilts/const"
import { RFPercentage } from 'react-native-responsive-fontsize';
const HeaderMainComponent = ({ nav, title }) => {
    const statusbar = getStatusBarHeight();
    const isLoggedIn = useSelector((state) => state.user.loginStatus);
    return (
        <View           
                style={[{ width: Dimensions.get("screen").width,backgroundColor:Const.Header_Color }, {
                    ...ifIphoneX({
                        height: RFPercentage(12)
                    }, {
                        height: RFPercentage(12)
                    })
                }]}>
                <View style={[{ marginTop: (Platform.OS == "ios") ? statusbar : 0, flexDirection: "row", justifyContent: "center", alignItem: "center" }]}>
                    <TouchableOpacity style={{ marginTop: 15, marginLeft: 20,width:30 }} onPress={() => {
                        nav.toggleDrawer();
                    }}>
                    </TouchableOpacity>
                    <TouchableOpacity style={{ width: Dimensions.get("screen").width - 100, marginTop: 20, justifyContent: 'center', alignItem: "center", flexDirection: "row", }}>
                        <Text style={{ fontWeight: "bold", fontSize: 16, color: "#ffff",textTransform:"uppercase" }}>{title}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{ width: 50, marginTop: 15 }}>

                    </TouchableOpacity>
                </View>
            </View>


    );
};

export default HeaderMainComponent;


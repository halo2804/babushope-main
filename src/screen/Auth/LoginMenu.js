
import React, { useState, useRef, useEffect } from 'react';
import { Text, View, TextInput, TouchableHighlight, TouchableOpacity, Dimensions, Image, Platform, ScrollView, Keyboard, KeyboardAvoidingView, StyleSheet, ImageBackground, StatusBar } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Const from '../../uilts/const';
import AsyncStorage from '@react-native-community/async-storage';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
const { width, height } = Dimensions.get("screen");
import GetDataParam from "../../API/GetDataParam"
import ModalProcess from "../component/ModalProcess";
import AwesomeAlert from 'react-native-awesome-alerts';
import AppIntroSlider from 'react-native-app-intro-slider';
//Redux
import { updateUser, updateIntro } from '../../actions/userActions';
import { useDispatch, useSelector } from 'react-redux';

export default function LoginMenu({ route, navigation }) {
  const dispatch = useDispatch();
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 0.5, backgroundColor: "#3719c4" }}>
        <Image style={{ width: "100%", height: "100%" }} source={require("../../assets/images/intro/bgmenulogin.png")} />
      </View>
      <View style={{ flex: 0.5, backgroundColor: "#ffff" }}>
        <View style={{ width: width, flexDirection: "column", justifyContent: "center", alignItems: "center", height: height / 8 }}>
          <Text style={{ fontSize: RFPercentage(3), fontWeight: "bold", textTransform: "uppercase", marginBottom: 10 }}>
            Chào mừng bạn!
          </Text>
          <Text style={{ fontSize: RFPercentage(2), color: "#555555" }}>
            Hãy đăng nhập hoặc đăng ký để sử dụng eSLL
          </Text>
        </View>
        <View style={{ alignItems: "center", height: 45 }}>
          <TouchableOpacity style={{
            width: width - 32, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center",
          }}
            onPress={() => {
              navigation.navigate("SignIn");
            }}
          >
            <Text style={{
              fontWeight: "bold", color: Const.LIGHT_COLOR,
              fontSize: RFPercentage(2)
            }}>Đăng nhập</Text>
          </TouchableOpacity>
          <View style={{ width: width - 32, borderWidth: 0.5,borderColor:"#F3F3F3", marginVertical: 30, height: 1,justifyContent:"center",alignItems:"center" }}>
            <View style={{ position: "absolute", minHeight: 30, backgroundColor: "#ffff", top: -10 }}>
              <Text style={{marginHorizontal:5,color:Const.Light_blue}}>Phụ huynh chưa có tài khoản ?</Text>
            </View>
          </View>
          <TouchableOpacity style={{
            width: width - 32, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_background, justifyContent: 'center', alignItems: "center",
          }}
            onPress={() => {
              navigation.navigate("register");
            }}
          >
            <Text style={{
              fontWeight: "bold", color: Const.Blue_light,
              fontSize: RFPercentage(2)
            }}>Tạo tài khoản eSLL</Text>
          </TouchableOpacity>

        </View>
      </View>

    </View>

  );
}

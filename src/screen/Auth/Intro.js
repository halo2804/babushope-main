
import React, { useState, useRef, useEffect } from 'react';
import { Text, View, TextInput, TouchableHighlight, TouchableOpacity, Dimensions, Image, Platform, ScrollView, Keyboard, KeyboardAvoidingView, StyleSheet, ImageBackground, StatusBar } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Const from '../../uilts/const';
import AsyncStorage from '@react-native-community/async-storage';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
const { width, height } = Dimensions.get("screen");
import AppIntroSlider from 'react-native-app-intro-slider';
//Redux
import {updateIntro } from '../../actions/userActions';
import { useDispatch} from 'react-redux';
export default function intro({ route, navigation }) {
  const dispatch = useDispatch();
  _onDone = () => {
    AsyncStorage.setItem('intro','1');
    dispatch(updateIntro(1));
  };
  _onSkip = () => {
    AsyncStorage.setItem('intro','1');
    dispatch(updateIntro(1));
  };
  _renderItem = ({ item }) => {
    return (
      <ImageBackground style={styles.introContainer} source={item.image}>
        <Text style={styles.textH1}>{item.h1}</Text>
        <View style={styles.textH2}>
          <Text style={styles.textH2}>{item.h2}</Text>
        </View>
      </ImageBackground>

    );
  };
  _renderSkipButton = () => {
    return (
      <View style={{ backgroundColor: "transparent", width: width/3, height: 54, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "#0099FE" }}>Bỏ qua</Text>
      </View>
    )
  };
  _renderNextButton = () => {
    return (
      <View style={{ backgroundColor: "#0099FE",  width: width/3, height: 54, justifyContent: "center", alignItems: "center", borderRadius: 10 }}>
        <Text style={{ color: "#ffffff" }}>Tiếp</Text>
      </View>

    )
  };
  _renderPrevButton = () => {
    return (
      <View style={{ backgroundColor: "transparent", width: width/3, height: 54, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "#0099FE" }}>Quay lại</Text>
      </View>
    )
  };
  _renderDoneButton = () => {
    return (
      <View style={{ backgroundColor: "#0099FE", width: width/3, height: 54, justifyContent: "center", alignItems: "center", borderRadius: 10 }}>
        <Text style={{ color: "#ffffff" }}>Tiếp</Text>
      </View>

    )
  };
  _onPassIntro = () => {
    AsyncStorage.setItem('intro','1');
    dispatch(updateIntro(0));
  };

  return (
    <View style={{ flex: 1 }}>
   
      <AppIntroSlider
        data={[
          {
            key: 's1',
            h1: "Xóa mờ khoảng cách",
            h2: "Xóa mờ khoảng cách  giữa Nhà Trường, Giáo Viên và Phụ huynh học sinh ",
            image: require('../../assets/images/intro/b1.png'),
          },
          {
            key: 's2',
            h1: "Giao diện thân thiện",
            h2: "Giao diện thân thiện, tiết kiệm thời gian truyền tải nội dung",
            image: require('../../assets/images/intro/b2.png'),
          },
          {
            key: 's3',
            h1: "Tất cả trên 1 ứng dụng",
            h2: "Cập nhập kết quả theo dõi quá trình học tập và kết nối duy nhất trên 1 dứng dụng",
            image: require('../../assets/images/intro/b3.png'),
          }
        ]}
        renderItem={_renderItem}
        onDone={_onDone}
        showSkipButton={true}
        showPrevButton={true}
        onSkip={_onSkip}
        dotStyle={styles.dotStyle}
        activeDotStyle={styles.activeDotStyle}
        renderSkipButton={_renderSkipButton}
        renderNextButton={_renderNextButton}
        renderPrevButton={_renderPrevButton}
        renderDoneButton={_renderDoneButton}
      />

    </View>

  );
}
const styles = StyleSheet.create({
  introContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center'
  },
  image: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'stretch',
    alignItems: 'center'
  },
  textH1: {
    marginTop: Dimensions.get('window').height * 0.6,
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
    fontWeight:"bold"
  },
  textH2: {
    fontSize: 15,
    color: '#81878f',
    margin:10,
    textAlign: 'center',
    marginBottom: 100
  },
  dotStyle: {
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: '#fff',
    position:"relative",bottom:height*0.4
  },
  activeDotStyle: {
    backgroundColor: 'black',
    position:"relative",bottom:height*0.4
  },
  actionText: {
    fontSize: 16,
    color: 'black'
  },
  termHeader: {
    backgroundColor: 'black', padding: 20, width: '100%', alignItems: 'center',
    paddingTop: Const.TAI_THO + 20
  }

});

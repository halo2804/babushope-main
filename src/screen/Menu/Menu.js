
import React, { useEffect } from 'react';
import Icon from 'react-native-vector-icons/AntDesign';
import {
  SafeAreaView, StyleSheet, ScrollView, View, Text, StatusBar, TouchableOpacity, Button,
  Image,
  ImageBackground,
  ListView,
  BackHandler, Platform, Alert, AppState, Dimensions
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
//ThirdParty
import SplashScreen from 'react-native-splash-screen';
import AsyncStorage from '@react-native-community/async-storage';
import style from './style/style'
//Redux
import { updateUser, updateThongbao, updateRouteThongBao } from '../../actions/userActions';
import { updateUserHS } from '../../actions/userHocSinhActions';
import { useDispatch, useSelector } from 'react-redux';
function Menu({ navigation }) {
  const dispatch = useDispatch();
  const userdata = useSelector((state) => state.user.userdata);
  const loginStatus = useSelector((state) => state.user.loginStatus);
  useEffect(() => {
  });
  const _onPressLogout = () => {
    AsyncStorage.removeItem('data');
    dispatch(updateUser(null));
    dispatch(updateUserHS({}));
    dispatch(updateThongbao(0));
    dispatch(updateRouteThongBao({}));
    navigation.closeDrawer();
  };
  return (
    <ImageBackground style={style.img} source={require('../../assets/images/new_bg_menu.png')}>
      <View
        style={[style.menuHead]}>
        <View style={[{
          justifyContent: 'center',
          alignItems: 'center', marginTop: 40, width: '100%'
        }]}>
          {loginStatus == 1 && <TouchableOpacity onPress={() => {
            navigation.navigate("profile")
          }} style={style.avaBound}>
            <Image
              source={require('../../assets/images/avatar.jpg')}
              style={[style.avata]} />
          </TouchableOpacity>}
          <Text style={{ fontWeight: "bold", color: "#ffff", padding: 10 }}>{userdata?.ho_ten}</Text>
        </View>
      </View>
      <ScrollView>
        <View style={{
          flex: 1
        }}>
          {loginStatus == 1 && <TouchableOpacity style={{ flexDirection: "row", justifyContent: 'flex-start', margin: 10, borderBottomWidth: 1, borderColor: "#fff", paddingBottom: 10, marginTop: 15 }}
            onPress={() => {

            }} >
            <View style={{ width: 30 }}>

              <Image source={require('../../assets/images/new_menu_caidat.png')} style={style.menuicon} />
            </View>
            <View style={{ flexDirection: 'row', width: Dimensions.get("screen").width - 140 }} >
              <Text style={{ color: "#ffff", fontWeight: "bold" }}>Cài đặt</Text>
              <Icon name="arrowright" size={20} color="#fff" style={{ position: 'absolute', right: 40 }} />
            </View>
          </TouchableOpacity>}
          {loginStatus == 1 && <TouchableOpacity style={{ flexDirection: "row", justifyContent: 'flex-start', margin: 10, borderBottomWidth: 1, borderColor: "#fff", paddingBottom: 10, marginTop: 15 }}
            onPress={(
            ) => {
              if (loginStatus == 1) {
                navigation.navigate("ChangePassword");
              }
            }} >
            <View style={{ width: 30 }}>
              <Entypo name="lock" size={20} color="#fff" style={style.menuicon} />
            </View>
            <View style={{ flexDirection: 'row', width: Dimensions.get("screen").width - 140 }} >
              <Text style={{ color: "#ffff", fontWeight: "bold" }}>Đổi mật khẩu</Text>
              <Icon name="arrowright" size={20} color="#fff" style={{ position: 'absolute', right: 40 }} />
            </View>
          </TouchableOpacity>
          }


          <TouchableOpacity style={{ flexDirection: "row", justifyContent: 'flex-start', margin: 10, borderBottomWidth: 1, borderColor: "#fff", paddingBottom: 10, marginTop: 15 }}
            onPress={() => {
              _onPressLogout();
            }} >
            <View style={{ width: 30 }}>
              <Image source={require('../../assets/images/new_menu_dangxuat.png')} style={style.menuicon} />
            </View>
            <View style={{ flexDirection: 'row', width: Dimensions.get("screen").width - 140 }} >
              <Text style={{ color: "#ffff", fontWeight: "bold" }}> {loginStatus == 1?"Đăng xuất":"Đăng nhập"}</Text>
              <Icon name="arrowright" size={20} color="#fff" style={{ position: 'absolute', right: 40 }} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <View style={{ flexDirection: "row" }} onPress={() => {

      }}>
        <Text style={{ color: '#fff', fontSize: 15, marginLeft: 10 }}>{"Phiên bản"} {"1.0"} </Text>
      </View>
      <View style={[]} onPress={() => {

      }}>
        <Text style={{ color: '#fff', fontSize: 15, marginLeft: 10, marginBottom: 10 }}>{'\u00A9'} {"sfb"}</Text>
      </View>
    </ImageBackground>

  );
}
export default Menu;


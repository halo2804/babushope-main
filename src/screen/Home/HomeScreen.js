
import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, ScrollView, View, Text, StatusBar, TouchableOpacity, Button, ImageBackground, Dimensions, Image, Platform } from 'react-native';
import Carousel, { ParallaxImage } from 'react-native-snap-carousel';
//ThirdParty
import SplashScreen from 'react-native-splash-screen';
import AsyncStorage from '@react-native-community/async-storage';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
import ModalProcess from '../component/ModalProcess';
//Redux
import { updateUser, updateThongbao, updateRouteThongBao } from '../../actions/userActions';
import { updateUserHS } from '../../actions/userHocSinhActions';
import { useDispatch, useSelector } from 'react-redux';
import HeaderMainComponent from '../component/HeaderMainComponent';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Const from '../../uilts/const';
import GetDataBarbu from '../../API/GetDataBarbu';
// firebase
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { showAlert, showProcess, hideProcess } from '../../actions/alertAction';
const { width, height } = Dimensions.get("screen");
function Home({ navigation, route }) {
  const dispatch = useDispatch();
  const [_scrollToBottomY, setScrollToBottomY] = useState(0);
  const userdata = useSelector((state) => state.user.userdata);
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  _dongbodonhang = () => {
    dispatch(showProcess());
    GetDataBarbu("GET", {}, "", Const.DOMAIN_API + "dongbodonhangapp", navigation, "", true).then((response) => {
      dispatch(hideProcess());
      if (response.status == "1") {
        dispatch(showAlert(response.mess))
      }
      else {

        setTimeout(() => {
          dispatch(showAlert(response.mess))
        }, 500);
      }
    })

  }
  _getDongBoMaVanChuyen = () => {
    dispatch(showProcess());
    GetDataBarbu("GET", {}, "", Const.DOMAIN_API + "getMaVanChuyen", navigation, "", true).then((response) => {
      dispatch(hideProcess());
      if (response.status == "1") {
        dispatch(showAlert(response.mess))
      }
      else {

        setTimeout(() => {
          dispatch(showAlert(response.mess))
        }, 500);
      }
    })
  }
  return (
    <View style={{ flex: 1, backgroundColor: "##E5E5E5" }}>
      <View
        style={[{ width: Dimensions.get("screen").width, backgroundColor: Const.Header_Color }, {
          ...ifIphoneX({
            height: RFPercentage(12),
          }, {
            height: RFPercentage(12)
          }), justifyContent: _scrollToBottomY > width / 6 ? "center" : "flex-end", alignItems: "center",
        }]}>
        <Text style={[{ fontWeight: "bold", fontSize: 16, color: "#ffff", textTransform: "uppercase" }, {
          ...ifIphoneX({
            marginTop: _scrollToBottomY > width / 6 ? 30 : 0
          }, {
            marginTop: 0
          })
        }]}>Babuu - Trang trí sinh nhật</Text>
      </View>
      <ScrollView
        onScroll={(event) => {
          setScrollToBottomY(event.nativeEvent.contentOffset.y);
          console.log("sssss", event.nativeEvent.contentOffset.y);
        }}
        contentInsetAdjustmentBehavior="automatic" scrollEventThrottle={1}>
        <View
          style={[{ width: Dimensions.get("screen").width, height: width / 4, alignItems: "center", justifyContent: "flex-start", flexDirection: "column", backgroundColor: Const.Header_Color, borderBottomEndRadius: 20, borderBottomLeftRadius: 20 }]}>
          <Text style={{ color: Const.LIGHT_COLOR, fontSize: RFPercentage(2), marginTop: width / 40 }}>----</Text>
        </View>
        <View
          style={{ width: Dimensions.get("screen").width, height: width / 4 + 40, alignItems: "center", justifyContent: "center", flexDirection: "column", position: "absolute", top: width / 8, backgroundColor: "transparent" }}>
          <TouchableOpacity style={{
            width: width - 32, height: width / 4 + 40, flexDirection: "column",
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowOpacity: 0.22,
            shadowRadius: 2.22,
            elevation: 3,
            marginBottom: 10,

          }}
            onPress={() => { navigation.navigate("ThongTinSucKhoeTab", { tab: 1 }) }}
          >
            <View style={{
              width: width - 32, height: width / 4, backgroundColor: "#ffff", flexDirection: "row",
              borderRadius: 10
            }}>
              <View style={{ width: width / 4, borderBottomRightRadius: width / 4, justifyContent: "center" }}>
                <Image source={{ uri: "https://cf.shopee.vn/file/5271d546428ecd65f61e689041d274e7_tn" }} style={{ width: width / 5, height: width / 5, borderRadius: width / 10, marginLeft: 20 }} />
              </View>
              <View style={{ width: width * 5 / 6 - 32, paddingLeft: width / 10 + 10, flexDirection: "column", justifyContent: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.8), fontWeight: "bold", color: Const.BLACK_V2, marginBottom: 8 }}>{userdata?.fullname}</Text>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.ColorPladehoder, marginBottom: 5 }}> <Text></Text></Text>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.ColorPladehoder }}><Text></Text></Text>
              </View>
              <View>
                <Text style={{ position: "absolute", top: 10, right: 10, fontWeight: "bold" }}>...</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
        <View style={{
          marginTop: width / 8 + 6,
          minHeight: height * 3 / 4,
          flexDirection: "column", backgroundColor: Const.LIGHT_COLOR

        }}>
          <View style={{ minHeight: height / 18, justifyContent: "flex-start", marginHorizontal: width / 16, flexDirection: "row", marginTop: 20 }}>

            <TouchableOpacity
              onPress={() => { navigation.navigate("ScanQR") }}
              // onPress={() => { navigation.navigate("QR") }}
              style={{
                borderRadius: 10, width: width / 6, height: width / 6, shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,
                elevation: 2, backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6 - 10, height: width / 6 - 10, borderRadius: (width / 6 - 10) / 2, alignItems: "center", justifyContent: "center" }}>
                <AntDesign name="qrcode" size={width / 12} color="#f66" />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { _dongbodonhang() }}
              style={{
                borderRadius: 10, width: width / 6, height: width / 6, shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,
                marginHorizontal: width / 16,

                elevation: 2, backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6 - 10, height: width / 6 - 10, borderRadius: (width / 6 - 10) / 2, alignItems: "center", justifyContent: "center" }}>
                <AntDesign name="sync" size={width / 12} color="#f66" />
              </View>

            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                _getDongBoMaVanChuyen();
              }}
              style={{
                borderRadius: 10, width: width / 6, height: width / 6, shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,

                elevation: 2, backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6 - 10, height: width / 6 - 10, borderRadius: (width / 6 - 10) / 2, alignItems: "center", justifyContent: "center" }}>
                <FontAwesome5 name="shipping-fast" size={width / 12} color="#f66" />
              </View>

            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                navigation.navigate("ScanQRPlush");
              }}

              style={{
                borderRadius: 10, width: width / 6, height: width / 6, shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,

                elevation: 2, backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column",
                alignItems: "center", marginLeft: width / 16
              }}>
              <View style={{ width: width / 6 - 10, height: width / 6 - 10, borderRadius: (width / 6 - 10) / 2, alignItems: "center", justifyContent: "center", }}>
                <MaterialCommunityIcons name="qrcode-plus" size={width / 12} color="#f66" />
              </View>
            </TouchableOpacity>
          </View>
          <View style={{ minHeight: 30, justifyContent: "flex-start", flexDirection: "row", marginTop: 5 }}>
            <TouchableOpacity

              style={{
                borderRadius: 10, width: width / 6, minHeight: 30,
                backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center",
                marginLeft: width / 16
              }}>
              <View style={{ width: width / 6, minHeight: 30, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.BLACK_V2, padding: 5, textAlign: "center" }}>Quét mã đơn hàng</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                borderRadius: 10, width: width / 6, minHeight: 30,
                marginHorizontal: width / 16,

                backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6, minHeight: 30, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.BLACK_V2, padding: 5, width: "100%", textAlign: "center" }}>Đồng bộ đơn hàng</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                borderRadius: 10, width: width / 6, minHeight: 30, shadowColor: "#000",
                backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6, minHeight: 30, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.BLACK_V2, padding: 5, textAlign: "center" }}>Đồng bộ mã vận chuyển</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                borderRadius: 10, width: width / 6, height: 30, shadowColor: "#000",
                backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column",
                alignItems: "center", marginLeft: width / 16
              }}>

              <View style={{ width: width / 6, height: width / 12, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.BLACK_V2, padding: 5, textAlign: "center" }}>Quét nhanh</Text>
              </View>
            </TouchableOpacity>

          </View>
          <View style={{ minHeight: height / 18, justifyContent: "flex-start", marginHorizontal: width / 16, flexDirection: "row", marginTop: 20 }}>

            <TouchableOpacity
              onPress={() => { navigation.navigate("ScanQRPlushOrderReturn") }}
              style={{
                borderRadius: 10, width: width / 6, height: width / 6, shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,
                elevation: 2, backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6 - 10, height: width / 6 - 10, borderRadius: (width / 6 - 10) / 2, alignItems: "center", justifyContent: "center" }}>
                <AntDesign name="qrcode" size={width / 12} color="#f66" />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { navigation.navigate("ThanhToanDonHang") }}
              style={{
                borderRadius: 10, width: width / 6, height: width / 6, shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,
                marginHorizontal: width / 16,

                elevation: 2, backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6 - 10, height: width / 6 - 10, borderRadius: (width / 6 - 10) / 2, alignItems: "center", justifyContent: "center" }}>
                <FontAwesome5 name="money-bill-wave" size={width / 12} color="#f66" />
              </View>

            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { navigation.navigate("CheckInCa") }}
              style={{
                borderRadius: 10, width: width / 6, height: width / 6, shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,
                marginHorizontal: width / 64,

                elevation: 2, backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center"
              }}>
              <View style={{ width: width / 6 - 10, height: width / 6 - 10, borderRadius: (width / 6 - 10) / 2, alignItems: "center", justifyContent: "center" }}>
                <Feather name="user-check" size={width / 12} color="#f66" />
              </View>

            </TouchableOpacity>
            
            
            

          </View>
          
          
          <View style={{ minHeight: 30, justifyContent: "flex-start", flexDirection: "row", marginTop: 5 }}>
            <TouchableOpacity

              style={{
                borderRadius: 10, width: width / 6, minHeight: 30,
                backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center",
                marginLeft: width / 16
              }}>
              <View style={{ width: width / 6, minHeight: 30, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.BLACK_V2, padding: 5, textAlign: "center" }}>Quét mã đơn hàng trả về</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity

              style={{
                borderRadius: 10, width: width / 6, minHeight: 30,
                backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center",
                marginLeft: width / 16
              }}>
              <View style={{ width: width / 6, minHeight: 30, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.BLACK_V2, padding: 5, textAlign: "center" }}>Thanh toán đơn hàng bán tại của hàng</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity

              style={{
                borderRadius: 10, width: width / 6, minHeight: 30,
                backgroundColor: Const.LIGHT_COLOR, justifyContent: "center", flexDirection: "column", alignItems: "center",
                marginLeft: width / 16
              }}>
              <View style={{ width: width / 6, minHeight: 30, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ fontSize: RFPercentage(1.5), fontWeight: "500", color: Const.BLACK_V2, padding: 5, textAlign: "center" }}>Check In Ca Làm Việc</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View >
  );
}
export default Home;


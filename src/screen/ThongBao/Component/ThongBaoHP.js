
// import * as React from 'react';
import React, { useEffect, useState, useCallback } from 'react';
import { Text, View, TextInput, ScrollView, TouchableHighlight, Animated, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import Const from '../../../uilts/const';
import AsyncStorage from '@react-native-community/async-storage';
import Entypo from "react-native-vector-icons/Entypo";
import GetDataParam from '../../../API/GetDataParam';

import Fontisto from "react-native-vector-icons/Fontisto"
import SimpleLineIcons from "react-native-vector-icons/SimpleLineIcons"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import AwesomeAlert from 'react-native-awesome-alerts';
//Redux
import { updateUser,updateThongbao } from '../../../actions/userActions';
const { width, height } = Dimensions.get("screen");
import HeaderComponent from '../../component/HeaderComponent';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { NavigationContainer } from '@react-navigation/native';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SvgIconThongBao from '../../component/Icon/SvgIconThongBao';
import SvgIconHome from '../../component/Icon/SvgIconHome';
import SvgUserTabar from '../../component/Icon/SvgUserTabar';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
export default function ThongBaoHP({ navigation }) {
    const dispatch = useDispatch();
    const userdata = useSelector((state) => state.user.userdata);
    const userdataHS = useSelector((state) => state.user.userdatahs);
    const [dataTB, setDataTB] = useState([]);
    //alert
    const [processAlert, setprocessAlert] = useState({
        show_Alert: false,
        showProgress: false,
        showCancelButton: true,
        showConfirmButton: true,
        cancelText: "",
        confirmText: "",
        title: "Thông báo",
        message: ""
    });
    _showProcess = () => {
        setprocessAlert({ ...processAlert, showProgress: true })
    }
    _hideProcess = () => {

        setprocessAlert({ ...processAlert, showProgress: false })
    }
    _showAlert = (mess, callback) => {
        setprocessAlert({
            ...processAlert,
            show_Alert: true,
            showProgress: false,
            showCancelButton: true,
            showConfirmButton: typeof showConfirmButton != "undefined" ? showConfirmButton : false,
            cancelText: "Đóng",
            confirmText: "Đồng ý",
            title: "Thông báo",
            message: mess
        })
        if (typeof callback != "undefined")
            callback();
    }
    _hideAlert = () => {
        setprocessAlert({
            ...processAlert,
            show_Alert: false,
            showProgress: false,
            showCancelButton: true,
            showConfirmButton: false,
            cancelText: "Đóng",
            confirmText: "",
            title: "Thông báo",
            message: ""

        })
    }
    _getCountTB = () => {
        GetDataParam("post", {
            idNguoiDung: userdata.user_Id,
            idTruongHoc: userdataHS.idTruongHoc,
            idHocSinh: userdataHS.idHocSinh,
        }, userdata.token, Const.DOMAIN_API + "/api/thongbao/NotificationUnRead", navigation).then((response) => {
            console.log("số thông báo", response);
            if (response.status == "T") {
                dispatch(updateThongbao(response.data.count));
            }
        })
    }
    updateDaDocThongBao = (idThongBao) => {
        GetDataParam("post", {
            idNguoiDung: userdata.user_Id,
            idTruongHoc: userdataHS.idTruongHoc,
            idHocSinh: userdataHS.idHocSinh,
            idThongBao: idThongBao,
        }, userdata.token, Const.DOMAIN_API + "/api/thongbao/NotificationRead", navigation).then((response) => {
            console.log(" chi tiet thu", response.data);
            _getCountTB();

        })
    }
    getThongbaoHP = () => {
        console.log("xxxxxx", userdataHS)
        GetDataParam("post", {
            idNguoiDung: userdata.user_Id,
            idTruongHoc: userdataHS.idTruongHoc,
            idHocSinh: userdataHS.idHocSinh,
            loai: 1
        }, userdata.token, Const.DOMAIN_API + "/api/thongbao/ListNotification", navigation).then((response) => {
            console.log("Ds thong bao  sdsdsd hphi", response);
            if (response.status == "T") {
                setDataTB(response.data.lsThongBao);
            }
            else {
                _showAlert(response.mess);
            }
        })
    }
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            getThongbaoHP();
        });
        // Return the function to unsubscribe from the event so it gets removed on unmount
        return unsubscribe;
    }, [userdataHS])
    return (
        <View style={{ flex: 1, backgroundColor: "#ffff" }}>
            <ScrollView>
                {dataTB.length > 0 ?

                    dataTB.map((item, index) => {
                        return (
                            <TouchableOpacity
                                onPress={() => {
                                    navigation.navigate("ThongBaoKhoanPhi", { idDotThu: item.idDotThu });
                                    updateDaDocThongBao(item.idThongBao)
                                }}
                                key={item.idThongBao} style={{ flexDirection: "column", marginTop: 5 }}>
                                <View style={{ width: width, height: 100, flexDirection: "row" }}>
                                    <View style={{ width: 60, height: "100%", alignItems: "center", justifyContent: "center" }}>
                                        <View style={{
                                            width: 50, height: 50, justifyContent: "center", alignItems: "center", borderRadius: 25,

                                            shadowColor: "#000",
                                            shadowOffset: {
                                                width: 0,
                                                height: 2,
                                            },
                                            shadowOpacity: 0.25,
                                            shadowRadius: 3.84,

                                            elevation: 5,
                                            backgroundColor: "#ffff"

                                        }}>
                                            <SvgIconThongBao color={item?.trangThai == 1 ? "#8C8C8C" : "#2b579a"} />
                                        </View>

                                    </View>
                                    <View style={{ width: width - 90, height: "100%", flexDirection: "column" }}>
                                        <View style={{ width: width - 70, justifyContent: "center", alignItems: "flex-start", height: 30 }}>
                                            <Text numberOfLines={1} style={{ fontWeight: "bold", fontSize: RFPercentage(2), width: "90%", color: item?.trangThai == 1 ? "#8C8C8C" : "black" }}>{item.tieuDe}</Text>
                                        </View>
                                        <View style={{ width: width - 90, height: 40, paddingHorizontal: 5 }}>
                                            <Text numberOfLines={2} style={{ fontSize: RFPercentage(1.8), color: item?.trangThai == 1 ? "#8C8C8C" : "black" }}>{item.noiDung}</Text>
                                        </View>
                                        <View style={{ width: width - 70, height: 30 }}>
                                            <Text numberOfLines={1} style={{ fontSize: RFPercentage(1.8), marginHorizontal: 10, marginTop: 3, color: item?.trangThai == 1 ? "#8C8C8C" : "black" }}><MaterialCommunityIcons color={item?.trangThai == 1 ? "#8C8C8C" : "black"} name={"clock-time-eight-outline"} size={15} /> {moment(item.ngayThongBao).format("DD-MM-YYYY")}</Text>
                                        </View>
                                    </View>
                                    <View style={{ width: 30, height: "100%", alignItems: "center" }}>
                                        <SimpleLineIcons size={20} name="arrow-right" color="#8C8C8C" style={{ marginTop: 8 }} />
                                    </View>

                                </View>
                                <View style={{ width: width, height: 1, flexDirection: "row", backgroundColor: "#E8E8E8" }}></View>
                            </TouchableOpacity>



                        );

                    })

                    : null
                }
            </ScrollView>
            <AwesomeAlert
                show={processAlert.show_Alert}
                showProgress={false}
                title="Thông báo"
                message={processAlert.message}
                closeOnTouchOutside={true}
                closeOnHardwareBackPress={false}
                showCancelButton={processAlert.showCancelButton}
                showConfirmButton={processAlert.showConfirmButton}
                cancelText={processAlert.cancelText}
                confirmText={processAlert.confirmText}
                confirmButtonStyle={{
                    borderWidth: 1,
                    borderColor: Const.BLUE_COLOR,
                    backgroundColor: "#ffff"
                }}
                useNativeDriver={true}
                contentContainerStyle={{ backgroundColor: "#FFFF", borderRadius: 15, width: width }}
                titleStyle={{ color: Const.BLUE_COLOR, fontWeight: "bold" }}
                messageStyle={{ fontSize: RFPercentage(2), color: Const.BLUE_COLOR }}
                confirmButtonStyle={{
                    borderWidth: 1,
                    borderColor: Const.BLUE_COLOR,
                    backgroundColor: "#ffff",
                    width: width / 3,
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 40,
                    backgroundColor: Const.MAIN_COLOR, marginBottom: 10
                }}
                confirmButtonTextStyle={{ color: Const.LIGHT_COLOR }}
                cancelButtonStyle={{
                    borderWidth: 1,
                    borderColor: Const.BLUE_COLOR,
                    backgroundColor: "#ffff",
                    width: width / 3,
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 40, marginBottom: 10
                }}
                cancelButtonTextStyle={{ color: Const.BLUE_COLOR }}
                onCancelPressed={() => {
                    _hideAlert();
                }}
                onConfirmPressed={() => {

                }}
            />
        </View>
    );
}

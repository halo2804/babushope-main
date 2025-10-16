
import React, { useEffect, useState } from 'react';
import {
    Text,
    View,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    Platform,
    PermissionsAndroid
} from 'react-native';
//Redux
import HeaderComponent from '../component/HeaderComponent';
import Selection from '../component/Selection';
import GetDataBarbu from '../../API/GetDataBarbu';
import Const from '../../uilts/const';
import AwesomeAlert from 'react-native-awesome-alerts';
import { RFPercentage } from 'react-native-responsive-fontsize';
import ModalProcess from '../component/ModalProcess';
import { useDispatch, useSelector } from 'react-redux';
import helpers from '../../uilts/helpers';
import { QRScannerView } from 'react-native-qrcode-scanner-view';
const { width, height } = Dimensions.get('screen');
import { showAlert, showProcess, hideProcess, redirect } from '../../actions/alertAction';
import { RadioButton, TextInput } from 'react-native-paper';
export default function CheckInCa({ navigation, route }) {
    const dispatch = useDispatch();
    const [sotien, setSoTien] = useState("0");
    const userdata = useSelector((state) => state.user.userdata);

    useEffect(() => {

    }, []);
    onSubmitEditing = () => {
        dispatch(showProcess());
        GetDataBarbu("post", { user:userdata?.username, cash_in: sotien }, "", Const.DOMAIN_API1 + "moca", navigation, "", true).then((response) => {
            dispatch(hideProcess());
            if (response?.status == "1") {
                setTimeout(() => {
                    dispatch(showAlert(response?.mess));
                }, 500);
                dispatch(redirect({
                    routename: "Home"
                }));
            }
            else {
                setTimeout(() => {
                    dispatch(showAlert(response?.mess));
                }, 500);
                dispatch(redirect({
                    routename: "Home"
                }));
            }

        });
       
       
    }
    renderTitleBar = () => <Text style={{ color: 'white', textAlign: 'center', padding: 16 }}>Quét QR đơn hàng</Text>

    renderMenu = () => <TouchableOpacity onPress={() => {
        navigation.navigate("Home");
    }}><Text style={{ color: 'white', textAlign: 'left', padding: 16 }}>Thoát</Text></TouchableOpacity>
    return (
        <ScrollView>
            <View style={{ minHeight: height }}>
                <Selection size={16}>
                    <View style={{ height: 100, width: width, flexDirection: "row", flexWrap: "wrap" }}>
                    </View>
                    <TextInput
                        label="Số tiền Cash In "
                        value={sotien}
                        keyboardType="numeric"
                        onChangeText={text => setSoTien(text)}
                    // onSubmitEditing={onSubmitEditing}
                    />
                    <View style={{ minHeight: 200 }}>
                        <View style={{ height: 100, width: width, flexDirection: "row", flexWrap: "wrap" }}>

                        </View>
                        <View style={{ width: width, flexDirection: "row", justifyContent: "center" }}>
                           
                                <View style={{ width: width / 2 - 50, flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                                    <TouchableOpacity style={{
                                        width: width / 2 - 50, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center"
                                    }}
                                        onPress={() => {
                                            onSubmitEditing();
                                        }}
                                    >
                                        <Text style={{
                                            textTransform: "uppercase", fontWeight: "bold", color: Const.LIGHT_COLOR,
                                            fontSize: RFPercentage(2)
                                        }}>Check In</Text>
                                    </TouchableOpacity>
                                </View> 
                            <View style={{ width: width / 2 - 50, flexDirection: "row", justifyContent: "center", alignItems: "center", marginLeft: 10 }}>
                                <TouchableOpacity style={{
                                    width: width / 2 - 50, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center"
                                }}
                                    onPress={() => {
                                        
                                        navigation.navigate("Home");
                                    }}
                                >
                                    <Text style={{
                                        textTransform: "uppercase", fontWeight: "bold", color: Const.LIGHT_COLOR,
                                        fontSize: RFPercentage(2)
                                    }}>Về  màn hình chính</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Selection>

            </View>
        </ScrollView >
    );
}

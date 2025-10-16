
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
export default function ThanhToanDonHang({ navigation, route }) {
    const dispatch = useDispatch();
    const [showcamera, setshowcamera] = useState(false);
    const [checkca, setCheckCa] = useState(false);
    const [listsp, setLists] = useState([]);
    const [qr, setQR] = useState("");
    const [checked, setChecked] = useState("ck");
    const [sotien, setSoTien] = useState(0);
    const [tongtien, setTongTien] = useState(0);
    const [sotiendathanhtoan, setSotiendathanhtoan] = useState(0);
    const [madonhang, setMadonhang] = useState("");
    const userdata = useSelector((state) => state.user.userdata);
    requestCameraPermission = async () => {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: "Camera Permission",
                    message:
                        "App needs access to your camera " +
                        "so you can take awesome pictures.",
                    buttonNeutral: "Ask Me Later",
                    buttonNegative: "Cancel",
                    buttonPositive: "OK"
                }
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                // console.log("You can use the camera");
            } else {
                // console.log("Camera permission denied");
            }
        } catch (err) {
            console.warn(err);
        }
    };
    useEffect(() => {
        requestCameraPermission();
        _checkca();
    }, []);
    onSubmitEditing = () => {
        GetDataBarbu("post", { id: madonhang, tongtien: sotien }, "", Const.DOMAIN_API + "getqrmadon", navigation, "", true).then((response) => {
            dispatch(hideProcess());
            if (response?.error == "0") {
                setQR(response?.data?.data?.qrDataURL);
            }
            else {
                setTimeout(() => {
                    dispatch(showAlert("GET QR Loi"))
                }, 500);
                dispatch(redirect({
                    routename: "Home"
                }));
            }


            console.log(response);

        })
    }
    _getMadonhangQR = (mavanchuyen) => {
        setshowcamera(false);
        dispatch(showProcess());
        GetDataBarbu("post", { madonhang: mavanchuyen }, "", Const.DOMAIN_API + "getThanhToanDonhangByMadonhang", navigation, "", true).then((response) => {
            dispatch(hideProcess());
            if (response.status == "1") {

                setLists(response.data);
                setQR(response?.qr?.data?.qrDataURL);
                setTongTien(response?.tongtien)
                setSotiendathanhtoan(response?.tiendathanhtoan)
                if (response.data?.length > 0) {
                    setMadonhang(response.data[0].madonhang)
                }
            }
            else {
                setTimeout(() => {
                    dispatch(showAlert(response.mess))
                }, 500);
                dispatch(redirect({
                    routename: "Home"
                }));
            }
        })
    }
    renderTitleBar = () => <Text style={{ color: 'white', textAlign: 'center', padding: 16 }}>Quét QR đơn hàng</Text>

    renderMenu = () => <TouchableOpacity onPress={() => {
        navigation.navigate("Home");
    }}><Text style={{ color: 'white', textAlign: 'left', padding: 16 }}>Thoát</Text></TouchableOpacity>

    barcodeReceived = (event) => {
        console.log("xxxx", event.data)
        _getMadonhangQR(event.data);
    };
    _thanhtoantienmat = () => {
        setshowcamera(false);
        dispatch(showProcess());
        GetDataBarbu("post", { madon: madonhang, tongtien: tongtien, tiencoc: sotien, hinhthuc: "tm",uspr:userdata?.username }, "", Const.DOMAIN_API + "themtiencocdontutao", navigation, "", true).then((response) => {
            dispatch(hideProcess());
            if (response.error == "0") {
                setTimeout(() => {
                    dispatch(showAlert(response.mess))
                }, 500);
                dispatch(redirect({
                    routename: "Home"
                }));
            }
            else {
                // setTimeout(() => {
                //     dispatch(showAlert(response.mess))
                // }, 500);
                // dispatch(redirect({
                //     routename: "Home"
                // }));
            }
        })

    }
    _checkca = () => {
        setshowcamera(false);
        dispatch(showProcess());
        GetDataBarbu("post", { user: userdata?.username }, "", Const.DOMAIN_API1 + "checkca", navigation, "", true).then((response) => {
           
            dispatch(hideProcess());
            if (response.status == "1") {
                setshowcamera(true);
                setCheckCa(true);
                console.log({response});
            }
            else {
                setTimeout(() => {
                    dispatch(showAlert(response.mess))
                }, 500);
                dispatch(redirect({
                    routename: "Home"
                }));
            }
        })
    }
    return (
        <ScrollView>
            <View style={{ minHeight: height }}>

                {showcamera ?
                    <View style={{ flex: 1, opacity: 1 }}>
                        <QRScannerView
                            onScanResult={barcodeReceived}
                            renderHeaderView={renderTitleBar}
                            renderFooterView={renderMenu}
                            scanBarAnimateReverse={true} />
                    </View> :checkca?
                    <Selection size={16}>

                        {typeof listsp != "undefined" && listsp?.length > 0 && < View >
                            <Text
                                style={{
                                    fontStyle: 'normal',
                                    fontSize: 14,
                                    lineHeight: 24,
                                    letterSpacing: 0.2,
                                    color: '#25303D',
                                }}>
                                Mã đơn hàng:{''}
                                <Text style={{ color: '#FF2626' }}>
                                    {madonhang}
                                </Text>
                            </Text>
                            <Text
                                style={{
                                    fontStyle: 'normal',
                                    fontSize: 14,
                                    lineHeight: 24,
                                    letterSpacing: 0.2,
                                    color: '#25303D',
                                }}>
                                Tổng tiền:{''} {madonhang}
                                <Text style={{ color: '#FF2626' }}>
                                    {tongtien}
                                </Text>
                            </Text>
                            <Text
                                style={{
                                    fontStyle: 'normal',
                                    fontSize: 14,
                                    lineHeight: 24,
                                    letterSpacing: 0.2,
                                    color: '#25303D',
                                }}>
                                Số tiền đã  thanh toán:{''}
                                <Text style={{ color: '#FF2626' }}>
                                    {sotiendathanhtoan}
                                </Text>
                            </Text>
                            <Text
                                style={{
                                    fontStyle: 'normal',
                                    fontSize: 14,
                                    lineHeight: 24,
                                    letterSpacing: 0.2,
                                    color: '#25303D',
                                }}>
                                Số tiền còn lại phải thanh toán:{''}
                                <Text style={{ color: '#FF2626' }}>
                                    {tongtien - sotiendathanhtoan}
                                </Text>
                            </Text>
                        </View>}
                        {typeof listsp != "undefined" && listsp?.length > 0
                            && listsp?.map((item, index) => {
                                return (
                                    <TouchableOpacity key={index}

                                        style={{
                                            borderWidth: 1,
                                            borderColor: '#E4E4E4',
                                            borderRadius: 8,
                                            padding: 12,
                                            marginTop: 20,
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                        }}>
                                        <Image source={{ uri: Const.DOMAIN_BASE_API + item?.image }} style={{ width: RFPercentage(10), height: RFPercentage(10), marginHorizontal: 5 }} />
                                        <View style={{ width: width - 100, paddingRight: 20, paddingLeft: 5 }}>
                                            <Text
                                                style={[
                                                    {

                                                        fontWeight: '600',
                                                        fontSize: 15,
                                                        fontStyle: 'normal',
                                                        lineHeight: 24,
                                                        color: '#25303D',

                                                    },

                                                ]}>
                                                {item.pro_name}
                                            </Text>
                                            <Text
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontSize: 14,
                                                    lineHeight: 24,
                                                    letterSpacing: 0.2,
                                                    color: '#25303D',
                                                }}>
                                                SKU:{''}
                                                <Text style={{ color: '#FF2626' }}>
                                                    {item.sku}
                                                </Text>
                                            </Text>
                                            <Text
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontSize: 14,
                                                    lineHeight: 24,
                                                    letterSpacing: 0.2,
                                                    color: '#25303D',
                                                }}>
                                                Loại:{' '}
                                                <Text style={{ color: '#FF2626' }}>
                                                    {item.pro_name}
                                                </Text>
                                            </Text>
                                            <Text
                                                style={{
                                                    fontStyle: 'normal',
                                                    fontSize: 14,
                                                    lineHeight: 24,
                                                    letterSpacing: 0.2,
                                                    color: '#25303D',
                                                }}>
                                                Số lượng:{' '}
                                                <Text style={{ color: '#FF2626' }}>
                                                    {item.quantily}
                                                </Text>
                                            </Text>
                                        </View>
                                        <Image
                                            source={require('../../assets/images/dskhoanhocphi/down-arrow1.png')}
                                            style={{ marginTop: 53, marginRight: 4 }}
                                        />
                                    </TouchableOpacity>
                                );
                            })

                        }
                        <TextInput
                            label="Số tiền "
                            value={sotien}
                            keyboardType="numeric"
                            onChangeText={text => setSoTien(text)}
                        // onSubmitEditing={onSubmitEditing}
                        />
                        {checked == "ck" && <Image style={{ width: width - 50, height: width - 50, borderWidth: 1, borderColor: 'red', alignSelf: "center", marginVertical: 50 }} source={{ uri: qr }} />}
                        <View style={{ minHeight: 200 }}>
                            <View style={{ height: 100, width: width, flexDirection: "row", flexWrap: "wrap" }}>
                                <View style={{ flexDirection: "row", alignItems: "center" }}>
                                    <Text>Thanh toán chuyển khoản</Text>
                                    <RadioButton
                                        value="first"
                                        status={checked === 'ck' ? 'checked' : 'unchecked'}
                                        onPress={() => setChecked('ck')}
                                    />
                                </View>
                                <View style={{ flexDirection: "row", alignItems: "center" }}>
                                    <Text>Thanh toán tiền mặt</Text>
                                    <RadioButton
                                        value="second"
                                        status={checked === 'tm' ? 'checked' : 'unchecked'}
                                        onPress={() => setChecked('tm')}
                                    />
                                </View>
                            </View>
                            <View style={{ width: width, flexDirection: "row", justifyContent: "center" }}>
                                {checked == "tm" ?
                                    <View style={{ width: width / 2 - 50, flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                                        <TouchableOpacity style={{
                                            width: width / 2 - 50, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center"
                                        }}
                                            onPress={() => {
                                                // _donghangvagiaodonvivanchuyen(route.params?.madon);
                                                _thanhtoantienmat();
                                            }}
                                        >
                                            <Text style={{
                                                textTransform: "uppercase", fontWeight: "bold", color: Const.LIGHT_COLOR,
                                                fontSize: RFPercentage(2)
                                            }}>thanh toán tiền mặt</Text>
                                        </TouchableOpacity>
                                    </View> : <View style={{ width: width / 2 - 50, flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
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
                                            }}>Tạo mã QR</Text>
                                        </TouchableOpacity>
                                    </View>
                                }
                                <View style={{ width: width / 2 - 50, flexDirection: "row", justifyContent: "center", alignItems: "center", marginLeft: 10 }}>
                                    <TouchableOpacity style={{
                                        width: width / 2 - 50, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center"
                                    }}
                                        onPress={() => {
                                            // _donghangvagiaodonvivanchuyen(route.params?.madon);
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
                    </Selection>:null
                }
            </View>
        </ScrollView >
    );
}

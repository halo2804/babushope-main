
import React, { useEffect, useState } from 'react';
import {
    Text,
    View,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    Platform,
} from 'react-native';
//Redux
import HeaderComponent from '../component/HeaderComponent';
import Selection from '../component/Selection';
import GetDataBarbu from '../../API/GetDataBarbu';
import GetDataParam from '../../API/GetDataParam';
import Const from '../../uilts/const';
import AwesomeAlert from 'react-native-awesome-alerts';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useDispatch, useSelector } from 'react-redux';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import helpers from '../../uilts/helpers';
const { width, height } = Dimensions.get('screen');
import Modal from "react-native-modal";
import { showAlert, showProcess, hideProcess, redirect } from '../../actions/alertAction';
import RenderHtml from 'react-native-render-html';
export default function QR({ navigation, route }) {
    const dispatch = useDispatch();
    const [listsp, setlistsp] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const [datacombo, setDataCombo] = useState([]);
    const [note, setNote] = useState("");
    const [orderstatus, setOrderstatus] = useState("");
    const [listimage, setlistimage] = useState([]);
    const [donngoai, setDonngoai] = useState(false);
    const [location, setLocation] = useState([]);

    // ds hoc phi
    getdonbyid = async (id) => {
        console.log({ id });
        dispatch(showProcess());

        GetDataParam(
            'post',
            {
                id: id,
            },
            Const.DOMAIN_API + 'getchitietorder1',
            navigation,
        ).then(async response => {
            dispatch(hideProcess());
            console.log('Danh sách sản phẩm', response?.data?.chitietdon);
            console.log('Danh sách sản phẩm 1', response?.data);
            if (response?.status == 1) {
                setlistsp(response?.data?.chitietdon);
                setNote(response?.data?.ghichu);
                setLocation(response?.data?.location);
                setOrderstatus(response?.data?.orderstatus)
            }
            else {
                dispatch(showAlert(response.mess));
            }
        });


    };
    useEffect(() => {
        if (route.params?.madon) {
            const unsubscribe = navigation.addListener('focus', () => {
                getdonbyid(route.params?.madon);
            });
            return unsubscribe;
        }
        // getdonbyid('abcdetest');
    }, [route.params?.madon]);

    _donghang = (donghang) => {
        dispatch(showProcess());
        GetDataBarbu("post", { madon: donghang }, "", Const.DOMAIN_API + "donghang", navigation, "", true).then((response) => {
            dispatch(hideProcess());
            if (response.status == "1") {
                dispatch(showAlert(response.mess));
                dispatch(redirect({
                    routename: "Home"
                }));
            }
            else {
                setTimeout(() => {
                    dispatch(showAlert(response.mess))
                }, 500);
            }
        })
    }
    _donghangvagiaodonvivanchuyen = (donghang) => {
        dispatch(showProcess());
        GetDataBarbu("post", { madon: donghang }, "", Const.DOMAIN_API + "donghangvagiaodonvivanchuyen", navigation, "", true).then((response) => {
            dispatch(hideProcess());
            if (response.status == "1") {
                dispatch(showAlert(response.mess));
                dispatch(redirect({
                    routename: "Home"
                }));
            }
            else {
                setTimeout(() => {
                    dispatch(showAlert(response.mess))
                }, 500);
            }
        })
    }
    _getchitietcombo = (sku) => {
        GetDataBarbu("post", { sku: sku }, "", Const.DOMAIN_API + "getchitietcombo", navigation, "", true).then((response) => {

            console.log({ response });
            if (response.status == "1") {
                if (response?.data?.length > 0) {
                    setDataCombo(response?.data);
                    setIsVisible(true);
                }
                else {
                    setTimeout(() => {
                        dispatch(showAlert("Không tìm thấy sản phẩm con"))
                    }, 500);
                }

            }
            else {
                setTimeout(() => {
                    dispatch(showAlert(response.mess))
                }, 500);
            }
        })
    }
    findVitri=(id)=>{
       return location.filter((item) => item?.idproduct == id)
    }
    _findImage = (item_id) => {
        // console.log("sku", item_id);
        return listimage.find(x => x.item_id === item_id);
    }
    const _renderDon = () => {
        return (
            <Selection size={16}>
                {note != "" && <View style={{
                    borderWidth: 1,
                    borderColor: '#E4E4E4',
                    borderRadius: 8,
                    padding: 12,
                    marginTop: 20,
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    width: width - 20,
                }}>
                    <Text style={{ fontWeight: "bold", fontSize: 18, textAlign: "center", width: "100%" }}>Ghi chú đơn</Text>
                    <Text style={{ color:"red", textAlign: "center", width: "100%" }}>{note}</Text>
                </View>}
                {orderstatus == "CANCELLED" ? <Text style={{ fontWeight: "bold", marginTop: 20, fontSize: RFPercentage(2.5) }}>Trạng thái:<Text style={{ fontWeight: "normal", color: "red" }}> Đơn hàng đã hủy</Text></Text> : <Text style={{ fontWeight: "bold", marginTop: 20, fontSize: RFPercentage(2.5) }}>Trạng thái:<Text style={{ fontWeight: "normal", color: "red" }}> {route.params?.trangthai == 2 ? "Đơn đã gửi đi" : route.params?.trangthai == 1 ? "Đơn đã đóng hàng" : route.params?.trangthai == 3 ? "Đơn được trả về" : "Đơn chưa  đóng hàng"}</Text></Text>}
                {typeof listsp != "undefined" && listsp?.length > 0
                    && listsp?.map((item, index) => {
                        return (
                            <View key={index}

                                style={{
                                    borderWidth: 1,
                                    borderColor: '#E4E4E4',
                                    borderRadius: 8,
                                    padding: 12,
                                    marginTop: 20,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    width: width - 20,
                                }}>
                                <Image source={{ uri: Const.DOMAIN_BASE_API + item?.image }} style={{ width: RFPercentage(10), height: RFPercentage(10), marginHorizontal: 5 }} />
                                <View style={{ width: width - 150, paddingRight: 20, paddingLeft: 5 }}>
                                    <Text
                                        style={[
                                            {
                                                // fontFamily: 'MyriadPro',
                                                fontWeight: '600',
                                                fontSize: 15,
                                                fontStyle: 'normal',
                                                lineHeight: 24,
                                                color: '#25303D',

                                            },
                                            // Platform.OS == 'android' && {fontFamily: 'MyriadPro'},
                                        ]}>
                                        {item?.pro_name}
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
                                            {item.quantity}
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
                                        Vị trí:{' '}
                                        <Text style={{ color: '#FF2626' }}>                                           
                                          {findVitri(item?.pro_id)?.map(x=><Text>{x.name}{", "}</Text>)}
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
                                        Ghi chú:
                                    </Text>
                                    <RenderHtml
                                        contentWidth={"100%"}
                                        source={{ html: item?.note }}
                                    />
                                </View>{ item?.sku?.includes("CB-")&&
                                    <TouchableOpacity style={{ justifyContent: "center" }} onPress={() => {
                                        _getchitietcombo(item.sku);
                                    }} >
                                        <EvilIcons name="arrow-right" size={40} />
                                    </TouchableOpacity>
                                }

                            </View>
                        );
                    })
                }
                {typeof listsp != "undefined" && orderstatus == "CANCELLED" ? null :
                    !["1", "2", "3"].includes(route.params?.trangthai) && (<View><TouchableOpacity style={{
                        width: width - 32, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center", marginTop: 30, marginBottom: 30
                    }}
                        onPress={() => {
                            _donghang(route.params?.madon);
                        }}
                    >
                        <Text style={{
                            textTransform: "uppercase", fontWeight: "bold", color: Const.LIGHT_COLOR,
                            fontSize: RFPercentage(2)
                        }}>Đóng hàng</Text>
                    </TouchableOpacity>
                        {route.params?.madon?.includes("-BB-") && <TouchableOpacity style={{
                            width: width - 32, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center", marginTop: 30, marginBottom: 30
                        }}
                            onPress={() => {
                                _donghangvagiaodonvivanchuyen(route.params?.madon);
                            }}
                        >
                            <Text style={{
                                textTransform: "uppercase", fontWeight: "bold", color: Const.LIGHT_COLOR,
                                fontSize: RFPercentage(2)
                            }}>Đóng hàng và giao cho đơn vị vận chuyển</Text>
                        </TouchableOpacity>}
                    </View>)}
            </Selection>
        );


    }
    return (
        <View style={{ flex: 1, backgroundColor: '#ffff' }}>
            <HeaderComponent
                title="Danh sách sản phầm đơn hàng"
                nav={navigation}
                backgroud={true}
                _route="Home"
            />
            <ScrollView>
                {_renderDon()}
            </ScrollView>
            <Modal
                animationInTiming={0.1}
                animationOutTiming={0.1}
                backdropOpacity={0.7}
                transparent={true}
                useNativeDriver={true}
                isVisible={isVisible}>
                <View style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 1,
                    backgroundColor: "#ffff"
                }}>
                    <ScrollView style={{ marginVertical: 40 }}>
                        {typeof datacombo != "undefined" && datacombo?.length > 0
                            && datacombo.map((item, index) => {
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
                                                        // fontFamily: 'MyriadPro',
                                                        fontWeight: '600',
                                                        fontSize: 15,
                                                        fontStyle: 'normal',
                                                        lineHeight: 24,
                                                        color: '#25303D',

                                                    },
                                                ]}>
                                                {item.name}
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
                    </ScrollView>
                    <TouchableOpacity
                        style={{ position: "absolute", top: 10, right: 10, height: 40, width: 40, alignItems: "center", justifyContent: "center" }}
                        onPress={() => {
                            setIsVisible(false);
                        }}>
                        <EvilIcons name="close" size={30} />
                    </TouchableOpacity>
                </View>

            </Modal >
        </View>
    );
}

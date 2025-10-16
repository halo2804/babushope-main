
import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, TextInput, Text, StyleSheet, Image, TouchableWithoutFeedback, Dimensions, Modal, Platform } from 'react-native';
import Const from '../../../uilts/const';
import IconAntDesign from 'react-native-vector-icons/AntDesign';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { ScrollView } from 'react-native-gesture-handler';
import AModal from 'react-native-modal';
const { width, height } = Dimensions.get("screen");
function ListHSModal({ isVisible, onselectHS, onClose, danhsachhocsinh }) {
    const [value, setValue] = useState(danhsachhocsinh.length > 0 ? danhsachhocsinh[0].maHocSinh : "");
    if(Platform.OS=="ios")
    return (
        <TouchableWithoutFeedback style={styles.centeredView}>
            <Modal
                animationType="slide"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => {
                    onClose();
                }}
            >
                <TouchableOpacity onPress={onClose} style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <View style={{ alignItems: 'center', marginTop: 10, justifyConternt: 'center', flexDirection: 'column', minHeight: 100, paddingBottom: 40, backgroundColor: "#ffff",width:"100%" }}>
                            <Text style={{ marginBottom: 20, fontSize: 16, fontWeight: "bold", color: Const.BLUE_COLOR, textTransform: "uppercase", marginTop: 10 }}>
                                Chọn học sinh theo dõi
                            </Text>
                            <View style={{ flexDirection: "column", width: "100%", alignItems: "center", justifyContent: "center", minHeight: 120 }}>
                                <ScrollView>
                                    {danhsachhocsinh.map((res, index) => {
                                        return (

                                            <TouchableOpacity key={index}
                                                onPress={() => {
                                                    console.log("!21212121");
                                                }}

                                                style={{
                                                    width: width * 0.8, height: width * 0.8 / 4, backgroundColor: "#ffff", flexDirection: "row", borderRadius: 10,
                                                    shadowColor: "#000",
                                                    shadowOffset: {
                                                        width: 0,
                                                        height: 1,
                                                    },
                                                    shadowOpacity: 0.22,
                                                    shadowRadius: 2.22,

                                                    elevation: 3,
                                                    marginBottom: 10,
                                                }}>
                                                <View style={{ width: width * 0.8 / 6, borderBottomRightRadius: width * 0.8 / 4, backgroundColor: Const.MAIN_COLOR, justifyContent: "center", borderBottomLeftRadius: 10, borderTopLeftRadius: 10 }}>
                                                    <Image source={require("../../../assets/images/avatar.jpg")} style={{ width: width * 0.8 / 5, height: width * 0.8 / 5, backgroundColor: "#ffff", borderRadius: width * 0.8 / 10, marginLeft: 20 }} />


                                                </View>
                                                <View style={{ width: width * 0.8 * 0.65, paddingLeft: width * 0.8 / 10 + 20, flexDirection: "column", justifyContent: "center" }}>
                                                    <Text style={{ fontSize: RFPercentage(2), fontWeight: "bold", textTransform: "uppercase", color: Const.MAIN_COLOR }}>{res.tenHocSinh}</Text>
                                                    <Text style={{ fontSize: RFPercentage(2), fontWeight: "bold", color: Const.MAIN_COLOR }}>Mã HS: <Text></Text>{res.maHocSinh}</Text>
                                                    <Text style={{ fontSize: RFPercentage(2), fontWeight: "bold", color: Const.MAIN_COLOR }}>Lớp: <Text></Text>{res.lopHocSinh}</Text>

                                                </View>
                                                <View style={{
                                                    width: width * 0.8 / 6, flexDirection: "column", shadowColor: "#000",

                                                    // borderWidth:1,
                                                    alignItems: "center",
                                                }}>
                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            setValue(res.maHocSinh);
                                                            onselectHS(res.idTruongHoc, res.maHocSinh);
                                                            onClose();



                                                        }}
                                                        style={{ height: width * 0.8 / 9, width: width * 0.8 / 9, alignItems: "center", justifyContent: "center", borderRadius: width * 0.8 / 18, backgroundColor: Const.MAIN_COLOR_2, marginTop: 10 }}>
                                                        {value === res.maHocSinh ? <IconAntDesign size={20} name="check" color={Const.BLUE_COLOR} /> : <Feather name="edit-2" size={RFPercentage(2)} color={Const.BLUE_COLOR} />}
                                                    </TouchableOpacity>

                                                </View>
                                            </TouchableOpacity>


                                        );
                                    })}
                                </ScrollView>

                            </View>
                        </View>
                    </View>
                </TouchableOpacity>

            </Modal>
        </TouchableWithoutFeedback>
    );
    else
    return (
        <TouchableWithoutFeedback style={styles.centeredView}>
            <AModal
                useNativeDriver={Platform.OS == "android" ? true : false}
                animationType="slide"
                transparent={true}
                isVisible={isVisible}
                avoidKeyboard={true}
                onRequestClose={() => {
                    onClose();
                }}
            >
                <TouchableOpacity onPress={onClose} style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <View style={{ alignItems: 'center', marginTop: 10, justifyConternt: 'center', flexDirection: 'column', minHeight: 100, paddingBottom: 40, backgroundColor: "#ffff",width:"100%" }}>
                            <Text style={{ marginBottom: 20, fontSize: 16, fontWeight: "bold", color: Const.BLUE_COLOR, textTransform: "uppercase", marginTop: 10 }}>
                                Chọn học sinh theo dõi
                            </Text>
                            <View style={{ flexDirection: "column", width: "100%", alignItems: "center", justifyContent: "center", minHeight: 120 }}>
                                <ScrollView>
                                    {danhsachhocsinh.map((res, index) => {
                                        return (

                                            <TouchableOpacity key={index}
                                                onPress={() => {
                                                    console.log("!21212121");
                                                }}

                                                style={{
                                                    width: width * 0.8, height: width * 0.8 / 4, backgroundColor: "#ffff", flexDirection: "row", borderRadius: 10,
                                                    shadowColor: "#000",
                                                    shadowOffset: {
                                                        width: 0,
                                                        height: 1,
                                                    },
                                                    shadowOpacity: 0.22,
                                                    shadowRadius: 2.22,

                                                    elevation: 3,
                                                    marginBottom: 10,
                                                }}>
                                                <View style={{ width: width * 0.8 / 6, borderBottomRightRadius: width * 0.8 / 4, backgroundColor: Const.MAIN_COLOR, justifyContent: "center", borderBottomLeftRadius: 10, borderTopLeftRadius: 10 }}>
                                                    <Image source={require("../../../assets/images/avatar.jpg")} style={{ width: width * 0.8 / 5, height: width * 0.8 / 5, backgroundColor: "#ffff", borderRadius: width * 0.8 / 10, marginLeft: 20 }} />


                                                </View>
                                                <View style={{ width: width * 0.8 * 0.65, paddingLeft: width * 0.8 / 10 + 20, flexDirection: "column", justifyContent: "center" }}>
                                                    <Text style={{ fontSize: RFPercentage(2), fontWeight: "bold", textTransform: "uppercase", color: Const.MAIN_COLOR }}>{res.tenHocSinh}</Text>
                                                    <Text style={{ fontSize: RFPercentage(2), fontWeight: "bold", color: Const.MAIN_COLOR }}>Mã HS: <Text></Text>{res.maHocSinh}</Text>
                                                    <Text style={{ fontSize: RFPercentage(2), fontWeight: "bold", color: Const.MAIN_COLOR }}>Lớp: <Text></Text>{res.lopHocSinh}</Text>

                                                </View>
                                                <View style={{
                                                    width: width * 0.8 / 6, flexDirection: "column", shadowColor: "#000",

                                                    // borderWidth:1,
                                                    alignItems: "center",
                                                }}>
                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            setValue(res.maHocSinh);
                                                            onselectHS(res.idTruongHoc, res.maHocSinh);
                                                            onClose();



                                                        }}
                                                        style={{ height: width * 0.8 / 9, width: width * 0.8 / 9, alignItems: "center", justifyContent: "center", borderRadius: width * 0.8 / 18, backgroundColor: Const.MAIN_COLOR_2, marginTop: 10 }}>
                                                        {value === res.maHocSinh ? <IconAntDesign size={20} name="check" color={Const.BLUE_COLOR} /> : <Feather name="edit-2" size={RFPercentage(2)} color={Const.BLUE_COLOR} />}
                                                    </TouchableOpacity>

                                                </View>
                                            </TouchableOpacity>


                                        );
                                    })}
                                </ScrollView>

                            </View>
                        </View>
                    </View>
                </TouchableOpacity>

            </AModal>
        </TouchableWithoutFeedback>
    );
}
export default ListHSModal;
const styles = StyleSheet.create({

    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        // marginTop: 22,
        backgroundColor: 'rgba(52, 52, 52, 0.8)'
    },
    modalView: {
        margin: 20,
        backgroundColor: "white",
        borderRadius: 20,
        padding: 10,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
});
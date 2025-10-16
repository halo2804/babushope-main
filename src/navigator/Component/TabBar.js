import * as React from 'react';
import { View, Text, TouchableOpacity, Dimensions, Platform, Image } from 'react-native';
import SvgIconThongBao from '../../screen/component/Icon/SvgIconThongBao';
import SvgIconHome from '../../screen/component/Icon/SvgIconHome';
import SvgUserTabar from '../../screen/component/Icon/SvgUserTabar';
import { RFPercentage } from 'react-native-responsive-fontsize';
import Const from '../../uilts/const';
const { width, height } = Dimensions.get("screen");
import { useSelector } from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
// 2.2.0
function IconRender({ name, style, color, isFocused }) {
    switch (name) {
        case "Trangchu":
            if (isFocused)
                return (

                    <Image source={require("../../assets/icon/homeden.png")} style={{ width: RFPercentage(3), height: RFPercentage(3) }} />
                )
            else
                return (


                    <Image source={require("../../assets/icon/hometrang.png")} style={{ width: RFPercentage(3), height: RFPercentage(3) }} />
                )
            break;
        case "Thongbao":
            if (isFocused)
                return (
                    <Image source={require("../../assets/icon/thongbaoden.png")} style={{ width: RFPercentage(3), height: RFPercentage(3) }} />
                )
            else
                return (
                    <Image source={require("../../assets/icon/thongbaotrang.png")} style={{ width: RFPercentage(3), height: RFPercentage(3) }} />
                )
            break;
        case "Taikhoan":
            if (isFocused)
                return (
                    <Image source={require("../../assets/icon/tailhoanden.png")} style={{ width: RFPercentage(3), height: RFPercentage(3) }} />
                )
            else
                return (
                    <Image source={require("../../assets/icon/taikhoantrang.png")} style={{ width: RFPercentage(3), height: RFPercentage(3) }} />
                )
            break;
        default:
            return (
                <SvgUserTabar size={RFPercentage(3)} color={color} />
            );

    }
}
export default function TabBar({ state, descriptors, navigation }) {
    const tb = useSelector((state) => state.user.counttb);
    return (
        <View
            style={{
                flexDirection: 'row', justifyContent: "center", alignItems: "center", padding: 10, backgroundColor: "#ffff", shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 1,
                },
                shadowOpacity: 0.20,
                shadowRadius: 1.41,

                elevation: 2,
            }}>
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;
                const isFocused = state.index === index;
                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };

                return (
                    <TouchableOpacity key={index}
                        accessibilityRole="button"
                        accessibilityState={isFocused ? { selected: true } : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", justifyContent: "center", alignItems: "center", height: Platform.OS == "ios" ? 60 : 40, width: width / (state.routes.length) }}
                    >
                        <View style={[{ justifyContent: "center", alignItems: "center" }]}>
                            {label == "Thông báo" && tb > 0 ? <View style={{ width: RFPercentage(2.3), height: RFPercentage(2.3), borderRadius: RFPercentage(2.3) / 2, backgroundColor: "red", alignItems: "center", justifyContent: "center", position: "absolute", bottom: RFPercentage(2), left: RFPercentage(1), zIndex: 2 }}>
                                <Text style={{ fontSize: RFPercentage(1.5), color: "#ffff" }}>{tb}</Text>
                            </View>
                                : null}
                            <IconRender name={route.name} color={isFocused ? Const.BLACK_V2 : "#818287"} isFocused={isFocused} />
                        </View>
                        <Text style={{ color: isFocused ? Const.BLACK_V2 : "#818287", fontSize: RFPercentage(1.5), marginVertical: 10, }}>
                            {label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}
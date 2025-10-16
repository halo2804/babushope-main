
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Text, View, TextInput, TouchableHighlight, TouchableOpacity, Dimensions, Image, Platform, ScrollView, Keyboard, KeyboardAvoidingView } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Const from '../../uilts/const';
import AsyncStorage from '@react-native-community/async-storage';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
import GetDataParam from "../../API/GetDataParam"
import { showAlert, showProcess, hideProcess } from '../../actions/alertAction';
import HeaderComponentLogin from '../component/HeaderComponentLogin';
import { Checkbox } from 'react-native-paper';
//Redux
import { updateUser } from '../../actions/userActions';
import { useDispatch, useSelector } from 'react-redux';
const { width, height } = Dimensions.get("screen");
export default function login({ route, navigation }) {
  const dispatch = useDispatch();
  const usernameref = useRef("");
  const passwordref = useRef("");
  const [clearinput, setClearinput] = useState({
    username: false,
    password: false
  });
  const [checked, setChecked] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [hidepass, setHidePass] = useState({ "icon": "eye", secureTextEntry: true });
  const _loginPressed = () => {
    if (username.trim() == "" || password.trim() == "") {
      dispatch(showAlert("Tài khoản, mật khẩu không được để trống"))
      usernameref.current.focus();
    }
    else {
      dispatch(showProcess());
      GetDataParam("post", {
        username: username,
        password: password
      }, Const.DOMAIN_API1 + "login", navigation, "", true).then((response) => {
        dispatch(hideProcess());
        console.log("data", response);
        if (response.status == "1") {
          console.log("data_checked", checked);
          if (checked) {
            AsyncStorage.setItem("username", username);
            AsyncStorage.setItem("password", password);
          }
          else {
            AsyncStorage.removeItem("username");
            AsyncStorage.removeItem("password");
          }
          dispatch(updateUser({
            username: response.data.username,
            fullname: response.data.fullname,
          }));

        }
        else {
          setTimeout(() => {
            dispatch(showAlert(response.mess))
          }, 500);
        }
      })
    }
  };
  useEffect(() => {
    console.log({checked});
    AsyncStorage.getItem("luumk").then((luumk) => {
      console.log({luumk});
      if (luumk == "true") {
        AsyncStorage.getItem("username").then((_username) => {
          if(_username!=null)
          setUsername(_username);
        });
        AsyncStorage.getItem("password").then((_password) => {
          if(_password!=null)
          setPassword(_password);
        });
        setChecked(true);
      }
      else {
        setChecked(false)
      }
    });
  }, [checked]);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        backgroundColor: Const.LIGHT_COLOR,
        flexDirection: "column",
      }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <HeaderComponentLogin nav={navigation} title={"Đăng nhập"} des={"Xin chào, vui lòng nhập thông tin tài khoản để đăng nhập"} />
        <View style={{
          height: height * 7 / 10,
          width: width,
          justifyContent: "center", alignItems: "center"
        }}>
          <View style={{ minHeight: 150, width: width - 32, justifyContent: "center", alignItems: "center" }}>
            <View style={{ marginHorizontal: 16, backgroundColor: "#fff", minHeight: 150, width: width - 32 }}>
              <View style={{ height: height * 3 / 40, paddingVertical: 5 }}>
                <View style={{ height: 45, borderWidth: 1, borderRadius: 10, flexDirection: "row", alignItems: 'center', backgroundColor: Const.LIGHT_COLOR, borderColor: "#E4E4E4" }}>
                  <Image source={require("../../assets/icon/Group.png")} style={{ marginHorizontal: 5, width: RFPercentage(2.5), height: RFPercentage(2.5) }} />
                  <View style={{ height: RFPercentage(2.5), width: 1, backgroundColor: "#E4E4E4", marginHorizontal: 5 }}></View>
                  <TextInput style={{ flex: 1, height: "95%", fontSize: RFPercentage(2) }} placeholder={"Tài khoản"} placeholderTextColor={Const.BLUE_COLOR} onChangeText={(text) => {
                    if (text.trim() != "") {
                      setClearinput({ ...clearinput, username: true });
                    }
                    else {
                      setClearinput({ ...clearinput, username: false });
                    }
                    setUsername(text);

                  }}
                    value={username}
                    ref={usernameref}
                    onFocus={() => {
                      if (username.trim() != "") {
                        setClearinput({ ...clearinput, username: true });
                      }
                      else {
                        setClearinput({ ...clearinput, username: false });
                      }
                    }}
                    onBlur={() => {

                      setClearinput({ ...clearinput, username: false });

                    }}
                    autoComplete={"off"}
                  />
                  {clearinput.username &&
                    <TouchableOpacity onPress={() => {
                      setClearinput({ ...clearinput, username: false });
                      setUsername("");
                    }}>
                      <MaterialIcons name={"clear"} size={RFPercentage(2.5)} style={{ marginHorizontal: 5 }} color={Const.BLUE_COLOR} />
                    </TouchableOpacity>
                  }
                </View>
              </View>
              <View style={{ height: height * 3 / 40, paddingVertical: 5 }}>
                <View style={{ height: 45, borderWidth: 1, borderRadius: 10, flexDirection: "row", alignItems: 'center', backgroundColor: Const.LIGHT_COLOR, borderColor: "#E4E4E4" }}>
                  <Image source={require("../../assets/icon/lock.png")} style={{ marginHorizontal: 5, width: RFPercentage(2.1), height: RFPercentage(2.5) }} />
                  <View style={{ height: RFPercentage(2.5), width: 1, backgroundColor: "#E4E4E4", marginHorizontal: 5 }}></View>
                  <TextInput secureTextEntry={hidepass.secureTextEntry} style={{ flex: 1, height: "95%", fontSize: RFPercentage(2) }} placeholder={"Mật khẩu"} placeholderTextColor={Const.BLUE_COLOR}
                    onChangeText={(text) => {
                      if (text.trim() != "") {
                        setClearinput({ ...clearinput, password: true });
                      }
                      else {
                        setClearinput({ ...clearinput, password: false });
                      }
                      setPassword(text);
                    }}
                    value={password}
                    ref={passwordref}
                    onFocus={() => {
                      if (password.trim() != "") {
                        setClearinput({ ...clearinput, password: true });
                      }
                      else {
                        setClearinput({ ...clearinput, password: false });
                      }
                    }}
                    onBlur={() => {

                      setClearinput({ ...clearinput, password: false });

                    }}
                  />
                  {clearinput.password &&
                    <TouchableOpacity onPress={() => {
                      setClearinput({ ...clearinput, password: false });
                      setPassword("");
                    }}>
                      <MaterialIcons name={"clear"} size={RFPercentage(2.5)} style={{ marginHorizontal: 5 }} color={Const.ColorPladehoder} />
                    </TouchableOpacity>
                  }
                  <TouchableOpacity onPress={() => {
                    if (hidepass.secureTextEntry)
                      setHidePass({ icon: "eye-with-line", secureTextEntry: false })
                    else
                      setHidePass({ icon: "eye", secureTextEntry: true })
                  }}>
                    <Entypo name={hidepass.icon} size={RFPercentage(2.5)} style={{ marginHorizontal: 5 }} color={Const.ColorPladehoder} />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={{
                width: width - 32, height: RFPercentage(6), borderRadius: 10, justifyContent: 'flex-start', alignItems: "center", flexDirection: "row"
              }}
              >
                <Checkbox
                  status={checked ? 'checked' : 'unchecked'}
                  onPress={() => {

                    setChecked(!checked);
                    AsyncStorage.setItem("luumk", (!checked).toString());

                  }}
                />
                <Text style={{
                  fontWeight: "bold", color: Const.Blue_light,
                  fontSize: RFPercentage(2)
                }}>Lưu mật khẩu</Text>

              </View>
            </View>


            <TouchableOpacity style={{
              width: width - 32, height: RFPercentage(6), borderRadius: 10, backgroundColor: Const.Blue_light, justifyContent: 'center', alignItems: "center",
            }}
              onPress={() => {
                _loginPressed();
              }}
            >
              <Text style={{
                textTransform: "uppercase", fontWeight: "bold", color: Const.LIGHT_COLOR,
                fontSize: RFPercentage(2)
              }}>Đăng nhập</Text>
            </TouchableOpacity>
          </View>
          {/* <TouchableOpacity

            onPress={() => {
              navigation.navigate("ResetPasswordStep1")
            }}

            style={{ height: 40, flexDirection: "column", justifyContent: "center", alignItems: "center", fontSize: RFPercentage(2) }}>
            <Text style={{ color: Const.Blue_light }}>Quên mật khẩu</Text>
          </TouchableOpacity> */}

          <View style={{ height: height * 3 / 10, alignItems: "center" }}>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

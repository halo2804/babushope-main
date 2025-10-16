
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
import moment from 'moment';
import axios from 'axios';
const { width, height } = Dimensions.get('screen');
import { showAlert, showProcess, hideProcess, redirect } from '../../actions/alertAction';
import { CameraKitCameraScreen, CameraKitCamera } from 'react-native-camera-kit';
import { QRScannerView } from 'react-native-qrcode-scanner-view';
export default function ScanQRPlush({ navigation, route }) {
  const dispatch = useDispatch();
  const [showcamera, setshowcamera] = useState(true);
  const [listdon, setlistdon] = useState([]);
  const [listtmavanchuyen, setlisttmavanchuyen] = useState([]);
  const [mess, setmessage] = useState("");

  // ds hoc phi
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
  onBarcodeScan = async (qrvalue) => {
    console.log("maqr", qrvalue)
    console.log("list don", listdon)
    temp1 = [];
    temp1.push(qrvalue)

    if (!listtmavanchuyen.includes(qrvalue)) {
      await _getMadonhang(qrvalue);
      await setlisttmavanchuyen([...temp1, ...listtmavanchuyen]);
      temp1 = [];
    }

  }
  useEffect(() => {
    requestCameraPermission();
    CameraKitCamera.requestDeviceCameraAuthorization();
  }, []);
  _doitrangthaidonghang = () => {
    dispatch(showProcess());
    GetDataBarbu("post", { madons: listdon }, "", Const.DOMAIN_API + "listdongdonghang", navigation, "", true).then((response) => {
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
  _getMadonhang = (mavanchuyen) => {
    // setshowcamera(false);
    dispatch(showProcess());

    GetDataBarbu("post", { mavanchuyen: mavanchuyen }, "", Const.DOMAIN_API + "getDonhangByMadonhang", navigation, "", true).then((response) => {
      dispatch(hideProcess());

      if (response.status == "1") {
        console.log("data", response.data);
        if (response.data.TrangThaiDongHang != "1") {
          if (!listdon.includes(response.data.id)) {
            temp = [];
            temp.push(response.data.id)
            setlistdon([...temp, ...listdon]);
            setmessage("Quét đơn hàng " + response.data.id + " thành công");
            temp = [];

          }
        }
        else {
          setmessage("Đơn hàng đã quét rồi");
        }
      }
      else {
        setmessage("Đơn hàng chưa có trong dữ liệu cần cập nhập đơn hàng và mã vận chuyển");
      }
    });
    setTimeout(() => {
      setmessage("");
    }, 5000);
    // setshowcamera(true);
  }
  barcodeReceived = (event) => { 
    console.log("xxxx",event.data)
    // _getMadonhang( event.data);
    onBarcodeScan(event.data)
    };
  return (
    <View style={{ flex: 1 }}>
      {!showcamera && listdon.length > 0 && <HeaderComponent
        title="Danh sách sản phầm đơn hàng"
        nav={navigation}
        backgroud={true}
        _route="Home"
      />}
      {!showcamera && listdon.length > 0 && <Text style={{ marginTop: 50, width: width, color: "red", textAlign: "center" }}>Mã đơn hàng cập nhập trạng thái</Text>}
      {!showcamera && listdon.length > 0 &&
        <ScrollView contentContainerStyle={{ alignItems: "center" }}>
          {
            listdon.map((item, index) => {
              return (
                <Text style={{ marginTop: 10 }} key={index}>{item}</Text>
              )
            })
          }
          <TouchableOpacity onPress={() => {

            if (listdon.length > 0) {
              _doitrangthaidonghang()
            }
            else {
              dispatch(showAlert("Không có đơn hàng nào"))
            }
          }} style={{ marginTop: 50, width: width / 2, alignSelf: "center", backgroundColor: Const.Blue_light, height: 45, borderRadius: 10, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontWeight: "bold", color: "#ffff" }}>Đóng hàng</Text>
          </TouchableOpacity>
        </ScrollView>
      }
      {showcamera &&
        <View style={{ flex: 1 }}>
          {listdon.length > 0 && <View style={{ justifyContent: "center", alignItems: "center", position: "absolute", top: 75, zIndex: 10, justifyContent: "center", alignItems: "center", width: width }}>
            <Text style={{ color: "#ffff", fontWeight: "bold", textAlign: "center", color: "red" }}>Số đơn: {listdon.length}</Text>
          </View>}
          <View style={{ position: "absolute", top: 40, zIndex: 10, justifyContent: "center", alignItems: "center", width: width }}>
            <Text style={{ color: "#ffff", fontWeight: "bold", textAlign: "center" }}>Quét QR đơn hàng</Text>
          </View>
          <TouchableOpacity onPress={() => {
            setshowcamera(false);
          }} style={{ position: "absolute", bottom: 45, zIndex: 10, right: 10 }}>
            <Text style={{ color: "#ffff", fontWeight: "bold" }}>Xác nhận đơn hàng</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {
             navigation.navigate("Home");
          }} style={{ position: "absolute", bottom: 45, zIndex: 10, left: 10 }}>
            <Text style={{ color: "#ffff", fontWeight: "bold" }}>Thoát</Text>
          </TouchableOpacity>


          <View style={{ position: "absolute", top: 100, zIndex: 10, justifyContent: "center", alignItems: "center", width: width }}>
            <Text style={{ color: "#ffff", fontWeight: "200", textAlign: "center" }}>{mess}</Text>
          </View>
          <QRScannerView
            onScanResult={barcodeReceived}
            hintText="Mã đơn hoặc mã vận chuyển"
            scanBarAnimateReverse={true} />


        </View>}

    </View>
  );
}

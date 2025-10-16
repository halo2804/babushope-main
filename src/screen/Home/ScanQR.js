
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
export default function ScanQR({ navigation, route }) {
  const dispatch = useDispatch();
  const [showcamera, setshowcamera] = useState(true);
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
  useEffect(() => {
    requestCameraPermission();
  }, []);
  _getMadonhang = (mavanchuyen) => {
    setshowcamera(false);
    dispatch(showProcess());
    GetDataBarbu("post", { mavanchuyen: mavanchuyen }, "", Const.DOMAIN_API + "getDonhangByMadonhang", navigation, "", true).then((response) => {
      dispatch(hideProcess());
      if (response.status == "1") {
        console.log("data", response.data);
        navigation.navigate("QR", { madon: response.data.id, trangthai: response.data.TrangThaiDongHang })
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

  renderMenu = () => <TouchableOpacity onPress={()=>{
    navigation.navigate("Home");
  }}><Text style={{color:'white',textAlign:'left',padding:16}}>Thoát</Text></TouchableOpacity>

    


  barcodeReceived = (event) => { 
    console.log("xxxx",event.data)
    _getMadonhang( event.data);
    };

  return (
    <View style={{ flex: 1 }}>
      {showcamera &&
        <View style={{ flex: 1, opacity: 1 }}>
          <QRScannerView
            onScanResult={barcodeReceived}
            renderHeaderView={renderTitleBar}
            renderFooterView={renderMenu}
            scanBarAnimateReverse={true}
            hintText="Mã đơn hoặc mã vận chuyển"
             />
        </View>}

    </View>
  );
}

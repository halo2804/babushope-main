// import * as React from 'react';
import React, {useEffect, useState, version} from 'react';
import {
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableHighlight,
  Animated,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import Const from '../../../uilts/const';
import AsyncStorage from '@react-native-community/async-storage';
import Entypo from 'react-native-vector-icons/Entypo';
import GetDataParam from '../../../API/GetDataParam';

import Fontisto from 'react-native-vector-icons/Fontisto';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AwesomeAlert from 'react-native-awesome-alerts';
//Redux
import {updateUser, updateThongbao} from '../../../actions/userActions';
const {width, height} = Dimensions.get('screen');
import HeaderComponent from '../../component/HeaderComponent';
import {RFPercentage} from 'react-native-responsive-fontsize';
import {NavigationContainer} from '@react-navigation/native';
// import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import SvgIconThongBao from '../../component/Icon/SvgIconThongBao';
import SvgIconHome from '../../component/Icon/SvgIconHome';
import SvgUserTabar from '../../component/Icon/SvgUserTabar';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import Selection from '../../component/Selection';
export default function CTThongBaoChung({navigation, route}) {
  const dispatch = useDispatch();
  const [chitietTB, setChitietTB] = useState([]);
  const userdata = useSelector(state => state.user.userdata);
  const userdataHs = useSelector(state => state.user.userdatahs);
  //alert
  const [processAlert, setprocessAlert] = useState({
    show_Alert: false,
    showProgress: false,
    showCancelButton: true,
    showConfirmButton: true,
    cancelText: '',
    confirmText: '',
    title: 'Thông báo',
    message: '',
  });
  _showProcess = () => {
    setprocessAlert({...processAlert, showProgress: true});
  };
  _hideProcess = () => {
    setprocessAlert({...processAlert, showProgress: false});
  };
  _showAlert = (mess, callback) => {
    setprocessAlert({
      ...processAlert,
      show_Alert: true,
      showProgress: false,
      showCancelButton: true,
      showConfirmButton:
        typeof showConfirmButton !== 'undefined' ? showConfirmButton : false,
      cancelText: 'Đóng',
      confirmText: 'Đồng ý',
      title: 'Thông báo',
      message: mess,
    });
    if (typeof callback !== 'undefined') {
      callback();
    }
  };
  _hideAlert = () => {
    setprocessAlert({
      ...processAlert,
      show_Alert: false,
      showProgress: false,
      showCancelButton: true,
      showConfirmButton: false,
      cancelText: 'Đóng',
      confirmText: '',
      title: 'Thông báo',
      message: '',
    });
  };

  // Chi tiết đợt thu
  getChiTietThongBao = () => {
    GetDataParam(
      'post',
      {
        idNguoiDung: userdata.user_Id,
        idTruongHoc: userdataHs.idTruongHoc,
        idHocSinh: userdataHs.idHocSinh,
        idThongBao: route.params.idThongBao,
      },
      userdata.token,
      Const.DOMAIN_API + '/api/thongbao/NotificationGeneralDetail',
      navigation,
    ).then(response => {
      console.log('Ds thong bao  chung', response);
      if (response.status == 'T') {
        setChitietTB(response.data);
        _getCountTB();
      } else {
        _showAlert(response.mess);
      }
    });
  };
  _getCountTB = () => {
    GetDataParam(
      'post',
      {
        idNguoiDung: userdata.user_Id,
        idTruongHoc: userdataHs.idTruongHoc,
        idHocSinh: userdataHs.idHocSinh,
      },
      userdata.token,
      Const.DOMAIN_API + '/api/thongbao/NotificationUnRead',
      navigation,
    ).then(response => {
      console.log('số thông báo', response);
      if (response.status == 'T') {
        dispatch(updateThongbao(response.data.count));
      }
    });
  };
  useEffect(() => {
    getChiTietThongBao();
  }, []);
  return (
    <View style={{flex: 1, backgroundColor: '#ffffff'}}>
      <HeaderComponent
        title="Thông báo chung"
        nav={navigation}
        backgroud={true}
      />
      <ScrollView>
        {typeof chitietTB.idThongBao !== 'undefined' ? (
          <View>
            <Selection size={16}>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text
                  style={{
                    fontWeight: 'bold',
                    color: Const.BLACK_COLOR,
                    fontSize: 17,
                    lineHeight: 24,
                    marginTop: 12,
                    flexShrink: 1,
                  }}>
                  {chitietTB.tieuDe}
                </Text>
                <Image
                  source={require('../../../assets/images/thongbao/menu-51.png')}
                  style={{marginTop: 16}}
                />
              </View>
              <View style={{flexDirection: 'row'}}>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    flexDirection: 'row',
                  }}>
                  <Text
                    style={{
                      fontWeight: '500',
                      fontSize: 13,
                      lineHeight: 24,
                      color: Const.BROWN_COLOR,
                    }}>
                    <MaterialCommunityIcons
                      color={Const.BROWN_COLOR}
                      name={'clock-time-eight-outline'}
                      size={14}
                    />{' '}
                    {moment(chitietTB.ngayThongBao).format('DD/MM/YYYY')}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginLeft: 32,
                  }}>
                  <Image
                    source={require('../../../assets/images/thongbao/Group.png')}
                    style={[
                      {marginRight: 5, marginTop: 5},
                      Platform.OS == 'ios' && {
                        width: RFPercentage(2),
                        height: RFPercentage(2),
                      },
                    ]}
                  />
                  <Text
                    style={{
                      fontWeight: '500',
                      fontSize: 13,
                      lineHeight: 24,
                      color: Const.BROWN_COLOR,
                    }}>
                    Thông báo chung
                  </Text>
                </View>
              </View>
            </Selection>
            <View
              style={{
                borderBottomWidth: 10,
                borderBottomColor: '#F3F3F3',
                marginTop: 16,
                marginBottom: 16,
              }}
            />
            <Selection size={16}>
              <Text
                style={{
                  fontSize: 15,
                  lineHeight: 24,
                  fontWeight: '400',
                  color: Const.BLACK_COLOR,
                }}>
                {chitietTB.noiDung}{' '}
              </Text>
            </Selection>
          </View>
        ) : null}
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
          backgroundColor: '#ffff',
        }}
        useNativeDriver={true}
        contentContainerStyle={{
          backgroundColor: '#FFFF',
          borderRadius: 15,
          width: width,
        }}
        titleStyle={{color: Const.BLUE_COLOR, fontWeight: 'bold'}}
        messageStyle={{fontSize: RFPercentage(2), color: Const.BLUE_COLOR}}
        confirmButtonStyle={{
          borderWidth: 1,
          borderColor: Const.BLUE_COLOR,
          backgroundColor: '#ffff',
          width: width / 3,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 40,
          backgroundColor: Const.MAIN_COLOR,
          marginBottom: 10,
        }}
        confirmButtonTextStyle={{color: Const.LIGHT_COLOR}}
        cancelButtonStyle={{
          borderWidth: 1,
          borderColor: Const.BLUE_COLOR,
          backgroundColor: '#ffff',
          width: width / 3,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 40,
          marginBottom: 10,
        }}
        cancelButtonTextStyle={{color: Const.BLUE_COLOR}}
        onCancelPressed={() => {
          _hideAlert();
        }}
        onConfirmPressed={() => {}}
      />
    </View>
  );
}

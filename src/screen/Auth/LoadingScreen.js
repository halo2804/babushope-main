import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Alert, Platform, Dimensions } from 'react-native';
import Const from '../../uilts/const';
import { RFPercentage } from "react-native-responsive-fontsize";
const { width, height } = Dimensions.get("screen");
//ThirdParty
// import CustomSplashScreen from 'react-native-splash-screen';
import AsyncStorage from '@react-native-community/async-storage';
import { NavigationContainer } from '@react-navigation/native';
//Redux
import { updateIntro, updateRouteThongBao } from '../../actions/userActions';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
// import { createDrawerNavigator, } from '@react-navigation/drawer';
import Menu from '../Menu/Menu';
//Custom Modules
import AuthNavigator from '../../navigator/AuthNavigator';
import MainNavigator from '../..//navigator/MainNavigator';
import Intro from './Intro';
// firebase
import { fcmService } from '../ThongBao/Noti/FCMService'
import { localNotificationService } from '../ThongBao/Noti/LocalNotificationService';
// import DrawerNavigator from "../../navigator/Component/DrawerNavigator";
import { createStackNavigator, TransitionSpecs, HeaderStyleInterpolators, CardStyleInterpolators } from '@react-navigation/stack';

import ModalProcess from '../component/ModalProcess';
import AwesomeAlert from 'react-native-awesome-alerts';
import { hideAlert, redirect } from '../../actions/alertAction';

// const Drawer = createDrawerNavigator();
const AppStack = createStackNavigator();
function LoadingScreen({ navigation }) {
  const ref = useRef();
  const navigationRef = React.useRef(null);
  const loginStatus = useSelector((state) => state.user.loginStatus);
  const intro = useSelector((state) => state.user.intro);
  const dataAlert = useSelector((state) => state.alert);
  const dispatch = useDispatch();
  useEffect(() => {
    
    fcmService.registerAppWithFCM();
    fcmService.register(onRegister, onNotification, onOpenNotification);
    localNotificationService.configure(onOpenNotification);
    function onRegister(token) {
      console.log("[App] onRegister: ", token)
    }
    function onNotification(notify) {
      console.log("[App] onNotification: ", notify)
      const options = {
        soundName: 'default',
        playSound: true //,
      }
      localNotificationService.showNotification(
        1,
        notify.title,
        notify.body,
        notify,
        options
      )
    }
    function onOpenNotification(notify) {
      console.log("[App] onOpenNotification: ", notify)
      if (notify?.loai == 0) {
        dispatch(updateRouteThongBao({ routename: "ChitietThongbao", idThongBao: notify?.idThongBao }));
      }
      else if (notify?.loai == 1) {
        dispatch(updateRouteThongBao({ routename: "ThongBaoKhoanPhi", idDotThu: notify?.idDotThu }));
      }

    }
    // console.log({loginStatus});
    return () => {
      fcmService.unRegister()
      localNotificationService.unregister()
    }
  }, [loginStatus]);

  if (loginStatus === -1) {
    return <View style={styles.container} />;
  }
  ref && ref.current && ref.current.animateNextTransition();
  return (
    <NavigationContainer ref={navigationRef}>
     
        <AppStack.Navigator drawerContent={props => <Menu {...props} />}>
          {loginStatus === 0 ? <AppStack.Screen name="AuthNavigator" component={AuthNavigator}  options={{headerShown: false}} />:
           <AppStack.Screen name="MainNavigator" component={MainNavigator}   options={{headerShown: false}}/>}
        </AppStack.Navigator>
        <ModalProcess isVisible={dataAlert.showProgress} />
        <AwesomeAlert
          show={dataAlert.show_Alert}
          showProgress={false}
          title="Thông báo"
          message={dataAlert.message}
          closeOnTouchOutside={true}
          closeOnHardwareBackPress={false}
          showCancelButton={dataAlert.showCancelButton}
          showConfirmButton={dataAlert.showConfirmButton}
          cancelText={dataAlert.cancelText}
          confirmText={dataAlert.confirmText}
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
            dispatch(hideAlert());
            if (dataAlert.redirect.routename != "") {
              navigationRef.current?.navigate(dataAlert.redirect.routename,dataAlert.redirect.param);
              dispatch(redirect({
                routename: "",
                param: {}
              }));
            }
          }}
          onConfirmPressed={() => {

          }}
        />
     
    </NavigationContainer>


  );
}
const styles = StyleSheet.create({
  transitionContainer: { flex: 1, backgroundColor: '#ffff' },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffff',
  },
});

export default LoadingScreen;

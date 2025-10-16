// import * as React from 'react';
import React, {useEffect, useState} from 'react';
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
} from 'react-native';
import Const from '../../../uilts/const';
import AsyncStorage from '@react-native-community/async-storage';
import Entypo from 'react-native-vector-icons/Entypo';
import GetDataParam from '../../../API/GetDataParam';
import moment from 'moment';

import Fontisto from 'react-native-vector-icons/Fontisto';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AwesomeAlert from 'react-native-awesome-alerts';
//Redux
import {updateUser} from '../../../actions/userActions';
const {width, height} = Dimensions.get('screen');
import HeaderComponent from '../../component/HeaderComponent';
import {RFPercentage} from 'react-native-responsive-fontsize';
import {NavigationContainer} from '@react-navigation/native';
// import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import SvgIconThongBao from '../../component/Icon/SvgIconThongBao';
import SvgIconHome from '../../component/Icon/SvgIconHome';
import SvgUserTabar from '../../component/Icon/SvgUserTabar';
import {useDispatch, useSelector} from 'react-redux';
import Selection from '../../component/Selection';
export default function DsThongBaoChung({navigation}) {
  const dispatch = useDispatch();
  const userdata = useSelector(state => state.user.userdata);
  const userdataHS = useSelector(state => state.user.userdatahs);
  const [dataTB, setDataTB] = useState([]);
  const [listBlock, setListBlock] = useState([]);
  //alert
  useEffect(() => {
  
  }, []);
  return (
    <View style={{flex: 1, backgroundColor: '#f2f2f2'}}>
      <ScrollView>
        <Selection size={16} style={{marginBottom: 30}}>
        </Selection>
      </ScrollView>
    </View>
  );
}

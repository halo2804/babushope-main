import React, {useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
  Dimensions,
  Platform,
  FlatList,
  TextInput,
} from 'react-native';
import Const from '../../uilts/const';
function InputComponent({
  placeholder,
  keyboardType,
  lable,
  onChangeText,
  value,
  require,
  checkrequire,
  setRefInput,
  _height,
  multiline,
  blurOnSubmit,
  style,
  offLable = false,
  mrHorizontal = false,
  colorBorder = false,
  colorText = false,
}) {
  return (
    <View style={[{width: '100%', marginVertical: 10}, style]}>
      <View
        style={{
          borderWidth: 1,
          borderBottomColor: colorBorder ? '#E4E4E4' : '#555',
          borderColor: colorBorder ? '#E4E4E4' : Const.BLUE_COLOR,
          borderRadius: 5,
          zIndex: 1,
          paddingHorizontal: 5,
          height: typeof _height !== 'undefined' ? _height : 45,
          marginVertical: 0,
          marginHorizontal: mrHorizontal ? 0 : 20,
          justifyContent: 'center',
        }}>
        {!offLable ? (
          <View
            style={{
              position: 'absolute',
              top: -10,
              backgroundColor: '#ffff',
              left: 10,
            }}>
            <Text
              style={{
                color: colorText ? Const.DARK_COLOR : Const.BLUE_COLOR,
                fontSize: 14,
                fontWeight: '500',
                paddingHorizontal: 5,
              }}>
              {lable}{' '}
              <Text style={{color: 'red'}}>
                {typeof require !== 'undefined' && require ? '(*)' : ''}
              </Text>
            </Text>
          </View>
        ) : (
          <View />
        )}
        <TextInput
          style={{
            color: colorText ? '#25303D' : Const.MAIN_COLOR,
            height: typeof _height !== 'undefined' ? _height : 40,
          }}
          onChangeText={text => {
            onChangeText(text);
          }}
          placeholder={placeholder}
          keyboardType={
            typeof keyboardType !== 'undefined' ? keyboardType : 'default'
          }
          value={value}
          ref={setRefInput}
          multiline={typeof multiline !== 'undefined' ? true : false}
          blurOnSubmit={typeof blurOnSubmit !== 'undefined' ? true : false}
        />
      </View>
      <Text style={{color: 'red', marginHorizontal: 10}}>
        {typeof checkrequire !== 'undefined' && checkrequire != ''
          ? checkrequire
          : ''}
      </Text>
    </View>
  );
}
export default InputComponent;

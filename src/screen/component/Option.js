import React, {Component} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Flex from './Flex';

function Option({value, checked, label, style, onChange}) {
  return (
    <TouchableOpacity
      onPress={() => {
        onChange(value);
      }}
      style={style}>
      <Flex
        row
        style={{
          alignItems: 'center',
        }}>
        <MaterialCommunityIcons
          name={checked === value ? 'radiobox-marked' : 'radiobox-blank'}
          size={24}
          color={checked === value ? '#0099FE' : '#81878F'}
        />
        <Text> </Text>
        <Text>{label}</Text>
      </Flex>
    </TouchableOpacity>
  );
}

Option.defaultProps = {
  onChange: () => {},
  style: {},
};

export default Option;

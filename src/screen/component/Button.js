import React from 'react';
import {StyleSheet} from 'react-native';
import {Button as PaperButton} from 'react-native-paper';
import {theme} from '../core/theme';
const renderColor = type => {
  if (type === 'danger') {
    return '#ED1B24';
  }
  if (type === 'default') {
    return '#C4C4C4';
  }
  if (type === 'primary') {
    return '#3C95D6';
  }
  if (type === 'yellow') {
    return '#FF9933';
  }
  if (type === 'green') {
    return '#04D08C';
  }
  if (type === 'yellow_throungh') {
    return '#FFEA80';
  }
  if (type === 'primary_refe') {
    return '#00FFF0';
  }
  if (type === 'violet') {
    return '#614AD3';
  }
  if (type === 'screen') {
    return '#11A8FD';
  }
  if (type === 'brown') {
    return '#81878F';
  }
  if (type === 'brown_pale') {
    return '#E5E6EB';
  }
  if (type === 'bluelight') {
    return '#0099FE';
  }
  return '#fff';
};

export default function Button({mode, style, type, ...props}) {
  return (
    <PaperButton
      style={[styles.button, {backgroundColor: renderColor(type)}, style]}
      mode={mode}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    marginVertical: 10,
    paddingVertical: 2,
  },
  text: {
    fontWeight: 'bold',
    fontSize: 15,
    lineHeight: 26,
  },
});

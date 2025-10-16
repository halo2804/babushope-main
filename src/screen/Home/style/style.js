import { StyleSheet, Dimensions, Platform } from 'react-native';
import Const from "../../../uilts/const";
const styles = StyleSheet.create({
    scrollView: {
      backgroundColor: "#ffff"
    },
    engine: {
      position: 'absolute',
      right: 0,
    },
    body: {
      backgroundColor: "#ffff",
    },
    sectionContainer: {
      marginTop: 32,
      paddingHorizontal: 24,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: '600',
      color: "#ffff",
    },
    sectionDescription: {
      marginTop: 8,
      fontSize: 18,
      fontWeight: '400',
      color: "#ffff",
    },
    highlight: {
      fontWeight: '700',
    },
    footer: {
      color: "#2222",
      fontSize: 12,
      fontWeight: '600',
      padding: 4,
      paddingRight: 12,
      textAlign: 'right',
    },
  });
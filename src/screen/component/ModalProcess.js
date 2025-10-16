import React from 'react';
import {
    View, TouchableOpacity, TextInput, Text, StyleSheet, Image,
    // Modal,
    TouchableWithoutFeedback
} from 'react-native';
import Modal from "react-native-modal";
import Const from '../../uilts/const';
import { WaveIndicator, MaterialIndicator } from 'react-native-indicators';
const ModalProcess = ({ isVisible }) => {
    return (
        <Modal
            animationInTiming={0.1}
            animationOutTiming={0.1}
            backdropOpacity={0}
            transparent={true}
            useNativeDriver={true}
            isVisible={isVisible}>
            <View style={{
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <WaveIndicator color="rgb(0, 165, 232)" size={75} />
                <MaterialIndicator color="rgb(0, 165, 232)" size={54} trackWidth={2} style={{ position: 'absolute' }} />
                {/* <Image source={require("../../assets/images/logo-256.png")} style={{
                    width: 50,
                    height: 50,
                    position: 'absolute',
                }}/> */}


            </View>

        </Modal >
    );
};
export default ModalProcess;


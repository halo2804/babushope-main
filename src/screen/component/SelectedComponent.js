import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    ImageBackground,
    TouchableOpacity,
    ScrollView, Linking, Alert, Dimensions, Platform, FlatList, TextInput
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Const from '../../uilts/const';
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
const items = [
    {
      name: 'Loại dịch vụ',
      id: 0,
      children: [
        {
          name: 'Mát xa mặt',
          id: 10,
        },
        {
            name: 'Mát xa lưng',
          id: 17,
        },
        {
          name: 'Trị nám da mặt',
          id: 13,
        },
        {
          name: 'Triệt lông lách',
          id: 14,
        },
        {
          name: 'Trị tàn nhan',
          id: 15,
        },
        {
          name: 'Kẻ mắt'    ,
          id: 16,
        },
      ],
    },
  ];
SelectedComponent = ({ lable, data, uniqueKey, subKey, displayKey, onSelectedItemsChange, selectedItems, lablepladehoder, isloadding, onSelectedItemObjectsChange, disabled, require }) => {
    return (
        <View>
            <View style={{
                borderWidth: 1,
                borderBottomColor: "#555",
                borderColor: Const.BLUE_COLOR,
                marginVertical: 30, borderRadius: 5, zIndex: 1, justifyContent: "center", paddingHorizontal: 5, height: 45, marginVertical: 10, marginHorizontal: 20,
            }}>
                <View style={{ position: "absolute", top: -10, backgroundColor: "#ffff", left: 10 }}>
                    <Text style={{ color: Const.BLUE_COLOR, fontSize: 14, fontWeight: '500', paddingHorizontal: 5 }}>{lable} <Text style={{ color: "red" }}>{(typeof require != 'undefined' && require) ? "(*)" : ""}</Text></Text>
                </View>
                <SectionedMultiSelect
                    disabled={typeof disabled !== "undefined" ? disabled : false}
                    noResultsComponent={<Text style={{ color: 'red', textAlign: 'center', justifyContent: 'center' }}> Không có dữ liệu</Text>}
                    IconRenderer={MaterialIcons}
                    items={
                        items
                    }
                    subKey={typeof subKey != "undefined" ? subKey : "children"}
                    uniqueKey={typeof uniqueKey != "undefined" ? uniqueKey : "id"}
                    displayKey={typeof displayKey != "undefined" ? displayKey : "name"}
                    selectText={
                        lablepladehoder
                    }
                    single={true}
                    modalWithSafeAreaView
                    showDropDowns={true}
                    readOnlyHeadings={true}
                    onSelectedItemsChange={onSelectedItemsChange}
                    onSelectedItemObjectsChange={onSelectedItemObjectsChange}
                    // TODO:101
                    selectedItems={selectedItems}
                    expandDropDowns={true}
                    searchPlaceholderText={"Tìm kiếm "}
                    confirmText="Chọn"
                    showCancelButton={true}
                    loading={typeof isloadding !== "undefined" ? isloadding : false}
                    styles={
                        {
                            cancelButton: {
                                backgroundColor: 'red',

                            },
                            container: {
                            },
                            selectToggle: {
                                width: Dimensions.get('screen').width - 45,
                                borderBottomColor: Const.BLUE_COLOR,
                            },
                            button: {
                                backgroundColor: Const.BLUE_COLOR,
                            },
                            item: {
                                color: Const.BLUE_COLOR,
                            },
                            itemText:
                            {
                                color: Const.BLUE_COLOR,
                            },

                        }
                    }
                    colors={{ subText: Const.BLUE_COLOR, chipColor: Const.BLUE_COLOR, selectToggleTextColor: Const.BLUE_COLOR, searchSelectionColor: Const.BLUE_COLOR }}
                    modalWithTouchable={true}
                />
            </View>
            <Text style={{ color: "red", marginHorizontal: 10 }}>{(typeof checkrequire != "undefined" && checkrequire != "") ? checkrequire : ""}</Text>
        </View>
    );
}
export default SelectedComponent;


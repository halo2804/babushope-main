import axios from "axios";
import AsyncStorage from "@react-native-community/async-storage";
import Signature from "../uilts/Signature";
function GetDataParam(method, params, linkapi, nav, timeout) {
    return axios(
        {
            url: linkapi,
            method: method,
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'Authorization': Signature.makeSign(linkapi,params)
            },
            data: params,
            timeout: (typeof timeout != "undefined" && timeout != "") ? timeout : 30000,
        }
    ).then((rp) => {
        if (rp.status == 200) {
            return rp.data;
        }
        else {
            return { status: 0, mess: "Lỗi kết nối đến hệ thống \n Vui lòng thử lại" }
        }

    }).then((data) => {
        return data;
    }).catch(function (error) {
        console.log("=======>", error);
        if (error.response) {
            return { status: "0", mess: "Có lỗi xảy ra khi kết nối" }
        } else if (error.request) {
            if (error.request.timeout) {
                return { status: "0", mess: "Kết nối đến hệ thống thất bại vui lòng thử lại sau" }
            }
            else {
                return { status: "0", mess: "Kết nối wifi/4G/3G/GPRS bị gián đoạn. Quý khách vui lòng kiểm tra lại" }
            }

        } else {
            return { status: 0, mess: error.message }
        }
    })
};
export default GetDataParam;
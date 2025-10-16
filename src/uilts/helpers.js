import React, { Component } from 'react';
// import moment from 'moment';

export class helpers extends Component {
    static khongDau = function (str) {
        str = str.toLowerCase();
        str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
        str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
        str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
        str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
        str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
        str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
        str = str.replace(/đ/g, "d");
        str = str.replace(/!|@|\$|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\'| |\"|\&|\#|\[|\]|~/g, " ");
        str = str.replace(/ + /g, " "); //thay thế 2- thành 1-
        str = str.replace(/^\-+|\-+$/g, "");//cắt bỏ ký tự - ở đầu và cuối chuỗi
        return str
    };
    static phonenumber = (p) => {
        var phoneRe = /^[(]{0,1}[0-9]{3}[)]{0,1}[-\s\.]{0,1}[0-9]{3}[-\s\.]{0,1}[0-9]{4}$/;
        var digits = p.replace(/\D/g, "");
        return phoneRe.test(digits);

    }

    static formatMaSoBH = function (maBH) {
        return maBH.substring(0, 3) + " " + maBH.substring(3, 6) + " " + maBH.substring(6);
    }

    static formatMonth = function (month) {
        if (month < 10) {
            return "0" + month;
        }
        return month;
    }

    static formatNumber(sdt) {
        nb = "";
        for (i = 0; i < sdt.length - 5; i++) {
            nb += "* ";
        }
        nb = nb + sdt.substring(sdt.length, sdt.length - 4);
        return nb;
    }

    static transitionSlide = () => ({
        screenInterpolator: sceneProps => {
            const { layout, position, scene } = sceneProps;
            const { index } = scene;

            const translateX = position.interpolate({
                inputRange: [index - 1, index, index + 1],
                outputRange: [layout.initWidth, 0, 0]
            });

            const opacity = position.interpolate({
                inputRange: [index - 1, index - 0.99, index, index + 0.99, index + 1],
                outputRange: [0, 1, 1, 0.3, 0]
            });

            return { opacity, transform: [{ translateX }] }
        }
    })

    static _subStr_text(text, length) {
        return text.length > length ?
            text.substring(0, length - 3) + "..." :
            text
    }

    static getDateformat = (date) => {
        var d = new Date(date);
        var day = (d.getDate() < 10 && d.getDate() > 0) ? "0" + d.getDate() : d.getDate();
        var month = ((d.getMonth() + 1) < 10 && (d.getMonth() + 1) > 0) ? "0" + (d.getMonth() + 1) : d.getMonth() + 1;
        var year = d.getFullYear();
        return day + '-' + month + '-' + year;
    }
    static getDateTimeformat = (date) => {
        var d = new Date(date);
        var hh = (d.getHours() < 10 && d.getHours() > 0) ? "0" + d.getHours() : d.getHours();
        var mm = (d.getMinutes() < 10 && d.getMinutes() > 0) ? "0" + d.getMinutes() : d.getMinutes();
        var ms = (d.getSeconds() < 10 && d.getSeconds() > 0) ? "0" + d.getSeconds() : d.getSeconds();
        var day = (d.getDate() < 10 && d.getDate() > 0) ? "0" + d.getDate() : d.getDate();
        var month = ((d.getMonth() + 1) < 10 && (d.getMonth() + 1) > 0) ? "0" + (d.getMonth() + 1) : d.getMonth() + 1;
        var year = d.getFullYear();
        return day + '-' + month + '-' + year + " " + hh + ":" + mm + ":" + ms;
    }

    static msToTime(timestamp) {
        var duration = (new Date().getTime()) - timestamp;
        var seconds = parseInt((duration / 1000) % 60), minutes = parseInt((duration / (1000 * 60)) % 60),
            hours = parseInt((duration / (1000 * 60 * 60)) % 24);
        // hours = (hours < 10) ? "0" + hours : hours;
        minutes = (minutes < 10) ? "0" + minutes : minutes;
        seconds = (seconds < 10) ? "0" + seconds : seconds;
        return hours + "Giờ:" + minutes + "Phút:" + seconds + "Giây"
    }



    static formatCurrency(number) {
        if (number == "undefined") return "";
        if (number == null) return "";
        else if (number == "") return 0;
        else if (number > 999) {
            number = number + "";
            // number = number.replace(/[^0-9]/g, '');
            if (isNaN(parseFloat(number))) return number;
            var start = "";
            if (number.startsWith('-')) start = "-";
            number = number.replace("-", "");
            var split = number.split('.');
            if (split.length > 1) {
                return start + split[0].replace(/./g, function (c, i, a) {
                    return i && c !== "." && ((a.length - i) % 3 === 0) ? '.' + c : c;
                }) + "," + split[1];
            } else {
                return start + number.replace(/./g, function (c, i, a) {
                    return i && c !== "," && ((a.length - i) % 3 === 0) ? '.' + c : c;
                });
            }
        }
        else {
            var splitnumber = number.split('.');
            if (splitnumber.length > 1) {
                number = number.replace(".", ",");
            }
            return number;
        }
    }

    static formatDateFromWS(strDate) {
        if (strDate != undefined && strDate.length == 8) {
            return strDate.substring(6, 8) + "/" + strDate.substring(4, 6) + "/" + strDate.substring(0, 4)
        } else {
            return strDate
        }
    }

    static formatMonthFromWS(strDate) {
        if (strDate != undefined && strDate.length == 8) {
            return strDate.substring(4, 6) + "/" + strDate.substring(0, 4)
        } else {
            return strDate
        }
    }

    static formatNgaySinh = (times) => {
        return times.toString().substring(6, 8) + "/" + times.toString().substring(4, 6) + "/" + times.toString().substring(0, 4);
    }
    static formatThang = (times) => {
        return times.toString().substring(4, 6) + "/" + times.toString().substring(0, 4);
    }
    static removeElement(array, elem) {
        var index = array.indexOf(elem);
        if (index > -1) {
            array.splice(index, 1);
        }
    }
    static listYear = (startYear) => {
        var currentYear = new Date().getFullYear(), years = [];
        startYear = startYear || 1980;
        i = currentYear;
        while (startYear <= currentYear) {
            years.push({ label: currentYear.toString(), value: currentYear.toString() })
            currentYear = currentYear - 1;
            i = i--;

            // years.push(startYear++);
        }
        return years;
    }
    static validateEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
    static validateNumberThangNam = (num) => {
        const re = /^\d+$/;
        return num.length != 2 ? false : re.test(String(num).toLowerCase());
    }

    static VietHoaChuCaiDau = (fullname) => {
        let arrfullname = fullname.split(" ");
        for (let i = 0; i < arrfullname.length; i++) {
            if (arrfullname[i] !== "")
                arrfullname[i] = arrfullname[i][0].toUpperCase() + arrfullname[i].substr(1).toLowerCase();
        }
        return arrfullname.join(" ");
    }
    static getParameterByName = (name, url) => {
        name = name.replace(/[\[\]]/g, '\\$&');
        var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
            results = regex.exec(url);
        if (!results) return null;
        if (!results[2]) return '';
        return decodeURIComponent(results[2].replace(/\+/g, ' '));
    }
    static getAge=(dateString)=> {
        var today = new Date();
        var birthDate = new Date(dateString);
        var age = today.getFullYear() - birthDate.getFullYear();
        var m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }
    static getDay = (index) => {
        console.log(index)
        switch (index) {
            case 1:
                return "Thứ 2"
                break;
            case 2:
                return "Thứ 3"
                break;
            case 3:
                return "Thứ 4"
                break;
            case 4:
                return "Thứ 5"
                break;
            case 5:
                return "Thứ 6"
                break;
            case 6:
                return "Thứ 7"
                break;
            case 7:
                return "CN"
                break;
            default:
                ""
        }
    }
}

export default helpers;
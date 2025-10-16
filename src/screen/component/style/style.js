import { StyleSheet, Dimensions, Platform } from 'react-native';
import Const from "../../../uilts/const";
var { height, width } = Dimensions.get('window');
const hthe = ((width - 30) * 179) / 284;
const hslider = ((width - 0) * 177) / 295;
const marTop = hslider - 20;
const hsliderHome = (width * 185) / 350;
const WTC = width / 3;
const WTC1 = width / 2;
export default StyleSheet.create({
    platfom: {
        marginTop: (Platform.OS == "ios") ? 30 : 0
    },
    img: {
        flex: 1,
        width: null,
        height: null,
    },
    imgtab: {
        width: 25,
        height: 25
    },
    flexinfo: {
        height: 42,

    },
    imgback: {
        width: 18,
        height: 23,
    },
    head: {
        height: 42,
        width: '100%',
        flexDirection: 'row',
    },
    pos: {
        position: 'absolute',
        top: 0,

    },
    btnmenu: {
        padding: 10,
        flex: 1,
        height: 42,

        justifyContent: 'center'
    },
    imgmenu: {
        width: 24,
        height: 24,
    },
    btnNext: {
        padding: 10,
        flex: 1,
        alignItems: 'flex-end',
        justifyContent: 'center'
    },
    btnBack: {
        padding: 10,
        width: 45,
        alignItems: 'flex-end',
        justifyContent: 'center'

    },
    imgNext: {
        width: 18,
        height: 18,
    },
    headmenu: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    posHead: {
        position: 'absolute',
        right: 0,
        top: 0,
        width: '100%',
        flex: 1,
        alignItems: 'flex-end',
        justifyContent: 'center',
        height: 42,
    },
    paddLeft: {
        paddingLeft: 10
    },
    texthead: {
        height: 40,
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    imgText: {
        width: 230,
        height: 53
    },
    imgTextbg: {
        width: '100%',
        height: 185
    },
    posImg: {
        position: 'absolute',
        right: 0,
        top: 0,
        width: '100%',
        alignItems: 'flex-end',
        height: 235
    },
    sliderImg: {
        flex: 3 / 8,
        width: '100%',
        height: 178,
    },
    imgSlider: {
        // padding: 10,
        width: width,
        height: hsliderHome,
    },
    contentMenu: {
        flex: 2 / 3,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 20,
        paddingLeft: 30,
        paddingRight: 30,

    },
    widthmenu: {
        width: 300,
        flex: 1
    },
    contentMenuTop: {
        flex: 2,
        width: '100%',
        flexDirection: 'row',
    },
    contentMenuBottom: {
        flex: 1,
        width: '100%'
    },
    viewMenu: {

        justifyContent: 'center',
        flex: 1,
        width: '100%',
    },
    viewCenter: {
        alignItems: 'center',
    },
    viewPadd: {
        paddingLeft: 8
    },
    paddmenu: {

        paddingLeft: 5,

    },
    paddmenu1: {
        paddingBottom: 1
    },
    paddmenu2: {
        paddingTop: 1,
    },
    imgIcon: {
        width: 105,
        height: 35
    },
    imgIcon1: {
        width: 50,
        height: 61
    },
    imgIcon2: {
        width: 103,
        height: 34
    },
    imgIcon3: {
        width: 120,
        height: 32
    },
    BottomCenter: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
    },
    bottomIcon: {

        width: 250,
        justifyContent: 'center',
        flexDirection: 'row',
        paddingLeft: 20,
        paddingRight: 20
    },
    Iconbt: {
        width: 30,
        height: 30
    },
    footer: {
        flex: 2 / 8,
        width: '100%',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 20,
    },
    textW: {
        color: '#ffffff'
    },
    textBanquyen: {
        color: '#113160',
        // fontFamily:'MyriadPro',
    },
    flexEnd: {
        justifyContent: 'flex-end',
        paddingRight: 10,
        alignItems: 'center',
    },
    menuHead: {
        // height: 107,
        padding: 5,
        paddingLeft: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderColor: '#5CC5FF'
    },
    textBoldMenu: {
        // fontFamily:'MyriadProBold',
        fontWeight: '600',
        color: '#fff',
    },
    bgTitleMenu: {
        paddingLeft: 10,
        paddingRight: 10,
        paddingTop: 15,
        paddingBottom: 15,
        alignItems: 'center',
        // backgroundColor: '#CBE8F7',
    },
    paddTitleMenu: {
        // paddingLeft:10,
        // paddingRight:10,
        // paddingTop:8,
        // paddingBottom:8,
        paddingLeft: 10,
        paddingRight: 10, minHeight: 50,
        alignItems: 'center', justifyContent: 'flex-start',
        // borderWidth:1
    },
    centerHead: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    imgHead: {
        width: 39,
        height: 39,
        marginBottom: 10
    },
    list: {
        flexDirection: 'row',
        paddingBottom: 15,
        paddingLeft: 20,
        alignItems: 'center',
    },
    listimg: {
        height: 20,
        width: 20,
        // marginBottom:10


    },
    listText: {
        color: '#000000',
        fontSize: 14,
        // fontFamily:'MyriadPro',
        // marginBottom:10

    },
    widthLeft: {
        width: 17,
    },
    wiadthRight: {
        flex: 1, paddingRight: 15
    },
    imglogo: {
        width: 108,
        height: 108
    },
    bgRow: {
        // backgroundColor: '#E8F4FC',
        flex: 1,
        // borderBottomWidth:1,borderBottomColor:"#13b6e7"
    },
    bgRowW: {
        // backgroundColor: '#ffffff',
        // flex: 1,borderBottomWidth:1,borderBottomColor:"#13b6e7"
        flex: 1,
    },
    borderLine: {
        // // backgroundColor: '#ffffff',
        // flex: 1,
        borderBottomWidth: 1, borderBottomColor: "#13b6e7",
        minHeight: 30,
        marginLeft: 10,
        justifyContent: 'flex-start',
        width: "100%", flexDirection: 'row',
        alignItems: 'center',
        height: "100%"
    },
    headImg: {
        flex: 0.33,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginInput: {
        flex: 0.27,
        alignItems: 'center',
        justifyContent: 'center',
    },
    widthInput: {
        width: '90%',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,

    },
    BgInput: {
        width: 300,
        justifyContent: 'center',
        padding: 5,
        height: 168,
        borderRadius: 10,
        flexDirection: 'row',
    },
    footerLogin: {
        flex: 3 / 10,
        alignItems: 'center',
        justifyContent: 'center',

    },
    footerCenter: {
        width: 320,
        flexDirection: 'row',
    },
    viewFooter: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: 10,
        // height: 100,
        width: '100%',

    },
    WidthTC: {
        height: WTC - 12,
        width: WTC - 6,
    },
    WidthTC1: {
        // height: WTC1 - 12,
        paddingVertical: 10,
        width: WTC1 - 6,
    }
    ,
    imgfooter: {
        width: 20,
        height: 20,
        marginBottom: 10
    },
    textFooter: {
        color: "#3B82C1",
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center'
    },
    col1: {
        flex: 2 / 3,
    },
    frameImg: {
        flex: 3 / 10,
        alignItems: 'center',
        justifyContent: 'center',
        height: 40,
    },
    imgInput: {
        width: 19,
        height: 21,

    },
    input: {
        marginBottom: 10,
        height: 35,
        borderColor: '#999999',
        borderBottomWidth: 1,
        backgroundColor: '#fff',
        width: 265,
        flex: 7 / 10,
        paddingLeft: 0
    },
    row: {
        flexDirection: 'row',
    },
    btn: {
        flex: 7 / 10,
        marginTop: 10
    },
    btnLogin: {
        backgroundColor: '#3B82C1',
        justifyContent: 'center',
        borderRadius: 20,
        height: 35
    },
    col2: {
        flex: 1 / 3,
        padding: 10
    },
    ImgRight: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: 35,
        marginBottom: 10,
    },
    imgInput1: {
        width: 18,
        height: 17,
    },
    vantay: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
    },
    paddvantay: {
        alignItems: 'center',
    },
    imgvantay: {
        width: 34,
        height: 40,
    },
    paddContent: {
        padding: 10,
        backgroundColor: '#ffffff'
    },

    Tieude: {
        color: '#ffffff',
        marginBottom: 10,
        //  fontFamily:'Roboto',

    },
    fontTin: {
        color: '#000000',
        fontSize: 13,
        //  fontFamily:'Roboto'
    },
    Tieudechitiet: {
        //  fontFamily:'MyriadProBold',
        color: '#000000',
        fontSize: 17,
        marginBottom: 15,
    },
    time: {
        fontSize: 11,
        marginBottom: 15,
    },
    titleTomTat: {
        marginTop: 5,
        paddingBottom: 5,

    },
    colorBlack: {
        color: '#000000',
        // fontFamily:'Roboto',
    },
    imgfull: {
        width: '100%',
        height: 200,
        marginTop: 10
    },
    note: {
        fontStyle: 'italic',
        fontSize: 10,
        color: '#000000',
        padding: 10,
        backgroundColor: '#F3FBFF',

    },
    titleHead: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        flex: 7,
        paddingRight: 45
    },
    flex2: {
        flex: 2,
    },
    textCenter: {
        color: '#fff',
        // fontFamily: 'UTMAvo',
        fontSize: 15
    },
    imgfullSlider: {
        width: '100%',
        height: hslider,
        borderRadius: 6
    },
    textThugon: {
        color: '#3B82C1',
        borderRadius: 4,
        padding: 3,
        // borderColor: '#113160',
        // borderWidth: 1,
        fontSize: 13,
        paddingLeft: 8,
        paddingRight: 8
    },
    bgText: {
        position: 'absolute',
        alignSelf: 'center',
        bottom: 0,
        width: '100%'
    },
    TittleUnderline: {
        // fontFamily:'MyriadProBold',
        color: Const.BLUE_COLOR,
        borderColor: '#000000',
        borderBottomWidth: 1,
        fontWeight: 'bold'
    },
    textNormal: {
        // fontFamily:'MyriadPro',
        paddingTop: 10
    },
    paddTitle: {
        padding: 5,

    },
    itemNew: {
        paddingBottom: 15,
        // borderColor: '#B1B1B1',
        // borderBottomWidth: 1,
        paddingTop: 15,
    },
    itemNew1: {
        paddingBottom:10,
        borderColor: '#B1B1B1',
        // borderBottomWidth: 1,
        // paddingTop: 10,
    },
    paddItem: {
        paddingBottom: 15,
        paddingTop: 15,
    },
    clearBorTop: {
        borderTopWidth: 0,
        marginTop: 5
    },
    clearBor: {
        borderBottomWidth: 0
    },
    frameNewImg: {
        flex: 1.5,
    },
    FlexRight: {
        flex: 1,
        alignItems: 'flex-end',
        position: 'absolute',
        bottom: 7,
        right: 0
    },
    flexCenter: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    imgmes: {
        width: 15,
        height: 15
    },
    textTime: {
        fontSize: 11,
        paddingLeft: 5,
        //  fontFamily:'MyriadPro'
    },
    colorBlue: {
        color: '#113160'
    },
    textLine: {
        paddingLeft: 10,
        paddingRight: 10,
        fontSize: 11,
    },
    bgCollapW: {
        backgroundColor: '#ffffff',
    },
    borderCollap: {
        // borderBottomWidth: 2,
        borderColor: '#C1C1C1',
        padding: 10,
        paddingBottom: 0
    },
    nonePaddT: {
        paddingTop: 0
    },
    frameText: {
        flex: 3.5,
        paddingLeft: 10,
        paddingRight: 10
    },
    imgleft: {
        width: '100%',
        height: 60,
        borderRadius: 5
    },

    frameTitle: {
        fontSize: 13,
    },

    bgLinhvuc: {
        backgroundColor: '#ffffff',
        borderBottomWidth: 2,
        borderColor: '#1052B2',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        height: 55,

    },
    TextLV: {
        color: '#1052B2',
        textAlign: 'center'
    },
    flexLV1: {
        flex: 3
    },
    flexLV2: {
        flex: 2
    },
    marTop: {
        marginTop: 10
    },
    marBot: {
        marginBottom: 15
    },
    ImgPos: {
        position: 'absolute',
        bottom: 0,
        height: 180,
        width: '100%',
    },
    imgfooterTT: {
        width: '100%',
        height: '100%'
    },
    frameThongtin: {
    },
    flexRow: {
        flexDirection: 'row',
        marginBottom: 0
    },
    imgInput2: {
        width: 22,
        height: 21
    },
    footerhead: {
        alignItems: 'flex-start',
    },

    textTT: {
        color: "#131F68",
        paddingLeft: 10,
        marginTop: 10
        // fontFamily: 'UTMAvo',
    },
    fontBold: {
        fontWeight: 'bold'
        // fontFamily: 'UTMAvoBold',
    },
    imgavt: {
        width: 64,
        height: 64
    },
    frameAvt: {
        alignItems: 'flex-start',
        justifyContent: 'center',
        height: 104,
        padding: 20,
    },
    nonePadd: {
        padding: 0,
        width: '100%',

    },
    fontTC: {
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: Const.BLUE_COLOR,
        // fontSize: 13,
        paddingLeft: 10,
        paddingRight: 10
    },
    floatTop: {
        justifyContent: 'flex-start'
    },
    nonePadd1: {
        padding: 3,
        width: '100%',
        justifyContent: 'flex-start'
    },
    imgfooter1: {
        width: 50,
        height: 50,
        marginBottom: 10
    },
    imgTraCuu: {
        width: width / 6,
        height: width / 6,
        marginBottom: 10
    },
    info: {
        color: "#1052B2",
        fontSize: 11,
        // fontFamily: 'UTMAvo',
    },
    menuQLCN: {
        padding: 10,
        marginTop: 35
    },
    paddTTCN: {
        paddingTop: 5,
        paddingLeft: 10,
        paddingRight: 10,
        paddingBottom: 10
    },
    thongtinCN: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 8
    },
    HeighTTCN: {
        height: 90,
        justifyContent: 'center'
    },
    infoText: {
        flex: 1,
        alignItems: 'flex-start'
    },
    infoImg: {
        // width: 54,
    },
    imgavt1: {
        width: 74,
        height: 74
    },
    marLeft22: {
        marginLeft: 22
    },
    WidthTH: {
        width: 65,
        alignItems: 'flex-end',
        paddingRight: 10
    },
    fontTTBold: {
        fontWeight: 'bold'
    },
    thumbnailTT: {
        paddingTop: 5,
        paddingLeft: 5,
        paddingRight: 5,
        paddingBottom: 8,
        borderBottomWidth: 2,
        borderColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    the: {
        marginTop: 5,
        height: hthe,
    },

    infoThe: {
        marginTop: 100,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingRight: 20
    },
    TheLeft: {
        flex: 1
    },
    hoTen: {
        // fontFamily:'Ocraext',
        fontSize: 16,
        color: '#131F68',
        textAlign: 'right',
        marginBottom: 5,
        marginRight: -10
    },
    Sothe: {
        // fontFamily:'Ocraext',
        fontSize: 23,
        color: '#131F68',
        textAlign: 'right',
        marginBottom: 15
    },
    textRight: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    floatRight: {
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        flex: 1
    },
    ngaythang: {
        // fontFamily:'Ocraext',
        fontSize: 14,
        color: '#131F68',
        marginTop: 5,
        marginLeft: 5
    },
    ngaycap: {
        color: '#1D9CD7',
        // fontFamily: 'UTMAvoBold',
        fontSize: 13,
    },
    TTquyenloi: {
        paddingLeft: 5,
        paddingRight: 5,
        paddingTop: 10,
        paddingBottom: 10
    },
    menuCS: {
        width: 300,
        paddingTop: 30
    },
    HeightCS: {
        height: 110
    },
    centerAlign: {
        alignItems: 'center',
        flex: 1
    },
    text: { color: '#E0E0E0', textAlign: 'left' },
    gray: { color: 'gray' },
    green: { color: 'green' },
    red: { color: 'red' },
    menutext: { fontSize: 20, padding: 10 },
    container: { width: '100%', height: 500, flex: 1, justifyContent: 'center', alignItems: 'center' },
    menu: { width: 200, height: 500, flex: 1, position: 'absolute', left: 0, top: 0, backgroundColor: '#ff00ff' },
    menulist: { width: 200, position: 'absolute', right: 0, top: 100 },
    content: {
        position: 'absolute',
        left: width
    },
    frameNewImgCmt: {
        width: 50
    },
    frameTextCmt: {
        flex: 1,
        paddingLeft: 10,
        paddingRight: 10
    },
    imgleftCmt: {
        width: 50,
        height: 50
    },
    fontCmt: {
        fontSize: 11
    },
    cleaBot: {
        bottom: 0,
        position: 'relative',
        marginTop: 10,
    },
    paddLike: {
        paddingLeft: 10,
        paddingRight: 10
    },
    colorBrown: {
        color: '#515151',
        fontSize: 13
    },
    bgCMT: {
        backgroundColor: '#F3FBFF',
        padding: 10,
        paddingLeft: 15,
        paddingRight: 10
    },
    flexIcon: {
        flex: 1.5,
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingLeft: 20
    },
    flexText: {
        flex: 2
    },
    Widthbtn: {
        flex: 1,
        alignItems: 'center',
    },
    imgbotCmt: {
        width: 20,
        height: 20
    },

    posCmt: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 55
    },
    inputCmt: {
        borderColor: '#113160',
        borderWidth: 1,
        borderRadius: 17,
        paddingTop: 2,
        paddingBottom: 2,
        fontSize: 12,
        height: 35
    },
    tabBar: {
        position: 'absolute',
        top: marTop,
        width: '100%',
        alignItems: 'center',

    },
    timeSlide: {
        fontSize: 9,
        color: '#ffffff',
        paddingLeft: 5
    },
    paddSld: {
        padding: 10
    },
    image: {
        width: '100%',
        height: 75,
        borderRadius: 5
    },
    paddimg1: {
        paddingRight: 4
    },
    paddimg2: {
        paddingLeft: 2,
        paddingRight: 2
    },
    paddimg3: {
        paddingLeft: 4
    },
    textTimeR: {
        alignItems: 'flex-end'
    },
    marTop15: {
        marginTop: 15
    },
    modal: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 10,
        borderRadius: 15
    },
    modal4: {
        height: 450,

        backgroundColor: 'rgba(255,255,255,0)'
    },
    viewModal: {
        flex: 1,
        width: '100%',
    },
    imgModal: {
        width: 45,
        height: 45
    },
    textCauhoi: {
        color: '#000000',
        // fontFamily:'UTMAvo',
        fontSize: 15,
        marginTop: 15,
        marginBottom: 15
    },
    frameImgCauhoi: {
        flex: 1 / 6,
        height: 35
    },
    frameTextCauhoi: {
        flex: 5 / 6
    },
    imgCauhoi: {
        flex: 1,
        width: null,
        height: null,
        resizeMode: 'contain'
    },
    frameTitleCH: {
        color: Const.BLUE_COLOR,
        // fontFamily:'UTMAvo',
        fontSize: 14,
        marginBottom: 10
    },
    btnCauhoi: {
        height: 35,
        width: 35,
        marginLeft: 8
    },
    cauhoiR: {
        alignItems: 'flex-end',
        flex: 1
    },
    popupModal: {
        paddingBottom: 60,
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15
    },
    headerBackgroundImage: {
        width: '100%', height: '100%'
    },
    headerTitle: {
        color: '#ffffff',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'normal',
        textTransform:'uppercase',
        alignSelf: 'center',
         flex:1
    },
    // style thông báo
    alertContainerStyle:
    {

    },
    alertcontentContainerStyle:
    {
        backgroundColor: 'rgba(255, 255, 255,1)',
        width: Dimensions.get('screen').width * 3 / 4,
        borderRadius: 10
    },
    alerttitleStyle: {
        color: "#6a6a6a",
        fontWeight: 'bold',
        fontSize: 18,
    },
    alertcancelButtonTextStyle: {
        color: '#1477bd',  
        fontSize: 18,
        fontWeight: '500',
        textAlign: 'center'
    },
    alertcancelButtonTextStyleRestMK: {
        color: '#1477bd',  
        fontSize: 14,
        fontWeight: '500',
        textAlign: 'center'
    },
    alertcancelButtonTextStyle1: {
        // color: 'w',  
        fontSize: 18,
        fontWeight: '500',
        textAlign: 'center'
    },
    alertcancelButtonStyle: {
        width: Dimensions.get('screen').width * 5 / 16,
        height: 40,
        borderColor: "blue",
        justifyContent: 'flex-end',
        alignItems: 'center',
        // marginLeft: Dimensions.get('screen').width * 9 / 16,
        borderColor: "#1477bd",
        borderWidth:1
    },
    alertcancelButtonStyleLogin: {
        width: Dimensions.get('screen').width * 5 / 16,
        height: 40,
        borderColor: "#1477bd",
        justifyContent: 'flex-end',
        alignItems: 'center',
        borderWidth:1
        // marginLeft: Dimensions.get('screen').width * 9 / 16,
    },
    alertcancelButtonStyleLogin2: {
        width: Dimensions.get('screen').width * 5 / 16,
        height: 40,
        borderColor: "#1477bd",
        // justifyContent: 'flex-end',
        alignItems: 'center',
        borderWidth:1,
        // marginLeft: Dimensions.get('screen').width * 5/ 16,
    },
    
    alertcancelButtonStyleLogin1: {
        width: Dimensions.get('screen').width * 5 / 16,
        height: 40,
        borderColor: "#1477bd",
        justifyContent: 'flex-end',
        alignItems: 'center',
        // borderWidth:1,
        backgroundColor:"#1477bd",
        // marginLeft: Dimensions.get('screen').width * 9 / 16,
    },
    alertcancelButtonStyle1: {
        width: Dimensions.get('screen').width * 5 / 16,
        height: 40,
        // borderColor: "blue",
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginLeft: Dimensions.get('screen').width * 7/ 16,
        backgroundColor:"#1477bd",
    },
});

import { Dimensions, StyleSheet } from 'react-native';
const win = Dimensions.get('window');
const textColor = '#444';
const textSize = 14;
const menuStyles = StyleSheet.create({
    boxContainer: {
        backgroundColor: '#fafafa',
        borderRadius: 10,
        padding: 10
    },
    rowInfoNoBorder: {
        paddingTop: 10,
        paddingBottom: 10,
        flexDirection: 'row'
    },
    rowInfo: {
        paddingTop: 10,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#999',
        flexDirection: 'row'
    },
    rowLabel: {
        flex: 1,
        alignItems: 'flex-start'
    },
    rowValue: {
        flex: 1,
        alignItems: 'flex-end'
    },
    labelInfo: {
        fontSize: textSize,
        color: textColor,
        textAlign: 'left'
    },
    valueInfo: {
        fontSize: textSize,
        color: textColor,
        fontWeight: 'bold',
        textAlign: 'right'
    },
    messError: {
        textAlign: 'center',
        color: 'red'
    },
    textNote: {
        color: 'red',
        textAlign: 'center',
        fontSize: 11
    },
    boxShadow: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },
    contentContainer: {
        flexDirection: 'column'
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#ffffff"
    },
    container: {
        // flex: 1,
        alignItems: 'stretch',
    },
    background_img: {
        flex: 1,
    },
    logo: {
        width: win.height / 6,
        height: win.height / 6
    },
    footerText: {
        position: 'absolute',
        bottom: 20,
        color: "#676868"
    },
    containerCenter: {
        justifyContent: 'center', alignItems: 'center'
    },
    headerBar: {
        backgroundColor: Const.MAIN_COLOR,
        height: Const.HEADER_HEIGHT,
        justifyContent: 'center',
        alignItems: 'center'
    },
    headerTitle: {
        color: Const.LIGHT_COLOR,
        fontSize: 16
    },
    taiTho: {
        height: Const.TAI_THO,
        // backgroundColor: Const.MAIN_COLOR
    },

    //Row navigate
    navRow: {
        flexDirection: 'row',
    },
    navIconLeft: {
        width: 40,
        height: 40,
        marginTop: 10,
        marginRight: 20
    },
    navContainer: {
        paddingHorizontal: 20
    },
    navText: {
        fontSize: 18,
        color: 'rgb(81, 82, 81)',
        textTransform: 'uppercase'
    },
    navTextContainer: {
        flex: 1,
        paddingVertical: 20
    },
    navRight: {
        color: 'rgb(81, 82, 81)',
        fontSize: 20,
        marginTop: 20
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: 'rgb(136, 137, 137)'
    },

});

export default menuStyles
import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    content: {
        flex: 1,
        backgroundColor: colors.white,
        borderRadius: setWidth(4)
        // alignItems:'center'
    },
    heading: {
        color: colors.white,
        textAlign: 'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(7),
        marginTop: setHeight(5)
    },
    row: {
        flexDirection: 'row'
    },
    circle1: {
        width: setWidth(40),
        height: setWidth(40),
        backgroundColor: "#FF2965",
        borderRadius: setWidth(50),
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 10,
        elevation: 5
    },
    circle2: {
        width: setWidth(30),
        height: setWidth(30),
        backgroundColor: "#FF3277",
        borderRadius: setWidth(50),
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4
    },
    circle3: {
        width: setWidth(20),
        height: setWidth(20),
        backgroundColor: "#FF4881",
        borderRadius: setWidth(50),
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        elevation: 3
    },
    iconBtn: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
    },
    timerText: {
        color: colors.white,
        textAlign: 'center',
        fontFamily: fonts.light,
        fontSize: setWidth(8),
        marginTop: setHeight(3)
    },
    equlizer: {
        height: setHeight(4),
        // backgroundColor:'red',
        marginTop: setHeight(4)
    },
    lottiView: {
        flex: 1
    },
    text: {
        color: colors.white,
        textAlign: 'center',
        fontFamily: fonts.light,
        fontSize: setWidth(4),
        marginTop: setHeight(2)
    },
    playBtn: {
        flexDirection: 'row',
        backgroundColor: colors.yellow,
        marginHorizontal: setWidth(30),
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: setHeight(1.3),
        borderRadius: setWidth(20),
        marginTop: setHeight(2),
        ...shadow_css
    },
    playBtnText: {
        color: colors.white,
        textAlign: 'center',
        fontFamily: fonts.light,
        fontSize: setWidth(4),
        marginTop: 5,
        marginLeft: 10
    },

    successBtn: {
        flexDirection: 'row',
        backgroundColor: colors.yellow,
        marginHorizontal: setWidth(10),
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: setHeight(1.3),
        borderRadius: setWidth(20),
        marginTop: setHeight(2),
        ...shadow_css
    },
})
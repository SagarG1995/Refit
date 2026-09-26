import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        // alignItems:'center'
    },
    cameraBtn: {
        backgroundColor: colors.primary_blue,
        height: setHeight(7),
        justifyContent: 'center',
        borderRadius: setWidth(10)
    },
    btnText: {
        color: colors.white,
        fontSize: setWidth(4),
        fontFamily: fonts.regular,
        textAlign: 'center'
    },
    modalContentContainer: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.8)",
        // justifyContent: 'center'
    },
    modalContent: {
        flex:1,
        backgroundColor: colors.white,
        paddingHorizontal: setWidth(6),
        paddingVertical: setHeight(3),
    },
    collapsBtn:{
        paddingVertical: setHeight(1),
        flexDirection:'row',
        borderTopColor: colors.grey1,
        borderBottomColor: colors.grey1,
        borderTopWidth: setWidth(0.2),
        borderBottomWidth: setWidth(0.2),
        justifyContent:'center',
        alignItems:'center'
        // borderRadius: setWidth(20),
    },
    collapsBtnTxt:{
        fontFamily: fonts.bold,
        fontSize: setWidth(3),
        color: colors.black,
    },
    imageView:{
        flex:1,
    },
    image:{
        width: '100%',
        height: '100%'
    },
    options: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: setHeight(1),
        alignItems: 'center',
        borderColor: colors.grey1,
        borderWidth: setWidth(0.5),
        marginTop: setHeight(1),
        borderRadius: setWidth(20),
        paddingHorizontal: setWidth(2)
    },
    optionText: {
        fontFamily: fonts.bold,
        fontSize: setWidth(3.5),
        color: colors.black,
        marginTop: 4
    },
    submitBtn:{
        backgroundColor: colors.primary_blue,
        height: setHeight(7),
        justifyContent:'center',
        marginTop: setHeight(2),
        borderRadius: setWidth(20),
    },
    submitText:{
        fontFamily: fonts.medium,
        fontSize: setWidth(4),
        color: colors.white,
        textAlign:'center',
        marginTop: 4
    }
    // cameraContainer:{
    //     width: setWidth(40),
    //     height: setWidth(40),
    //     borderRadius: setWidth(4),
    //     backgroundColor: colors.white,
    //     ...shadow_css,
    //     overflow:'hidden'
    // },
    // image:{
    //     flex:1,
    //     // aspectRatio: 1,
    // },
    // timerView:{
    //     position: 'absolute',
    //     right: 10,
    //     top: 10
    // },
    // timerText:{
    //     fontFamily: fonts.bold,
    //     fontSize: setWidth(3),
    //     color: colors.black
    // },
    // modal:{       
    //     backgroundColor:'red'
    // },

    // checkboxView: {
    //     flexDirection: 'row',
    //     // backgroundColor: colors.primary_blue,
    //     borderColor: colors.red,
    //     borderWidth: setWidth(0.3),        
    //     paddingVertical: setHeight(1),
    //     alignItems: 'center',
    //     justifyContent: 'space-between',
    //     paddingHorizontal: setWidth(5),
    //     borderRadius: setWidth(2),
    //     marginTop: setHeight(2)
    // },
    // btnText: {
    //     color: colors.black,
    //     textAlign: 'center',
    //     fontFamily: fonts.medium,
    //     fontSize: setWidth(4),
    // },
    // startBtn:{
    //     paddingVertical: setHeight(2),
    //     backgroundColor: colors.primary_blue,
    //     marginHorizontal: setWidth(20),
    //     marginTop: setHeight(2)
    // },
})
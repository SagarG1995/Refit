import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";


export const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent:'center'
    },
    row:{
        flexDirection:'row'
    },
    heading:{
        fontFamily: fonts.bold,
        fontSize: setWidth(4),
        color: colors.black,
        textAlign:'center'
    },
    text:{
        fontFamily: fonts.medium,
        fontSize: setWidth(4),
        color: colors.black,
        textAlign:'center'
    },
    btnText:{
        color: colors.black,
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4),
        marginTop: 5
    },
    button:{
        backgroundColor: colors.white,
        width: setWidth(15),
        height: setWidth(15),
        borderRadius: setWidth(20),
        justifyContent:'center',
        alignItems:'center',
        ...shadow_css
    },
    button2:{
        backgroundColor: colors.red,
        height: setHeight(8),
        borderRadius: setWidth(20),
        justifyContent:'center',
        alignItems:'center',
        marginTop: 20
    }
})
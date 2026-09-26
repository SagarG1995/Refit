import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container:{
        flex:1,
        // backgroundColor:'red'
    },
    content:{
        height: setHeight(60),
    },
    footerBtnContainer:{
        flex: 1,
        justifyContent:'center',
    },
    headingView:{
        marginTop: setHeight(2)
    }, 
    heading:{
        fontFamily: fonts.bold,
        fontSize: setWidth(5),
        color: colors.black,
        textAlign: 'center'
    },
    card:{
        backgroundColor: colors.primary_blue,
        width: setWidth(45),
        height: setWidth(30),
        justifyContent:'center',
        alignItems:'center',
        borderRadius: setWidth(2),
        ...shadow_css
    },
    cardLabel:{
        color: colors.white,
        fontFamily: fonts.regular,
        fontSize: setWidth(4),
        marginTop: 2
    },
    danger:{
        backgroundColor: colors.red
    },
    success:{
        backgroundColor: colors.yellow
    },
    statusIcon:{
        position: 'absolute',
        top: 5,
        right: 5
    }
})
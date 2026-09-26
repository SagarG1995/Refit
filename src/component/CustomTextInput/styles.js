import { StyleSheet } from "react-native";
import colors from "../../utils/colors";
import { fonts, setHeight, setWidth } from "../../utils/variables";

export const styles = StyleSheet.create({
    inputContainer:{
        height: setHeight(8),
        backgroundColor: colors.white,
        borderRadius: setWidth(40),
        flexDirection:'row',
        alignItems:'center',
        overflow:'hidden',
        paddingLeft: setWidth(2),
        borderColor: colors.grey1,
        borderWidth: setWidth(0.3)
    },
    input:{
        flex:1, 
        paddingHorizontal: setWidth(3),
        fontSize: setWidth(3.5),
        fontFamily: fonts.regular,
        paddingTop: setHeight(2.2),
        color: colors.black,
        letterSpacing: 0.5
    },

})
import { StyleSheet } from "react-native";
import colors from "../../utils/colors";
import { fonts, setHeight, setWidth } from "../../utils/variables";

export const styles = StyleSheet.create({
    btnContainer:{
        
    },
    button:{
        backgroundColor: colors.green1,
        height: setHeight(8),
        justifyContent: 'center',
        alignItems:'center',
        borderRadius: setWidth(40)
    },
    buttonLabel:{
        textAlign:'center',
        fontFamily: fonts.regular,
        fontSize: setWidth(4),
        color: colors.white,        
    }
})
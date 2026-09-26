import { Dimensions, StyleSheet } from "react-native";
import colors from "../../utils/colors";
import { fonts, setHeight, setWidth } from "../../utils/variables";
const {width} = Dimensions.get('screen')

export const styles = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        height: setHeight(8),
        borderTopLeftRadius: setWidth(6),
        borderTopRightRadius: setWidth(6),
        borderColor: colors.primary_blue,
        borderTopWidth: setWidth(0.4),
        borderRightWidth: setWidth(0.4),
        borderLeftWidth: setWidth(0.4),
        overflow:'hidden',       
    },
    btn:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',        
    },
    activeBtnColor:{
        backgroundColor:  colors.primary_blue
    },
    btnText:{
        fontFamily: fonts.regular,
        fontSize: setWidth(3.5),
        color: colors.primary_blue
    },
    activeBtnText:{
        color: colors.white
    }
})
import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal: setWidth(3),
        backgroundColor: colors.white,
        paddingBottom: setHeight(2),
        borderRadius: setWidth(4),
        ...shadow_css
    },
    headingView:{
        paddingVertical: setHeight(2),
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        borderBottomColor: colors.grey2,
        borderBottomWidth: setWidth(0.2)
    },
    heading:{
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4.5),
        color: colors.black,
        paddingTop: 5
    },
    content:{
        marginTop: setHeight(2)
    },
    row:{
        flexDirection:'row',
        alignItems:'center'
    },
    label:{
        fontFamily: fonts.bold,
        fontSize: setWidth(4),
        color: colors.grey3,
    },
    value:{
        fontFamily: fonts.bold,
        fontSize: setWidth(4),
        color: colors.black,
        flexShrink: 1,
        marginLeft: setWidth(2),
        textTransform: 'capitalize'
    }
})
import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent:'center',
        alignItems:'center'
    },
    heading: {
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: setWidth(4),
        marginTop: 5
    },
    timeView:{
        // backgroundColor:'red',
        width: 90,
        height: 40,
        borderRadius: setWidth(10),
        justifyContent:'center',
        alignItems:'center',
        borderColor: colors.primary_blue,
        borderWidth: setWidth(0.5)
       },
       time:{
        fontFamily: fonts.bold,
        color: colors.primary_blue,
        fontSize: setWidth(4),
        marginTop: 5
       }

})
import { StyleSheet } from "react-native";
import { setWidth } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    iconView:{
        width: setWidth(14),
        height: setWidth(14),
        justifyContent:'center',
        alignItems:'center',
        borderColor: colors.grey2,
        borderWidth: setWidth(0.3),
        borderRadius: setWidth(30)
    },
    active:{
        backgroundColor: colors.primary_blue,
        borderWidth: 0,
    },
    success: {
        backgroundColor: colors.yellow,
        borderWidth: 0,
    },
    failure: {
        backgroundColor: colors.red,
        borderWidth: 0,
    },
    inactive:{
        backgroundColor: colors.white
    }
})
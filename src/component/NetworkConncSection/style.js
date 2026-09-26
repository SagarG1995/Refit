import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 10
    },
    btn: {
        paddingVertical: setHeight(2),
    },
    btnText: {
        fontFamily: fonts.bold,
        color: colors.white,
        fontSize: setWidth(4),
        textAlign: 'center'
    }
})
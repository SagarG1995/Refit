import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    iconListContainer: {
        height: setHeight(10),
    },
    row: {
        flexDirection: 'row'
    },
    footerButtonContainer: {
        marginTop: 'auto',
        borderRadius: setWidth(2),
        overflow: 'hidden',
    },
    footerBtn: {
        flex: 1,
        paddingVertical: setHeight(1),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.grey5
    },
    footerBtnText: {
        fontFamily: fonts.light,
        fontSize: setWidth(4),
        color: colors.black
    }
})
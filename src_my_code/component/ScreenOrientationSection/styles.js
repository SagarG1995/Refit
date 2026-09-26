import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 10,
    },
    text: {
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: setWidth(4),
        textAlign: 'center'
    }
})
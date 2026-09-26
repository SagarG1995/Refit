import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor:'pink'
    },
    box: {
        borderColor: colors.yellow,
        borderWidth: 1 
    },
    row: {
        flexDirection: 'row',
    },
    text: {
        color: colors.white,
        fontFamily: fonts.bold,
        textAlign: 'center',
        fontSize: setWidth(4),
        marginTop: 5
    },
  
})
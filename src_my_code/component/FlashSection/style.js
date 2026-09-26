import { Dimensions, StyleSheet } from "react-native";
import colors from "../../utils/colors";
import { fonts, setHeight, setWidth } from "../../utils/variables";
const {width} = Dimensions.get('screen')

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent:'space-evenly',
        alignItems:'center',
    },
    btn:{
        backgroundColor: colors.grey5,
        padding: setWidth(5),
        borderRadius: setWidth(50)
    },
    title:{
        fontSize: setWidth(4),
        color: colors.black,
        fontFamily: fonts.bold,
    }
})
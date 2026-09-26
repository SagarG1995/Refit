import { StyleSheet } from "react-native";
import colors from "../../utils/colors";
import { setHeight, setWidth } from "../../utils/variables";

export const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: colors.primary_blue,
    },
    header:{
        backgroundColor: colors.primary_blue,
        paddingVertical: setHeight(2.5),
        justifyContent:'center',
        alignItems:'center'
    },
    content:{
        flex: 1,
        backgroundColor: colors.white,
        borderTopLeftRadius: setWidth(4),
        borderTopRightRadius: setWidth(4),
        overflow:'hidden'
    }
})
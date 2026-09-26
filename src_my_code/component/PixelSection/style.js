import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";



export const styles = StyleSheet.create({
    container: {
        flex:1,
    },
    startBtn:{
        paddingVertical: setHeight(2),
        backgroundColor: colors.primary_blue,
        marginHorizontal: setWidth(20),
        marginTop: setHeight(2)
    },
    btnText:{
        color: colors.white,
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4)
    },
    checkboxView:{
        flexDirection:'row',
        backgroundColor: colors.primary_blue,
        marginTop: setHeight(2),
        paddingVertical: setHeight(1),
        alignItems:'center',
        justifyContent:'space-between',
        paddingHorizontal: setWidth(5),
        borderRadius: setWidth(2)
    }
})
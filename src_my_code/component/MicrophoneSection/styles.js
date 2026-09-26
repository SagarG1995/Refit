import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container: {
        flex:1,
        // backgroundColor:'pink'
        justifyContent:'center'
    },
    startBtn:{
        paddingVertical: setHeight(2),
        backgroundColor: colors.primary_blue,
        marginHorizontal: setWidth(20)
    },
    btnText:{
        color: colors.white,
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4)
    }
    
})
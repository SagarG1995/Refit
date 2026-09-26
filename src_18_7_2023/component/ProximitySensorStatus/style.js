import { StyleSheet } from "react-native";
import { fonts, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";


export const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'space-evenly'
    },
    image:{
        width: setWidth(20),
        height: setWidth(20),        
    },
    title:{
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: setWidth(4)
    }
})
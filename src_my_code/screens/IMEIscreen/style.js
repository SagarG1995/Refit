import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container:{
        flex:1,    
    },
    imageView:{
        height: setHeight(25),
        alignItems:'center'
    },
    image:{
        flex:1,
        aspectRatio: 1,
    },
    formContainer:{
        flex:1,
        paddingTop: setHeight(5),
    },
    heading:{
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4.5),
        color: colors.black
    },
    text:{
        textAlign:'center',
        fontFamily: fonts.medium,
        fontSize: setWidth(3.5),
        color: colors.black
    }
})
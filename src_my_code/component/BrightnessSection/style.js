import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";



export const styles = StyleSheet.create({
    container: {
        flex:1,
        // backgroundColor:'pink',        
    },
    slider:{
        width: '100%',
        height: setHeight(10),
        // backgroundColor:'red'
    },
    text:{
        color: colors.black,
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4)
    },
    btnText:{
        color: colors.white,
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4),
        marginTop: 5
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
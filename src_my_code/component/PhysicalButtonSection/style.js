import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: setHeight(2)
    },
    row:{
        flexDirection:'row'
    },
    justifyEvenly:{
        justifyContent: 'space-evenly'
    },
    iconView:{
        width: setWidth(10),
        height: setWidth(10),
        backgroundColor: colors.grey5,
        justifyContent:'center',
        alignItems: 'center',
        borderRadius: setWidth(40)
    },
    bgYellow:{
        backgroundColor: colors.yellow
    },
    bgRed:{
        backgroundColor: colors.red
    },
    submitBtn:{
        paddingHorizontal: setWidth(4),
        backgroundColor: colors.primary_blue,
        paddingVertical: setHeight(1),
        borderRadius: setWidth(20),
        marginTop: 'auto'
    },
    btnText:{
        color: colors.white,
        fontFamily: fonts.bold,
        fontSize: setWidth(4),
        marginTop: 5,
        textAlign:'center'
    }
})
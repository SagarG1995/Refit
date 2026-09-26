import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";


export const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    mr_t_2:{
        marginTop: setHeight(2),
    },
    startBtn:{
        paddingVertical: setHeight(2),
        backgroundColor: colors.primary_blue,
        marginHorizontal: setWidth(20),
        marginTop: setHeight(2)
    },
    checkboxView: {
        flexDirection: 'row',
        // backgroundColor: colors.primary_blue,
        borderColor: colors.red,
        borderWidth: setWidth(0.3),        
        paddingVertical: setHeight(1),
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: setWidth(5),
        borderRadius: setWidth(2)
    },
    btnText: {
        color: colors.white,
        textAlign: 'center',
        fontFamily: fonts.medium,
        fontSize: setWidth(4),
    },
    modal:{       
        backgroundColor:'red'
    },
    modalContentContainer:{
        flex:1,
        backgroundColor: "rgba(0,0,0,0.8)",
        justifyContent:'center'
    },
    modalContent:{
        backgroundColor: colors.white,
        paddingHorizontal: setWidth(6),
        paddingVertical: setHeight(3),
        marginHorizontal: setWidth(4),
        borderRadius: setWidth(3)
    },
    whiteText:{
        color: colors.white
    },
    blackText:{
        color: colors.black
    },
    border_zero:{
        borderWidth: setWidth(0)
    }
})
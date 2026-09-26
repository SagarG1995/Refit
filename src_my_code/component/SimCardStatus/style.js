import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    row:{
        flexDirection:'row'
    },
    simStatusView:{
        paddingHorizontal: setWidth(5),        
        paddingVertical: setHeight(2),
        backgroundColor: colors.primary_blue
    },
    simStatusText:{
        fontFamily: fonts.medium,
        fontSize: setWidth(3.3),
        color: colors.white,
        textAlign: 'center'
    }
})
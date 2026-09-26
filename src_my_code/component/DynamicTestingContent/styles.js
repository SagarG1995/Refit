import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container: {
        flex:1,
        // width:'100%',
        // height: '100%',
    },
    taskContentContainer:{
        padding: setWidth(2),
    },
    content:{
        flex: 1
    },
    lottiView:{
        height: setHeight(20)
    },
    loaderView:{        
        alignItems:'center'
    },
    taskTitle:{
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: setWidth(5),
        textAlign:'center'
    },
    smallTitle:{
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: setWidth(3),
        textAlign:'center'
    },
    row:{
        flexDirection:'row'
    },
    title:{
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: setWidth(4),
        textAlign:'center'
    },
    reportIconView:{
        width: setWidth(20),
        height: setWidth(20),
        backgroundColor: colors.grey5,
        borderRadius: setWidth(50),
        justifyContent:'center',
        alignItems:'center',
        marginBottom: setHeight(4)
    },
    reportBtn:{
        backgroundColor: colors.yellow,
        paddingVertical: setHeight(2),
        marginTop:'auto'
    },
    reportBtnText:{
        fontFamily: fonts.bold,
        color: colors.white,
        fontSize: setWidth(4),
        textAlign:'center'
    },
    startContainer:{
        position:'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.yellow,
        zIndex: 999,
        justifyContent:'center',
        alignItems:'center',
        borderRadius: setWidth(5),
        ...shadow_css
    },
    startbtn:{
        backgroundColor: colors.primary_blue,
        width: setWidth(40),
        height: setWidth(40),
        borderRadius: setWidth(50),
        justifyContent:'center',
        alignItems:'center',
        ...shadow_css
    },
    startText:{
        fontFamily: fonts.bold,
        color: colors.white,
        fontSize: setWidth(4.5),
        textAlign:'center',
        marginTop: 5
    }
    
})
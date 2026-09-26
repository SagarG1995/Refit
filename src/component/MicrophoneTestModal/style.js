import { StyleSheet } from "react-native";
import { fonts, setHeight, setWidth, shadow_css } from "../../utils/variables";
import colors from "../../utils/colors";

export const styles = StyleSheet.create({
    container: {
       width: setWidth(100),
       height: setHeight(100) - setHeight(8),
       position: 'absolute',
       backgroundColor: 'rgba(0,0,0,0.5)',
       zIndex: 9999,
       justifyContent:'center'
    },    
    content:{
        // height: '60%',
        backgroundColor: colors.white,
        marginHorizontal: setWidth(10),
        paddingHorizontal: setWidth(2),
        paddingVertical: setHeight(5),
        // alignItems:'center'
    },
    heading: {
        color: colors.white,
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4),        
    },
    row:{
        flexDirection: 'row'
    },
    circle1:{
        width: setWidth(40),
        height: setWidth(40),
        backgroundColor: "#FF2965",
        borderRadius: setWidth(50),
        justifyContent:'center',
        alignItems:'center',
        alignSelf:'center',
        marginTop: 10,
        elevation: 5
    },
    circle2:{
        width: setWidth(30),
        height: setWidth(30),
        backgroundColor: "#FF3277",
        borderRadius: setWidth(50),
        justifyContent:'center',
        alignItems:'center',
        elevation: 4
    },
    circle3:{
        width: setWidth(20),
        height: setWidth(20),
        backgroundColor: "#FF4881",
        borderRadius: setWidth(50),
        justifyContent:'center',
        alignItems:'center',
        overflow:'hidden',
        elevation: 3
    },
    iconBtn:{
        width:'100%',
        height:'100%',
        alignItems:'center',
        justifyContent:'center',
        overflow:'hidden'
    },
    timerText:{
        color: colors.white,
        textAlign:'center',
        fontFamily: fonts.light,
        fontSize: setWidth(8),
        marginTop: setHeight(3)
    },
    equlizer:{
        height: setHeight(4),
        // backgroundColor:'red',
        marginTop: setHeight(4)
    },
    lottiView:{
        flex:1
    },
    text:{
        color: colors.white,
        textAlign:'center',
        fontFamily: fonts.light,
        fontSize: setWidth(4),
        marginTop: setHeight(2)
    }
    
})
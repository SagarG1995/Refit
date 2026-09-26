import {StyleSheet} from 'react-native'
import { fonts, setHeight, setWidth } from '../../utils/variables'
import colors from '../../utils/colors';

export const styles = StyleSheet.create({
    container:{
        flex: 1,
    },    
    row:{
        flexDirection:'row'
    },
    footerBtn:{
        height: setHeight(20),
        backgroundColor: colors.white,
        justifyContent: 'space-evenly',
    },
    btn:{
        paddingVertical: setHeight(1.5)
    },
    success:{
        backgroundColor: colors.yellow
    },
    fail:{
        backgroundColor: colors.red
    },
    btnText:{
        color: colors.white,
        textAlign:'center',
        fontFamily: fonts.bold,
        fontSize: setWidth(4)
    }
})

export const canvasStyle = `.m-signature-pad {
                box-shadow: none; border: none;
                margin-left: 0px;
                margin-top: 0px;
              } 
               .m-signature-pad--body
                canvas {
                  background-color: #E5E5F1;
                }
              .m-signature-pad--body {border: none}
              .m-signature-pad--footer {display: none; margin: 0px;}
              body,html {
                 width: 100%; 
                 height: 100%;
              }`;
import {StyleSheet} from 'react-native'
import { fonts, setWidth } from '../../utils/variables'
import colors from '../../utils/colors'

export const styles = StyleSheet.create({
    container:{
        flex: 1,        
        // justifyContent: 'center',
        // alignItems: 'center',
    },
    heading:{
        fontFamily: fonts.bold,
        fontSize: setWidth(5),
        color: colors.black
    }
})
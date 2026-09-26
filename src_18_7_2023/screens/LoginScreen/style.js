import {StyleSheet} from 'react-native'
import { setHeight, setWidth } from '../../utils/variables'

export const styles = StyleSheet.create({
    container:{
        flex: 1
    },
    bgImage:{
        width: '100%',
        height: '100%'
    },
    content:{
        flex:1,
        justifyContent:'flex-end',
        paddingHorizontal: setWidth(4),
        paddingBottom: setHeight(3),
    },    
})
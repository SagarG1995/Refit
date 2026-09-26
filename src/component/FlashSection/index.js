import { Text, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'

export default class FlashSection extends Component {

    constructor(props) {
        super(props)
        this.state = {
            testItem: null,
            onPressTorch: undefined
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            testItem: props.hasOwnProperty("item") ? props.item : null,
            onPressTorch: props.hasOwnProperty("onPressTorch")? props.onPressTorch : undefined
        }
    }

    render() {
        return (
            <View style={styles.container}>
                <TouchableOpacity style={styles.btn} onPress={this.state.onPressTorch}>
                    <Icon
                        name={this.state.testItem.isFlashOn ? "flashlight" : "flashlight-off"}
                        type={IconType.MaterialCommunityIcons}
                        size={setWidth(15)}
                        color={this.state.testItem.isFlashOn ? colors.yellow : colors.red}
                    />
                </TouchableOpacity>
                {/* <Text style={styles.title}>Tap to flash on</Text> */}
            </View>
        )
    }
}
import { Text, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'

export default class DigitizerSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            testItem: null,
            onStartCheckDigitizer: undefined,
            onTouchFeedback: undefined
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            testItem: props.hasOwnProperty("item") ? props.item : null,
            onStartCheckDigitizer: props.hasOwnProperty("onStartCheckDigitizer") ? props.onStartCheckDigitizer : undefined,
            onTouchFeedback: props.hasOwnProperty("onTouchFeedback") ? props.onTouchFeedback : undefined
        }
    }

    render() {
        return (
            <View style={styles.container}>

                <TouchableOpacity style={styles.startBtn} onPress={this.state.onStartCheckDigitizer}>
                    <Text style={styles.btnText}>Check</Text>
                </TouchableOpacity>

            </View>
        )
    }
}
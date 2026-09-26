import { Text, TouchableOpacity, View } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'

export default class TouchSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            testItem: null,
            onStartCheckTouchScreen: undefined,
            onTouchFeedback: undefined
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            testItem: props.hasOwnProperty("item") ? props.item : null,
            onStartCheckTouchScreen: props.hasOwnProperty("onStartCheckTouchScreen") ? props.onStartCheckTouchScreen : undefined,
            onTouchFeedback: props.hasOwnProperty("onTouchFeedback") ? props.onTouchFeedback : undefined
        }
    }

    render() {
        return (
            <View style={styles.container}>
                {
                    (this.state.testItem?.box_filled > 0) ?
                        this.state.testItem.options.map((item, index) =>
                            <TouchableOpacity
                                style={[styles.checkboxView]}
                                key={index}
                                onPress={() => this.state.onTouchFeedback(index)}
                            >
                                <Text style={[styles.btnText]}>{item.title}</Text>
                                <Icon
                                    name={(item.isSelected) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                    type={IconType.MaterialCommunityIcons}
                                    size={setWidth(7)}
                                    color={colors.black}
                                />
                            </TouchableOpacity>
                        )

                        :
                        <TouchableOpacity style={styles.startBtn} onPress={this.state.onStartCheckTouchScreen}>
                            <Text style={styles.btnText}>Check</Text>
                        </TouchableOpacity>
                }

            </View>
        )
    }
}
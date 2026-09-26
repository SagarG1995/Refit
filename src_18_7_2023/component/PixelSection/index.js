import { Text, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'

export default class PixelSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            onPixelFeedback: undefined,
            testItem: null,
            isOk: null
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            onPixelFeedback: props.hasOwnProperty("onPixelFeedback") ? props.onPixelFeedback : undefined,
            testItem: props.hasOwnProperty("item") ? props.item : null,
        }
    }

    shouldComponentUpdate(props, state) {
        return true
    }

    render() {

        return (
            <View style={styles.container}>
                {
                    (!this.state.testItem?.isTested) ?
                        <TouchableOpacity style={styles.startBtn} onPress={() => this.state.onPixelFeedback(null)}>
                            <Text style={styles.btnText}>Start Now</Text>
                        </TouchableOpacity>
                        :
                        
                        this.state.testItem.options.map((item, index) =>
                            <TouchableOpacity
                                style={[styles.checkboxView]}
                                key={index}
                                onPress={() => this.state.onPixelFeedback(index)}
                            >
                                <Text style={[styles.btnText]}>{item.title}</Text>
                                <Icon
                                    name={(item.isSelected) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                    type={IconType.MaterialCommunityIcons}
                                    size={setWidth(7)}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        )
                          
                        
                }

            </View>
        )
    }
}

  {/* <TouchableOpacity style={[styles.checkboxView, (this.state.isOk) && { backgroundColor: colors.yellow }]} onPress={() => this.onCheck(true)}>

                                <Text style={styles.btnText}>Pixels are perfect.</Text>
                                <Icon
                                    name={(this.state.isOk) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                    type={IconType.MaterialCommunityIcons}
                                    size={setWidth(7)}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.checkboxView, (this.state.isOk === false) && { backgroundColor: colors.red }]} onPress={() => this.onCheck(false)}>

                                <Text style={styles.btnText}>Display Dots</Text>
                                <Icon
                                    name={(this.state.isOk === false) ? "cancel" : "checkbox-blank-circle-outline"}
                                    type={IconType.MaterialCommunityIcons}
                                    size={setWidth(7)}
                                    color={colors.white}
                                />
                            </TouchableOpacity> */}
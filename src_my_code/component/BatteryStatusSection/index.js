import { Text, View } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './style'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'

export default class BatteryStatusSection extends PureComponent {
    constructor(props) {
        super(props)
        this.state = {
            batteryLevel: "",
            charginStatus: false,
            containerStyle: null
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            batteryLevel: props.hasOwnProperty("batteryLevel") ? props.batteryLevel : "",
            charginStatus: props.hasOwnProperty("charginStatus") ? props.charginStatus : false,
            containerStyle: props.hasOwnProperty("containerStyle") ? props.containerStyle : null,
        }
    }
    render() {
        return (
            <View style={[styles.container, this.state.containerStyle]}>
                <View style={styles.headingView}>
                    <Ionicons name="battery-charging" size={setWidth(8)} color={colors.black} />
                    <Text style={[styles.heading,{marginLeft: setWidth(1)}]}>BATTERY STATUS</Text>
                </View>
                <View style={styles.content}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Battery Level:</Text>
                        <Text style={styles.value} adjustsFontSizeToFit numberOfLines={2}>{this.state.batteryLevel}%</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Battery Status:</Text>
                        <Text style={styles.value} adjustsFontSizeToFit numberOfLines={2}>
                            {
                                this.state.charginStatus ?
                                "Charging"
                                :
                                "Connect To Charging Cable"
                            }
                        </Text>
                    </View>
                </View>
            </View>
        )
    }
}
import { Text, View } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'
import Feather from 'react-native-vector-icons/Feather'

export default class RamStatusSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            totalMemory: "",
            memoryInUse: "",
            containerStyle: null,
            textColor: null
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            totalMemory: props.hasOwnProperty("totalMemory") ? props.totalMemory : "",
            memoryInUse: props.hasOwnProperty("memoryInUse") ? props.memoryInUse : "",
            containerStyle: props.hasOwnProperty("containerStyle") ? props.containerStyle : null,
            textColor: props.hasOwnProperty("textColor") ? props.textColor : null,
        }
    }

    render() {
        return (
            <View style={[styles.container, this.state.containerStyle]}>

                <View style={[styles.headingView,this.state.textColor && {borderBottomColor: this.state.textColor.color}]}>
                    <Feather name="cpu" size={setWidth(7)} color={this.state.textColor ? this.state.textColor.color : colors.black} />
                    <Text style={[styles.heading, this.state.textColor, { marginLeft: setWidth(1) }]}>
                        RAM STATUS
                    </Text>
                </View>

                <View style={styles.content}>
                    <View style={styles.row}>
                        <Text style={[styles.label, this.state.textColor]}>
                            Total Memory:
                        </Text>
                        <Text style={[styles.value, this.state.textColor]} adjustsFontSizeToFit numberOfLines={2}>
                            {this.state.totalMemory} GB
                        </Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={[styles.label, this.state.textColor]}>
                            Memory in Use:
                        </Text>
                        <Text style={[styles.value, this.state.textColor]} adjustsFontSizeToFit numberOfLines={2}>
                            {this.state.memoryInUse}
                        </Text>
                    </View>
                </View>
            </View>
        )
    }
}
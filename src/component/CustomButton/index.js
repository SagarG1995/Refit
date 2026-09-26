import { Text, Touchable, TouchableOpacity, View, ActivityIndicator } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import colors from '../../utils/colors'

export default class CustomButton extends Component {
    constructor(props) {
        super(props)
        this.state = {
            btnLabel: "",
            onPress: undefined,
            btnContainerStyle: null,
            btnLabelStyle: null,
            btnStyle: null,
            loading: false
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            btnLabel: props.hasOwnProperty("btnLabel") ? props.btnLabel : "Press Here",
            onPress: props.hasOwnProperty("onPress") ? props.onPress : undefined,
            btnContainerStyle: props.hasOwnProperty("btnContainerStyle") ? props.btnContainerStyle : null,
            btnLabelStyle: props.hasOwnProperty("btnLabelStyle") ? props.btnLabelStyle : null,
            btnStyle: props.hasOwnProperty("btnStyle") ? props.btnStyle : null,
            loading: props.hasOwnProperty("loading") ? props.loading : false,
        }
    }

    onPress = () => {
        if (this.state.onPress) {
            this.state.onPress()
        }
    }

    render() {
        return (
            <View style={[styles.btnContainer, this.state.btnContainerStyle]}>
                <TouchableOpacity style={[styles.button, this.state.btnStyle]} onPress={this.onPress}>
                    {
                        this.state.loading ?
                            <ActivityIndicator color={colors.white} />
                            :
                            <Text style={[styles.buttonLabel, this.state.btnLabelStyle]}>
                                {this.state.btnLabel}
                            </Text>
                    }

                </TouchableOpacity>
            </View>
        )
    }
}
import { Text, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import Slider from '@react-native-community/slider';
import colors from '../../utils/colors';
import { icons, setWidth } from '../../utils/variables';
import Icon, { IconType } from 'react-native-dynamic-vector-icons';
import DeviceBrightness from '@adrianso/react-native-device-brightness';

export default class BrightnessSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            testItem: null,
            value: 0,
            onAdjustBrightness: undefined,
            onSubmitBrightnessStatus: undefined
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            testItem: props.hasOwnProperty("item") ? props.item : null,
            onAdjustBrightness: props.hasOwnProperty("onAdjustBrightness") ? props.onAdjustBrightness : undefined,
            onSubmitBrightnessStatus: props.hasOwnProperty("onSubmitBrightnessStatus") ? props.onSubmitBrightnessStatus : undefined
        }
    }

    async componentDidMount() {
        const brightness = await DeviceBrightness.getSystemBrightnessLevel();      
        this.setState({
            value: brightness
        })
    }

    onValueChange = (v) => {
        this.setState({
            value: v
        })
        this.state.onAdjustBrightness(v)
    }

    render() {
        return (
            <View style={styles.container}>
                <Slider
                    style={styles.slider}
                    value={this.state.value}
                    minimumValue={0}
                    maximumValue={1}
                    minimumTrackTintColor={colors.yellow}
                    maximumTrackTintColor={colors.black}
                    onValueChange={this.onValueChange}
                />
                <Text style={styles.text}>Brightness Level: {   parseFloat(this.state.value).toFixed(2)   } </Text>

                <TouchableOpacity style={[styles.checkboxView, { backgroundColor: colors.yellow }]}  onPress={() => this.state.onSubmitBrightnessStatus(true)}>

                    <Text style={styles.btnText}>Working</Text>
                    <Icon
                        name={"checkbox-marked-circle"}
                        type={IconType.MaterialCommunityIcons}
                        size={setWidth(7)}
                        color={colors.white}
                    />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.checkboxView, { backgroundColor: colors.red }]} onPress={() => this.state.onSubmitBrightnessStatus(false)} >

                    <Text style={styles.btnText}>Not Working</Text>
                    <Icon
                        name={"cancel"}
                        type={IconType.MaterialCommunityIcons}
                        size={setWidth(7)}
                        color={colors.white}
                    />
                </TouchableOpacity>
            </View>
        )
    }
}
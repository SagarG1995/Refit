import { Text, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import colors from '../../utils/colors'

export default class VibrationSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            testItem: null,
            onPressVibrationStatus: undefined,
            second: 0,
            isTimerOver: false,
            options: [2, 3, 4, 5],
            selectedIndex: 0
        }

        this._timer = null
    }

    static getDerivedStateFromProps(props, state) {
        return {
            testItem: props.hasOwnProperty("item") ? props.item : null,
            onPressVibrationStatus: props.hasOwnProperty("onPressVibrationStatus") ? props.onPressVibrationStatus : undefined
        }
    }

    componentDidMount() {
        this._timer = setInterval(() => {
            if (this.state.second === 5) {
                clearInterval(this._timer)
                this.setState({
                    second: 0,
                    isTimerOver: true
                })
            } else {
                this.setState({
                    second: this.state.second + 1
                })
            }
        }, 1000);
    }

    componentWillUnmount() {
        clearInterval(this._timer)
        this.setState({
            second: 0,
            isTimerOver: false
        })
    }



    render() {

        return (
            <View style={styles.container}>
                {
                    this.state.isTimerOver ?
                        <View>
                            <View style={[styles.row, { justifyContent: 'space-around' }]}>
                                {
                                    this.state.options.map((item, index) =>
                                        <TouchableOpacity style={[styles.button, this.state.selectedIndex === item && { backgroundColor: colors.yellow }]} key={index} onPress={() => {
                                            this.setState({ selectedIndex: item })
                                            this.state.onPressVibrationStatus(item)
                                        }}>
                                            <Text style={styles.btnText}>{item}</Text>
                                        </TouchableOpacity>
                                    )
                                }
                            </View>
                            <TouchableOpacity style={styles.button2} onPress={() => this.state.onPressVibrationStatus(false)}>
                                <Text style={[styles.btnText,{color: colors.white}]}>Not Working</Text>
                            </TouchableOpacity>
                        </View>
                        :
                        <>
                            <Text style={styles.heading}>Please Wait...</Text>
                            <Text style={styles.text}>{this.state.second} / 5 Sec.</Text>
                        </>
                }

            </View>
        )
    }
}

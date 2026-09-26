import { Text, View } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import LottieView from 'lottie-react-native'

export default class SpeakerSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            second: 1,
            testItem: null
        }
        this._timer = null
    }


    static getDerivedStateFromProps(props, state) {
        return {
            testItem: props.hasOwnProperty("item") ? props.item : null,
        }
    }

    render() {
        return (
            <View style={styles.container}>
                {
                    this.state.testItem?.isOk === null &&
                    <>
                        <LottieView
                            autoPlay
                            loop
                            style={styles.lottiView}
                            source={require("../../utils/lottieJson/equlizer.json")}
                        />
                        {
                            this.state.testItem?.second !== 0 &&
                            <View style={styles.timeView}>
                                <Text style={styles.time}>{ this.state.testItem?.second} / { this.state.testItem?.timeLapse} Sec.</Text>
                            </View>
                        }
                    </>
                }
            </View>
        )
    }
}
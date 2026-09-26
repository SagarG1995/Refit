import { Text, View } from 'react-native'
import React, { Component } from 'react'
import { styles } from './styles'

export default class ScreenOrientationSection extends Component {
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

    componentDidMount(){
        this._startTimer()
    }

    _startTimer = () => {
        this._timer = setInterval(() => {
            this.setState({
                second: this.state.second + 1
            }, () => {
                if(this.state.testItem?.isOk === true){
                    this._stopTimer()
                }
            })
        }, 1000);
    }

    _stopTimer = () => {
        this.setState({
            second: 0
        })
        clearInterval(this._timer)
    }


    render() {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>
                    {
                        (this.state.second !== 0) &&
                        this.state.second + "Sec."
                    }
                </Text>
            </View>
        )
    }
}
import { Text, View } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
var Sound = require("react-native-sound");

Sound.setCategory("Playback");

var music = new Sound("voicenote.mp3", Sound.MAIN_BUNDLE, (error) => {
    if (error) {
        console.log("failed to load the sound", error);
        return;
    }
});

export default class EarphoneSection extends Component {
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

    componentDidMount() {
        this._startTimer()
    }

    _startTimer = () => {
        this._startPlaying()
        this._timer = setInterval(() => {            
            if (this.state.second === this.state.testItem?.timeLapse) {
                clearInterval(this._timer)
                this.setState({
                    second: 0,
                    isTimerOver: true
                })
                music.stop(() => {  }, err => { console.log('stop err', err) });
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
        music.stop(() => {  }, err => { console.log('stop err', err) });
    }

   
    _startPlaying() {
        try {
            music.play((success) => {
                if (success) {
                    console.log('successfully finished playing');
                } else {
                    console.log('playback failed due to audio decoding errors');
                }
            });
            music.setVolume(1);
        } catch (error) {
            music.stop(() => { }, err => { console.log('stop err', err) });
           
        }
    }


    render() {
        return (
            <View style={styles.container}>
                {
                    this.state.testItem?.isPluggedIn &&
                    <>
                        <Text style={styles.heading}>Music Playing...</Text>

                        <View style={styles.timeView}>
                            <Text style={styles.time}>{this.state.second} / {this.state.testItem?.timeLapse} Sec.</Text>
                        </View>
                    </>
                }


            </View>
        )
    }
}
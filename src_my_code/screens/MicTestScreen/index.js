import { Text, TouchableOpacity, View } from 'react-native'
import React, { Component } from 'react'
import ScreenParentContainer from '../../component/ScreenParentContainer'
import LinearGradient from 'react-native-linear-gradient'
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import { styles } from './style'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'
import { connect } from 'react-redux'
import AudioRecorderPlayer, { AudioEncoderAndroidType, AudioSourceAndroidType, OutputFormatAndroidType } from 'react-native-audio-recorder-player';
import ReactNativeBlobUtil from "react-native-blob-util";
import LottieView from 'lottie-react-native'
import { setFeaturesTestAction } from '../../redux/actions/featuresTestAction'
import {store} from '../../redux/store'


class MicTestScreen extends Component {

    constructor(props) {
        super(props)
        this.state = {
            micType: 1,
            isRecording: false,
            recordingFinished: false,
            isPlaying: false,
            features: null,
            currentTestingItemIndex: 0,
            timer: '',
            total_record_time: "",
            file_path: "",
            showFooterBtn: false
        }
        this.audioRecorderPlayer = new AudioRecorderPlayer();
    }


    static getDerivedStateFromProps(props, state) {
        // console.log(props);
        return {
            features: props.hasOwnProperty("features") ? props.features : null,
            currentTestingItemIndex: props.hasOwnProperty("currentTestingItemIndex") ? props.currentTestingItemIndex : 0
        }
    }

    onPressRecord = () => {
        if (this.state.isRecording === false) {
            this.setState({
                isRecording: true
            })
            this._startRecording()
        }
        else if (this.state.isRecording === true) {
            this.setState({
                isRecording: false
            })
            this._stopRecording()
        }
    }

    _startRecording = async () => {

        const { currentTestingItemIndex, features } = this.state

        const dirs = ReactNativeBlobUtil.fs.dirs;
        const date = new Date();
        const fileName = date.getTime().toString();
        const path = `${dirs.DownloadDir}/${fileName}.mp3`;

        const mic_type = (features[currentTestingItemIndex].mic1Tested === false) ? AudioSourceAndroidType.MIC : AudioSourceAndroidType.CAMCORDER

        try {
            const audioSet = {
                AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
                AudioSourceAndroid: mic_type,
            };

            const result = await this.audioRecorderPlayer.startRecorder(path, audioSet, false);

            this.audioRecorderPlayer.addRecordBackListener((e) => {

                const time = this.audioRecorderPlayer.mmssss(Math.floor(e.currentPosition))

                this.setState({
                    timer: time,
                    total_record_time: time
                })
            });
        } catch (error) {

        }
    }

    _stopRecording = async () => {

        this.audioRecorderPlayer.removeRecordBackListener();
        this.setState({
            timer: "",
            recordingFinished: true
        });

        await this.audioRecorderPlayer.stopRecorder().then(response => {
            console.log('recording stopped - ', response);
            this.setState({
                file_path: response
            })

        }).catch(err => {
            this.setState({
                recordingFinished: false
            });
            alert("err to stop recorded " + err)
        })
    }

    _onPressPlay = () => {

        if (this.state.isPlaying === false) {
            this.setState({
                isPlaying: true
            })

            this._onStartPlaying()

        } else {
            this.setState({
                isPlaying: false
            })
            this._onStopPlaying()
        }
    }


    _onStartPlaying = async () => {

        const msg = await this.audioRecorderPlayer.startPlayer(this.state.file_path);

        this.audioRecorderPlayer.addPlayBackListener((e) => {

            const total_duration = this.audioRecorderPlayer.mmssss(Math.floor(e.duration))
            const current_position = this.audioRecorderPlayer.mmssss(Math.floor(e.currentPosition))

            if (total_duration === current_position) {
                this._onPressPlay()
            }
            return;
        });
    }

    _onStopPlaying = async () => {
        this.setState({
            showFooterBtn: true,
            recordingFinished: false
        })
        this.audioRecorderPlayer.stopPlayer();
        this.audioRecorderPlayer.removePlayBackListener();
    };


    _giveFeedback = (status) => {
        // return
        const { currentTestingItemIndex, features } = this.state
        const _featuresCollec = [...features]

        if(_featuresCollec[currentTestingItemIndex].mic1Tested === false){
            _featuresCollec[currentTestingItemIndex].mic1Tested = true
            _featuresCollec[currentTestingItemIndex].mic1Result = status
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            this.setState({
                micType : 2,
                recordingFinished: false,
                showFooterBtn: false
            })

            return
        }
        if(_featuresCollec[currentTestingItemIndex].mic2Tested === false){
            _featuresCollec[currentTestingItemIndex].mic2Tested = true
            _featuresCollec[currentTestingItemIndex].mic2Result = status
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            this.setState({
                micType : 1,
                recordingFinished: false,
                showFooterBtn: false
            })
            this.props.navigation.navigate("TestMobile")
            return
        }
    }



    render() {
        return (
            <ScreenParentContainer>
                <LinearGradient colors={['#5E145E', '#45276B', '#2B2D6B']} style={styles.content}>
                    <Text style={styles.heading}>Test Mic {this.state.micType}</Text>
                 

                    <Text style={styles.timerText}>
                        {
                            (this.state.timer === "") ?
                                "00:00:00"
                                :
                                this.state.timer
                        }
                    </Text>


                    <View style={styles.circle1}>
                        <View style={styles.circle2}>
                            <View style={styles.circle3}>
                                <TouchableOpacity style={styles.iconBtn} onPress={this.onPressRecord} disabled={this.state.recordingFinished} >
                                    <Icon
                                        name={(!this.state.isRecording) ? "mic" : "stop"}
                                        type={IconType.Fontisto}
                                        size={setWidth(7)}
                                        color={colors.white}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {
                        this.state.recordingFinished &&
                        <TouchableOpacity style={styles.playBtn} onPress={this._onPressPlay}>
                            <Icon
                                name={(!this.state.isPlaying) ? "play-circle-sharp" : "pause-circle"}
                                type={IconType.Ionicons}
                                size={setWidth(7)}
                                color={colors.white}
                            />
                            <Text style={styles.playBtnText}>
                                {
                                    (!this.state.isPlaying) ?
                                        "Play" :
                                        "Stop"
                                }
                            </Text>
                        </TouchableOpacity>
                    }


                    {
                        this.state.isPlaying &&
                        <>
                            <View style={styles.equlizer}>
                                <LottieView
                                    autoPlay
                                    loop
                                    style={styles.lottiView}
                                    source={require("../../utils/lottieJson/equlizer_yellow.json")}
                                />
                            </View>
                            <Text style={styles.text}>Listen From Main Speaker</Text>
                        </>
                    }

                    {
                        this.state.showFooterBtn &&
                        <>
                            <TouchableOpacity style={styles.successBtn} onPress={() => this._giveFeedback(true)}>
                                <Text style={styles.playBtnText}>
                                    Working
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.successBtn, { backgroundColor: colors.red }]} onPress={() => this._giveFeedback(false)}>
                                <Text style={styles.playBtnText}>
                                    Not Working
                                </Text>
                            </TouchableOpacity>
                        </>
                    }


                </LinearGradient>
            </ScreenParentContainer>
        )
    }
}
const mapStateToProps = state => ({
    features: state.testFeaturesReducer.features,
    currentTestingItemIndex: state.testFeaturesReducer.currentTestingItemIndex
})

const mapDispatchToProps = dispatch => ({
    setFeaturesTestAction: (data) => dispatch(setFeaturesTestAction(data))
})

const connectComponent = connect(mapStateToProps, mapDispatchToProps)
export default connectComponent(MicTestScreen)

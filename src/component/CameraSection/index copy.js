import { Text, View, StyleSheet, Touchable, TouchableOpacity, Image } from 'react-native'
import React, { Component, useEffect, useMemo, useRef, useState } from 'react'
import { styles } from './style'
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import { store } from '../../redux/store'
import CameraWrapper from '../../hoc/CameraWrapper';


class index extends Component {
    constructor(props) {
        super(props)
        this.state = {
            second: 0,
            endTimer: 0,
            device: null,
            capturedPath: ""
        }
        this._timer = null
        this._cameraRef = React.createRef(null)
    }

    componentDidMount() {
        // this._startTimer()
       
    }

    _startTimer = () => {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]
        const currentTestingItemIndex = store.getState().testFeaturesReducer.currentTestingItemIndex
        this.setState({
            endTimer: _featuresCollec[currentTestingItemIndex].cameraTestTimeLapse
        })

        this._timer = setInterval(() => {

        }, 1000)
    }

    render() {
        return (
            <View style={styles.container}>
                {
                    (this.state.second !== 0) &&
                    <View style={styles.timerView}>
                        <Text style={styles.timerText}>{this.state.second}/{this.state.endTimer} Sec.</Text>
                    </View>
                }

                <View style={styles.cameraContainer}>

                    {
                        (this.state.capturedPath !== "") ?
                            <Image
                                source={{ uri: `file://${this.state.capturedPath}` }}
                                resizeMode='cover'
                                style={styles.image}
                            />
                            :
                            (this.state.device) &&
                            <Camera
                                ref={ref => this._cameraRef = ref}
                                style={StyleSheet.absoluteFill}
                                device={this.state.device}
                                isActive={true}
                                photo={true}
                                video={false}
                                onError={(e) => _reportError(e)}
                                orientation="portrait"
                            />
                    }
                </View>
            </View>
        )
    }
}

export default CameraWrapper(index)

/*
export default function CameraSection() {
    const devices = useCameraDevices()
    const device = devices?.front
    const camera = useRef(null);
    const [path, setpath] = useState('')
    let _second = useRef(0)
    let _timer = null
    const features = store.getState().testFeaturesReducer.features
    let _featuresCollec = [...features]
    const currentTestingItemIndex = store.getState().testFeaturesReducer.currentTestingItemIndex



    useEffect(() => {

    }, [device])

    const _startTimer = () => {
        _timer = setInterval(() => {
            _second.current += 1
            console.log(_second.current);
        }, 1000)
    }

    useEffect(() => {
        _startTimer()
        return () => clearInterval(_timer);
    }, []);

    const _takePhoto = async () => {
        const photo = await camera.current.takePhoto({
            qualityPrioritization: 'quality',
            flash: 'on',
            enableAutoRedEyeReduction: true
        })

        if (photo && photo.path) {
            setpath(`file://${photo?.path}`)
        } else {
            _reportError(photo)
        }
    }

    const _reportError = (e) => {
        console.log('_reportError ', e);
    }

    if (!device) {
        return null
    }
    return (
       
    )
}*/
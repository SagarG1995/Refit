import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './styles'
import LottieView from 'lottie-react-native';
import colors from '../../utils/colors';
import SimCardStatus from '../SimCardStatus';
import ProximitySensorStatus from '../ProximitySensorStatus';
import CameraSection from '../CameraSection';
import Icon, { IconType } from 'react-native-dynamic-vector-icons';
import { setWidth } from '../../utils/variables';
import NetworkConncSection from '../NetworkConncSection';
import ScreenOrientationSection from '../ScreenOrientationSection';
import Orientation from 'react-native-orientation';
import FlashSection from '../FlashSection';
import SpeakerSection from '../SpeakerSection';
import VibrationSection from '../VibrationSection';
import MicrophoneSection from '../MicrophoneSection';
import PixelSection from '../PixelSection';
import PhysicalConditionSection from '../PhysicalConditionSection';
import PhysicalButtonSection from '../PhysicalButtonSection';
import TouchSection from '../TouchSection';
import BrightnessSection from '../BrightnessSection';
import EarphoneSection from '../EarphoneSection';
import DigitizerSection from '../DigitizerSection';

export default class DynamicTestingContent extends Component {

    constructor(props) {
        super(props)
        this.state = {
            isStarted: false,
            features: [],
            viewWidth: 0,
            initialScrollIndex: 0,
            onPressStart: undefined,
            reportCamraStatus: undefined,
            onCheckNetwork: undefined,
            onPressTorch: undefined,
            onPressVibrationStatus: undefined,
            onPressMicTestStart: undefined,
            onPixelFeedback: undefined,
            onPhysicalConditionSubmit: undefined,
            submitPhysicalButtonResult: undefined,
            onPressViewReport: undefined,
            onSkip: undefined,
            onStartCheckTouchScreen: undefined,
            onTouchFeedback: undefined,
            onAdjustBrightness: undefined,
            onSubmitBrightnessStatus: undefined,
            onStartCheckDigitizer: undefined
        }

    }

    static getDerivedStateFromProps(props, state) {
        return {
            features: props.hasOwnProperty("features") ? props.features : [],
            initialScrollIndex: props.hasOwnProperty("initialScrollIndex") ? props.initialScrollIndex : 0,
            reportCamraStatus: props.hasOwnProperty("reportCamraStatus") ? props.reportCamraStatus : undefined,
            onCheckNetwork: props.hasOwnProperty("onCheckNetwork") ? props.onCheckNetwork : undefined,
            onPressTorch: props.hasOwnProperty("onPressTorch") ? props.onPressTorch : undefined,
            onPressVibrationStatus: props.hasOwnProperty("onPressVibrationStatus") ? props.onPressVibrationStatus : undefined,
            onPressMicTestStart: props.hasOwnProperty("onPressMicTestStart") ? props.onPressMicTestStart : undefined,
            onPixelFeedback: props.hasOwnProperty("onPixelFeedback") ? props.onPixelFeedback : undefined,
            onPhysicalConditionSubmit: props.hasOwnProperty("onPhysicalConditionSubmit") ? props.onPhysicalConditionSubmit : undefined,
            submitPhysicalButtonResult: props.hasOwnProperty("submitPhysicalButtonResult") ? props.submitPhysicalButtonResult : undefined,
            onPressViewReport: props.hasOwnProperty("onPressViewReport") ? props.onPressViewReport : undefined,
            onSkip: props.hasOwnProperty("onSkip") ? props.onSkip : undefined,
            onPressStart: props.hasOwnProperty("onPressStart") ? props.onPressStart : undefined,
            onStartCheckTouchScreen: props.hasOwnProperty("onStartCheckTouchScreen") ? props.onStartCheckTouchScreen : undefined,
            onTouchFeedback: props.hasOwnProperty("onTouchFeedback") ? props.onTouchFeedback : undefined,
            onAdjustBrightness: props.hasOwnProperty("onAdjustBrightness") ? props.onAdjustBrightness : undefined,
            onSubmitBrightnessStatus: props.hasOwnProperty("onSubmitBrightnessStatus") ? props.onSubmitBrightnessStatus : undefined,
            onStartCheckDigitizer: props.hasOwnProperty("onStartCheckDigitizer") ? props.onStartCheckDigitizer : undefined
        }
    }

    componentDidMount() {
        Orientation.lockToPortrait()
        Orientation.addOrientationListener(this._orientationDidChange);
    }

    componentWillUnmount() {
        Orientation.removeOrientationListener(this._orientationDidChange)
    }

    _orientationDidChange = (orientation) => {
        // console.log(orientation);
        if (orientation === 'LANDSCAPE') {
        } else {
        }
    }

    renderContent = ({ item, index }) => {
        return (
            <View style={[styles.taskContentContainer, { width: this.state.viewWidth }]}>
                {
                    // (item.testingCategory === "A") &&
                    <View style={[styles.content]} >
                        <View style={styles.loaderView}>
                            {
                                (item.isOk === null) ?
                                    <LottieView
                                        autoPlay
                                        loop
                                        style={styles.lottiView}
                                        source={require("../../utils/lottieJson/loader.json")}
                                    />
                                    :
                                    (item.isOk === true) ?
                                        <LottieView
                                            autoPlay
                                            loop
                                            style={styles.lottiView}
                                            source={require("../../utils/lottieJson/success.json")}
                                        />
                                        :
                                        (item.isOk === false) ?
                                            <LottieView
                                                autoPlay
                                                loop
                                                style={styles.lottiView}
                                                source={require("../../utils/lottieJson/failure.json")}
                                            />
                                            :
                                            <View style={styles.reportIconView}>
                                                <Icon
                                                    name={item.iconName}
                                                    type={item.iconType}
                                                    size={setWidth(10)}
                                                    color={colors.primary_blue}
                                                />
                                            </View>
                            }

                        </View>
                        <Text style={styles.taskTitle}>{item.label}</Text>
                        {
                            item.isOk === true ?
                                <Text style={styles.smallTitle}>Success</Text>
                                :
                                item.isOk === false ?
                                    <Text style={styles.smallTitle}>Failed</Text>
                                    :
                                    item.isOk === null &&
                                    <Text style={styles.smallTitle}>Testing...</Text>
                        }

                        {
                            (item.label === "Sim Reader" && (this.state.initialScrollIndex === index)) &&
                            <SimCardStatus item={item} />
                        }

                        {
                            (item.label == "Proximity" && item.sensorFound === true && (this.state.initialScrollIndex === index)) &&
                            <ProximitySensorStatus status={item.sensorFound} />
                        }

                        {
                            (item.label == "Back Camera" && (this.state.initialScrollIndex === index)) &&
                            <CameraSection
                                cameraType="back"
                                item={item}
                                reportCamraStatus={this.state.reportCamraStatus}
                            />
                        }

                        {
                            (item.label == "Front Camera" && (this.state.initialScrollIndex === index)) &&
                            <CameraSection
                                cameraType="front"
                                item={item}
                                reportCamraStatus={this.state.reportCamraStatus}
                            />
                        }

                        {
                            (item.label == "Screen Lock" && (this.state.initialScrollIndex === index)) &&
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Icon
                                    name={"cellphone-lock"}
                                    type={IconType.MaterialCommunityIcons}
                                    size={setWidth(10)}
                                    color={colors.primary_blue}
                                />
                                <Text style={[styles.title, { marginTop: 10 }]}>Please Press the lock key.</Text>
                            </View>
                        }

                        {
                            (item.label == "Network Connectivity" && (this.state.initialScrollIndex === index)) &&
                            <NetworkConncSection
                                item={item}
                                callFromSim1={() => this.state.onCheckNetwork(1)}
                                callFromSim2={() => this.state.onCheckNetwork(2)}
                                onSkip={this.state.onSkip}
                            />
                        }

                        {
                            (item.label == "Rotation" && (this.state.initialScrollIndex === index)) &&
                            <ScreenOrientationSection />
                        }

                        {
                            (item.label == "Flash" && (this.state.initialScrollIndex === index)) &&
                            <FlashSection
                                item={item}
                                onPressTorch={this.state.onPressTorch}
                            />
                        }

                        {
                            ((item.label == "Speaker" || item.label == "Receiver") && (this.state.initialScrollIndex === index)) &&
                            <SpeakerSection
                                item={item}
                            />
                        }

                        {
                            ((item.label == "Earphone") && (this.state.initialScrollIndex === index) && item.isPluggedIn === true ) &&
                            <EarphoneSection
                                item={item}
                            />
                        }

                        {
                            ((item.label == "Vibration") && (this.state.initialScrollIndex === index)) &&
                            <VibrationSection
                                item={item}
                                onPressVibrationStatus={this.state.onPressVibrationStatus}
                            />
                        }

                        {
                            ((item.label == "Microphone") && (this.state.initialScrollIndex === index)) &&
                            <MicrophoneSection
                                item={item}
                                onPressMicTestStart={this.state.onPressMicTestStart}
                            />
                        }

                        {
                            ((item.label == "Pixel") && (this.state.initialScrollIndex === index)) &&
                            <PixelSection
                                item={item}
                                onPixelFeedback={this.state.onPixelFeedback}
                            />
                        }

                        {
                            ((item.label == "Brightness") && (this.state.initialScrollIndex === index)) &&
                            <BrightnessSection
                                item={item}
                                onAdjustBrightness={this.state.onAdjustBrightness}
                                onSubmitBrightnessStatus={this.state.onSubmitBrightnessStatus}
                            />
                        }

                        {
                            ((item.label == "Physical Condition") && (this.state.initialScrollIndex === index)) &&
                            <PhysicalConditionSection
                                item={item}
                                onPhysicalConditionSubmit={this.state.onPhysicalConditionSubmit}

                            />
                        }

                        {
                            ((item.label == "Physical Button") && (this.state.initialScrollIndex === index)) &&
                            <PhysicalButtonSection
                                item={item}
                                submitPhysicalButtonResult={this.state.submitPhysicalButtonResult}
                            />
                        }

                        {
                            ((item.label == "Touch Screen") && (this.state.initialScrollIndex === index)) &&
                            <TouchSection
                                item={item}
                                onStartCheckTouchScreen={this.state.onStartCheckTouchScreen}
                                onTouchFeedback={this.state.onTouchFeedback}
                            />
                        }

                        {
                            ((item.label == "Digitizer") && (this.state.initialScrollIndex === index)) &&
                            <DigitizerSection
                                item={item}
                                onStartCheckDigitizer={this.state.onStartCheckDigitizer}
                                // onTouchFeedback={this.state.onTouchFeedback}
                            />
                        }

                        {
                            ((item.label == "View Report") && (this.state.initialScrollIndex === index)) &&
                            <TouchableOpacity style={styles.reportBtn} onPress={this.state.onPressViewReport}>
                                <Text style={styles.reportBtnText}>View Report</Text>
                            </TouchableOpacity>
                        }

                    </View>
                }
            </View>
        )
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevProps.initialScrollIndex !== this.props.initialScrollIndex) {

            this.ref.scrollToIndex({
                index: this.state.initialScrollIndex,
                animated: true,
                viewPosition: 0
            })
        }
    }


    render() {

        return (
            <View style={styles.container} onLayout={e => this.setState({ viewWidth: e.nativeEvent.layout.width })}>
                {
                    !this.state.isStarted &&
                    <View style={styles.startContainer} >
                        <TouchableOpacity style={styles.startbtn} onPress={() => {
                            this.setState({
                                isStarted: true,
                            })
                            this.state.onPressStart()
                        }}>
                            <Text style={styles.startText} >Tap To Start</Text>
                        </TouchableOpacity>
                    </View>
                }

                {
                    <FlatList
                        ref={ref => this.ref = ref}
                        initialScrollIndex={this.state.initialScrollIndex}
                        scrollEnabled={false}
                        data={this.state.features}
                        keyExtractor={(item, index) => index}
                        renderItem={this.renderContent}
                        horizontal
                        contentContainerStyle={{
                            flexGrow: 1,
                        }}
                        showsHorizontalScrollIndicator={false}
                        onScrollToIndexFailed={error => {
                            console.log("DynamicTestingContent Failed ", error);
                        }}
                        ItemSeparatorComponent={() => <View style={{ marginLeft: 10 }} />}
                        nestedScrollEnabled={true}
                    />
                }
            </View>
        )
    }
}
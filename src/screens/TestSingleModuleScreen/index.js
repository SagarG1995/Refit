import {Component} from 'react';
import ScreenParentContainer from '../../component/ScreenParentContainer';
import {
  TouchableOpacity,
  Text,
  SafeAreaView,
  BackHandler,
  View,
  Alert,
  Linking,
  NativeModules,
  NativeEventEmitter,
  AppState,
  DeviceEventEmitter,
} from 'react-native';
import {styles} from './style';
import FeatureIconComponent from '../../component/FeatureIconComponent';
import DynamicTestingContent from '../../component/DynamicTestingContent';
import {connect} from 'react-redux';
import CallDetectorManager from 'react-native-call-detection';
import {store} from '../../redux/store';
import KeyEvent from 'react-native-keyevent';
import BluetoothStateManager from 'react-native-bluetooth-state-manager';
import NetInfo from '@react-native-community/netinfo';
import {setFeaturesTestAction} from '../../redux/actions/featuresTestAction';
import AccelerometerService from '../../services/AccelerometerService';
import GyroscopeService from '../../services/GyroscopeService';
import GpsService from '../../services/GpsService';
import SimReaderService from '../../services/SimReaderService';
import BluetoothService from '../../services/BluetoothService';
import WifiService from '../../services/WifiService';
import ProximityService from '../../services/ProximityService';
import NetworkConnectivityService from '../../services/NetworkConnectivityService';
import FlashService from '../../services/FlashService';
import BiometricService from '../../services/BiometricService';
import SpeakerService from '../../services/SpeakerService';
import RecieverService from '../../services/RecieverService';
import HeadphoneService from '../../services/HeadphoneService';
import VibrationService from '../../services/VibrationService';
import LockScreenService from '../../services/LockScreenService';
import ScreenOrientationService from '../../services/ScreenOrientationService';
import CameraService from '../../services/CameraService';
import MicrophoneService from '../../services/MicrophoneService';
import PhysicalConditionService from '../../services/PhysicalConditionService';
import TouchScreenService from '../../services/TouchScreenService';
import BrightnessService from '../../services/BrightnessService';
import PixelService from '../../services/PixelService';
import PhysicalButtonService from '../../services/PhysicalButtonService';
import {alertWithButton} from '../../helper/alert';
const {LockDetection} = NativeModules;

class TestSingleModuleScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      appState: AppState.currentState,
      features: [],
      paramData: null,
      internet_connection_type: '',
      testingSimIndex: 0,
      callingState: false,
      currenFeatureIndex: 0,
      isMicTested: false,
      screenName: null,
    };
    this.wifiunsubscribe = null;
  }

  static getDerivedStateFromProps(props, state) {
    return {
      features: props.hasOwnProperty('features') ? props.features : [],
      paramData: props?.route?.params?.item ?? null,
      currenFeatureIndex: props?.route?.params?.item?.index ?? 0,
      isMicTested: props.route?.params?.isMicTested ?? false,
    };
  }

  componentDidMount() {
    this._checkBluetoothState();
    this.appStateSubscription = AppState.addEventListener(
      'change',
      nextAppState => {
        if (
          this.state.appState.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          this._checkTestingState();
          this._checkBluetoothState();
          this._checkInternetState();
        }
        this.setState({appState: nextAppState});
      },
    );

    this.props.navigation.addListener('focus', async () => {
      this._backHandler();
      this._startTest();
      this._checkScreenLockState();
      this._callDetectorHandler();
      this._checkMicTest();
      this._checkTestingState();
      this._checkInternetState();
    });
    this._backHandlerForBack();
    KeyEvent.onKeyDownListener(keyEvent => {
      switch (keyEvent.keyCode) {
        case 24:
          this._physicalButtonDetector('volUp');
          break;

        case 25:
          this._physicalButtonDetector('volDown');
          break;

        default:
          break;
      }
    });
    DeviceEventEmitter.addListener('ON_HOME_BUTTON_PRESSED', () => {
      this._physicalButtonDetector('homeBtn');
    });

    DeviceEventEmitter.addListener('ON_RECENT_APP_BUTTON_PRESSED', () => {
      this._physicalButtonDetector('overviewBtn');
    });
  }
  _checkBluetoothState = () => {
    const features = this.state.features;
    console.log('featuresIndex', this.state.currenFeatureIndex);
    if (features[this.state.currenFeatureIndex]?.label === 'Bluetooth') {
      BluetoothStateManager.onStateChange(bluetoothState => {
        if (bluetoothState === 'PoweredOn') {
          this._startTest();
        } else {
          alertWithButton('Oops!', 'Please turn on bluetooth.', [
            {
              text: 'Not Working',
              onPress: () => this._startTest('not_working'),
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: () => {
                BluetoothStateManager.openSettings()
                  .then(response => {})
                  .catch(error => {
                    reject(false);
                  });
              },
            },
          ]);
        }
      }, true);
    }
  };

  _backHandlerForBack = () => {
    if (this.state.paramData?.label === 'Physical Button') {
      BackHandler.addEventListener('hardwareBackPress', this.handleBacButton);
    }
  };

  _checkTestingState = () => {
    const features = this.state.features;

    if (
      features[this.state.currenFeatureIndex]?.label === 'Network Connectivity'
    ) {
      this._startTest();
    }
    if (features[this.state.currenFeatureIndex]?.label === 'Finger print') {
      this._startTest();
    }
    // if (features[_currentTestingItemIndex]?.label === "Touch Screen") {
    //   this._startTest('touch_screen')
    // }
    if (features[this.state.currenFeatureIndex]?.label === 'GPS') {
      this._startTest();
    }
    if (features[this.state.currenFeatureIndex]?.label === 'Digitizer') {
      setTimeout(() => {}, 1000);
    }
  };

  _callDetectorHandler = () => {
    this.callDetector = new CallDetectorManager(
      (event, phoneNumber) => {
        if (event === 'Connected') {
          console.log('call conneted');
          this.setState({
            callingState: true,
          });
        } else if (event === 'Dialing') {
          console.log('Dialing');
          this.setState({
            callingState: true,
          });
        } else if (event === 'Offhook') {
          console.log('Offhook');
          this.setState({
            callingState: true,
          });
        }
      },
      false,
      e => {
        this.setState({
          callingState: false,
        });
      },
      {
        title: 'Phone State Permission',
        message:
          'This app needs access to your phone state in order to react and/or to adapt to incoming calls.',
      },
    );
  };

  stopListenerTapped() {
    this.callDetector && this.callDetector.dispose();
  }

  handleBacButton = () => {
    this._physicalButtonDetector('backBtn');
    return true;
  };
  _physicalButtonDetector = async (action = null) => {
    const features = this.state.features;
    let _featureCollc = [...features];
    // const {_currentTestingItemIndex} = this.state;

    if (
      _featureCollc[this.state.currenFeatureIndex]?.label === 'Physical Button'
    ) {
      // VOLUMN BUTTONS
      if (action === 'volUp') {
        PhysicalButtonService._buttonState(
          this.state.currenFeatureIndex,
          'volUp',
        );
      }
      if (action === 'volDown') {
        PhysicalButtonService._buttonState(
          this.state.currenFeatureIndex,
          'volDown',
        );
      }

      // BACK BUTTONS
      if (action === 'backBtn')
        PhysicalButtonService._buttonState(
          this.state.currenFeatureIndex,
          'backBtn',
        );

      if (action === 'homeBtn')
        PhysicalButtonService._buttonState(
          this.state.currenFeatureIndex,
          'homeBtn',
        );

      if (action === 'overviewBtn')
        PhysicalButtonService._buttonState(
          this.state.currenFeatureIndex,
          'overviewBtn',
        );
    }
  };
  _backHandler = () => {
    if (this.state.paramData?.label === 'Physical Button') {
      null;
    } else {
      BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
    }
  };
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };
  // componentWillUnmount() {
  //   if (this.lockDetectionSuscription) {
  //     this.lockDetectionSuscription.remove(); // Always remove the listener to avoid memory leaks
  //   }
  //   BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress);
  // }

  componentWillUnmount() {
    if (this.lockDetectionSuscription) {
      this.lockDetectionSuscription.remove(); // Always remove the listener to avoid memory leaks
    }
    this.stopListenerTapped();
    this.appStateSubscription.remove();

    // if (this.volumeListener) {
    //   this.volumeListener.remove();
    // }

    if (this.wifiunsubscribe) {
      this.wifiunsubscribe();
    }

    BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress);
  }

  _checkMicTest = () => {
    if (this.state.paramData?.label === 'Microphone') {
      if (this.state.isMicTested) {
        this._startTest('mic');
      }
    }
  };

  _checkInternetState = async () => {
    if (this.state.paramData?.label === 'WiFi') {
      this.wifiunsubscribe = NetInfo.addEventListener(state => {
        if (state.isConnected && state.type === 'wifi') {
          this.setState(
            {
              internet_connection_type: 'wifi',
            },
            () => {
              const features = this.state.features;
              let _featureCollc = [...features];

              if (
                _featureCollc[this.state.currenFeatureIndex]?.label === 'WiFi'
              ) {
                this._startTest();
              }
            },
          );
        }
      });
    }
  };

  _startTest = async (status = true) => {
    if (this.state.paramData?.label === 'Accelerometer') {
      await AccelerometerService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Gyroscope') {
      await GyroscopeService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'GPS') {
      await GpsService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Sim Reader') {
      await SimReaderService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Bluetooth') {
      await BluetoothService._getData(this.state.currenFeatureIndex, status);
    }
    if (this.state.paramData?.label === 'WiFi') {
      await WifiService._getData(
        this.state.currenFeatureIndex,
        this.state.internet_connection_type,
      );
    }
    if (this.state.paramData?.label === 'Proximity') {
      await ProximityService._getData(this.state.currenFeatureIndex);
    }

    if (this.state.paramData?.label === 'Flash') {
      await FlashService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Finger print') {
      await BiometricService._getData(this.state.currenFeatureIndex, 'finger');
    }
    if (this.state.paramData?.label === 'Speaker') {
      await SpeakerService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Receiver') {
      await RecieverService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Earphone') {
      await HeadphoneService._getData(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Vibration') {
      await VibrationService._startVibraion(this.state.currenFeatureIndex);
    }
    if (this.state.paramData?.label === 'Rotation') {
      await ScreenOrientationService._getData(
        this.state.currenFeatureIndex,
        'single_test_screen',
      );
    }
    if (this.state.paramData?.label === 'Microphone') {
      if (status === 'mic') {
        await MicrophoneService._getData(this.state.currenFeatureIndex, status);
      }
    }
    if (this.state.paramData?.label === 'Physical Condition') {
      if (typeof status === 'object') {
        await PhysicalConditionService._getData(
          this.state.currenFeatureIndex,
          status,
        );
      }
    }
    if (this.state.paramData?.label === 'Network Connectivity') {
      alert(2);
      await NetworkConnectivityService._getData(
        this.state.currenFeatureIndex,
        this.state.testingSimIndex,
        this.state.callingState,
      );
    }
  };
  _checkScreenLockState = () => {
    const LockDetectionEmitter = new NativeEventEmitter(LockDetection); // Create instance of EventEmitter
    this.lockDetectionSuscription = LockDetectionEmitter.addListener(
      // and add the listener
      'LockStatusChange',
      newStatus => {
        if (newStatus.newStatus === 'UNLOCKED') {
          const features = this.state.features;
          // let _featureCollc = [...features];

          if (this.state.paramData?.label === 'Screen Lock') {
            this.lockDetectionSuscription.remove();
            LockScreenService._getData(true, this.state.currenFeatureIndex);
          }
        }
      },
    );
  };

  onSubmit = () => {
    this.props.navigation.navigate('Report', {reload: true});
  };

  reportCamraStatus = async response => {
    if (response !== 'submit') {
      await CameraService.updateOption(response, this.state.currenFeatureIndex);
    } else {
      await CameraService._getData(this.state.currenFeatureIndex);
    }
  };

  onPressMicTestStart = () => {
    this.props.navigation.navigate('MicTestScreen', {
      index: this.state.currenFeatureIndex,
    });
  };
  onStartCheckDigitizer = () => {
    this.props.navigation.navigate('DrawCanvas', {
      index: this.state.currenFeatureIndex,
    });
  };
  onPhysicalConditionSubmit = obj => {
    this._startTest(obj);
  };
  onStartCheckTouchScreen = () => {
    this.props.navigation.navigate('Touch', {
      index: this.state.currenFeatureIndex,
    });
  };
  onTouchFeedback = async response_index => {
    await TouchScreenService._getData(
      this.state.currenFeatureIndex,
      response_index,
    );
  };
  onAdjustBrightness = v => {
    BrightnessService.adjustBrightness(v);
  };
  onSubmitBrightnessStatus = async status => {
    // const {_currentTestingItemIndex} = this.state;
    await BrightnessService._getData(this.state.currenFeatureIndex, status);
  };
  onPixelFeedback = async (index = null) => {
    if (index === null) {
      this.props.navigation.navigate('Rotate', {
        pixelTest: true,
        screenName: 'single_test_screen',
        index: this.state.currenFeatureIndex,
      });
    } else {
      await PixelService._getData(this.state.currenFeatureIndex, index);
    }
  };
  submitPhysicalButtonResult = async () => {
    await PhysicalButtonService._getData(this.state.currenFeatureIndex);
  };
  onPressVibrationStatus = async number => {
    await VibrationService._getData(this.state.currenFeatureIndex, number);
  };
  // _onPixelLoad = async () => {
  //   if (this.state.paramData?.label === 'Pixel') {
  //     const featuresData = this.state.features.map(item => {
  //       if (item?.isTested) {
  //         return {...item, isTested: false};
  //       }
  //       return item;
  //     });
  //     store.dispatch(setFeaturesTestAction(featuresData));
  //   }
  // };
  onCheckNetwork = async sim_index => {
    console.log('sim_indexData', sim_index);
    this.setState(
      {
        testingSimIndex: sim_index,
        callingState: false,
      },
      () => Linking.openURL(`tel:${198}`),
    );
  };
  render() {
    // console.log('ggggg', JSON.stringify(this.state.features));
    // console.log('paramdatatat', JSON.stringify(this.state.paramData));
    return (
      <SafeAreaView style={styles.container}>
        <ScreenParentContainer>
          <View style={styles.featuresIcon}>
            <FeatureIconComponent
              features={[this.state.features[this.state.currenFeatureIndex]]}
            />
          </View>
          <View style={{flex: 1}}>
            {/* <Text style={{color: '#000'}}>
              {JSON.stringify(
                this.state.features[this.state.currenFeatureIndex],
              )}
            </Text> */}
            <DynamicTestingContent
              // initialScrollIndex={this.state.currenFeatureIndex}
              features={[this.state.features[this.state.currenFeatureIndex]]}
              showStartModal={false}
              reportCamraStatus={this.reportCamraStatus}
              onCheckNetwork={sim => this.onCheckNetwork(sim)}
              onPressMicTestStart={this.onPressMicTestStart}
              onStartCheckDigitizer={this.onStartCheckDigitizer}
              onPhysicalConditionSubmit={this.onPhysicalConditionSubmit}
              onStartCheckTouchScreen={this.onStartCheckTouchScreen}
              onTouchFeedback={this.onTouchFeedback}
              onAdjustBrightness={this.onAdjustBrightness}
              onSubmitBrightnessStatus={this.onSubmitBrightnessStatus}
              onPixelFeedback={this.onPixelFeedback}
              submitPhysicalButtonResult={this.submitPhysicalButtonResult}
              onPressVibrationStatus={this.onPressVibrationStatus}
              paramValue={this.state.paramData}
            />
          </View>
        </ScreenParentContainer>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => this.onSubmit()}>
          <Text style={styles.submitTxt}>Submit</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }
}
const mapStateToProps = state => ({
  features: state.testFeaturesReducer.features,
});

const mapDispatchToProps = dispatch => ({
  setFeaturesTestAction: data => dispatch(setFeaturesTestAction(data)),
});

const connectComponent = connect(mapStateToProps, mapDispatchToProps);
export default connectComponent(TestSingleModuleScreen);

import {
  NativeEventEmitter,
  NativeModules,
  Text,
  Linking,
  TouchableOpacity,
  View,
  AppState,
  BackHandler,
  DeviceEventEmitter,
  Alert,
} from 'react-native';
import React, {Component} from 'react';
import ScreenParentContainer from '../../component/ScreenParentContainer';
import PermissionsContainer from '../../component/PermissionsContainer';
import {connect} from 'react-redux';
import FeatureIconComponent from '../../component/FeatureIconComponent';
import {styles} from './style';
import {
  resetTestAction,
  setFeaturesTestAction,
} from '../../redux/actions/featuresTestAction';
import DynamicTestingContent from '../../component/DynamicTestingContent';
import BluetoothStateManager from 'react-native-bluetooth-state-manager';
import NetInfo from '@react-native-community/netinfo';
import AccelerometerService from '../../services/AccelerometerService';
import GyroscopeService from '../../services/GyroscopeService';
import SimReaderService from '../../services/SimReaderService';
import BluetoothService from '../../services/BluetoothService';
import WifiService from '../../services/WifiService';
import ProximityService from '../../services/ProximityService';
import CameraService from '../../services/CameraService';
import LockScreenService from '../../services/LockScreenService';
import NetworkConnectivityService from '../../services/NetworkConnectivityService';
import CallDetectorManager from 'react-native-call-detection';
import ScreenOrientationService from '../../services/ScreenOrientationService';
import FlashService from '../../services/FlashService';
import BiometricService from '../../services/BiometricService';
import SpeakerService from '../../services/SpeakerService';
import RecieverService from '../../services/RecieverService';
import HeadphoneService from '../../services/HeadphoneService';
import VibrationService from '../../services/VibrationService';
import MicrophoneService from '../../services/MicrophoneService';
import {requestAllPermission} from '../../permissions/requestAllPermission';
import PixelService from '../../services/PixelService';
import PhysicalConditionService from '../../services/PhysicalConditionService';
import PhysicalButtonService from '../../services/PhysicalButtonService';
import {setCurrentTestIndexAction} from '../../redux/actions/featuresTestAction';
import KeyEvent from 'react-native-keyevent';
import TouchScreenService from '../../services/TouchScreenService';
import GpsService from '../../services/GpsService';
import {alertWithButton} from '../../helper/alert';
import NFSService from '../../services/NFSService';
import BrightnessService from '../../services/BrightnessService';
import colors from '../../utils/colors';
import ResetTestService from '../../services/ResetTestService';
// import { featuresObj } from '../../utils/constants'
const GLOBAL_CONST = require('../../utils/constants');

const {LockDetection} = NativeModules;

class TestMobileScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      appState: AppState.currentState,
      isAllPermissionGranted: false,
      permissions: [],
      features: [],
      internet_connection_type: '',
      _currentTestingItemIndex: 0,
      testingSimIndex: 0,
      callingState: false,
    };

    this.timeOutID = null;
    this.wifiunsubscribe = null;
    this.backPressSubscriptions = new Set();
  }

  static getDerivedStateFromProps(props, state) {
    // console.log('props.currentTestingItemIndex', props.currentTestingItemIndex);
    return {
      permissions: props.hasOwnProperty('permissions') ? props.permissions : [],
      features: props.hasOwnProperty('features') ? props.features : [],
      _currentTestingItemIndex: props.hasOwnProperty('currentTestingItemIndex')
        ? props.currentTestingItemIndex
        : 0,
    };
  }

  componentDidMount() {
    // this._checkBluetoothState();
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

    this.appStateSubscription = AppState.addEventListener(
      'change',
      nextAppState => {
        if (
          this.state.appState.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          this._checkInternetState();
          this._checkTestingState();
          this._checkBluetoothState();
        }
        this.setState({appState: nextAppState});
      },
    );

    this.props.navigation.addListener('focus', async () => {
      this._backHandler();
      this._checkInternetState();
      this._checkScreenLockState();
      this._callDetectorHandler();
      this._physicalButtonDetector();
      this._checkMicTest();
      this._checkTestingState();
    });

    this.props.navigation.addListener('blur', () => {
      this.setState({
        // isAllPermissionGranted: false
      });
    });
  }

  componentWillUnmount() {
    if (this.lockDetectionSuscription) {
      this.lockDetectionSuscription.remove(); // Always remove the listener to avoid memory leaks
    }
    this.stopListenerTapped();
    this.appStateSubscription.remove();

    if (this.volumeListener) {
      this.volumeListener.remove();
    }

    if (this.wifiunsubscribe) {
      this.wifiunsubscribe();
    }

    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButton);
  }

  _checkMicTest = () => {
    const features = this.state.features;
    let _featureCollc = [...features];
    const {_currentTestingItemIndex} = this.state;

    if (_featureCollc[_currentTestingItemIndex]?.label === 'Microphone') {
      this._startTest(null);
    }
  };

  _physicalButtonDetector = async (action = null) => {
    // console.log(action);
    const features = this.state.features;
    let _featureCollc = [...features];
    const {_currentTestingItemIndex} = this.state;

    if (_featureCollc[_currentTestingItemIndex]?.label === 'Physical Button') {
      // VOLUMN BUTTONS
      if (action === 'volUp') {
        PhysicalButtonService._buttonState(_currentTestingItemIndex, 'volUp');
      }
      if (action === 'volDown') {
        PhysicalButtonService._buttonState(_currentTestingItemIndex, 'volDown');
      }

      // BACK BUTTONS
      if (action === 'backBtn')
        PhysicalButtonService._buttonState(_currentTestingItemIndex, 'backBtn');

      if (action === 'homeBtn')
        PhysicalButtonService._buttonState(_currentTestingItemIndex, 'homeBtn');

      if (action === 'overviewBtn')
        PhysicalButtonService._buttonState(
          _currentTestingItemIndex,
          'overviewBtn',
        );
    }
  };

  _backHandler = () => {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButton);
  };

  handleBackButton = () => {
    this._physicalButtonDetector('backBtn');
    return true;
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

  _checkTestingState = () => {
    const features = this.state.features;
    const {_currentTestingItemIndex} = this.state;

    if (features[_currentTestingItemIndex]?.label === 'Network Connectivity') {
      // if (this.state.callingState === true) {
      this._startTest();
      // }
      // else {
      //   this._startTest(false)
      // }
    }
    if (features[_currentTestingItemIndex]?.label === 'Finger print') {
      this._startTest();
    }
    // if (features[_currentTestingItemIndex]?.label === "Touch Screen") {
    //   this._startTest('touch_screen')
    // }
    if (features[_currentTestingItemIndex]?.label === 'GPS') {
      this._startTest();
    }
    if (features[_currentTestingItemIndex]?.label === 'Digitizer') {
      setTimeout(() => {
        this._moveTest('__next');
      }, 1000);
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
          let _featureCollc = [...features];
          const {_currentTestingItemIndex} = this.state;
          if (
            _featureCollc[_currentTestingItemIndex]?.label === 'Screen Lock'
          ) {
            this.lockDetectionSuscription.remove();
            LockScreenService._getData(true, _currentTestingItemIndex);
            this._moveTest('__next');
          }
        }
      },
    );
  };

  _checkInternetState = () => {
    // Alert.alert('hello');
    this.wifiunsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected && state.type === 'wifi') {
        this.setState(
          {
            internet_connection_type: 'wifi',
          },
          () => {
            const features = this.state.features;
            let _featureCollc = [...features];
            const {_currentTestingItemIndex} = this.state;

            if (_featureCollc[_currentTestingItemIndex]?.label === 'WiFi') {
              this._startTest();
            }
          },
        );
      }
    });
  };

  _checkBluetoothState = () => {
    const features = this.state.features;
    // console.log('featuresData', JSON.stringify(features));
    const {_currentTestingItemIndex} = this.state;

    console.log('_currentTestingItemIndex12val', _currentTestingItemIndex);
    console.log(features[_currentTestingItemIndex]?.label === 'Bluetooth');

    if (features[_currentTestingItemIndex]?.label === 'Bluetooth') {
     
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

  _startTest = async (status = true, activity = '') => {
    const features = this.state.features;
    let _featureCollc = [...features];
    const {_currentTestingItemIndex} = this.state;

    if (_featureCollc[_currentTestingItemIndex]?.label === 'Accelerometer') {
      await AccelerometerService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Gyroscope') {
      await GyroscopeService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'GPS') {
      const res = await GpsService._getData(_currentTestingItemIndex);
      console.log('gps res ', res);
      if (res) {
        this._moveTest('__next');
      }
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Sim Reader') {
      // console.log('Sim ReaderIndex', _currentTestingItemIndex);
      await SimReaderService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Bluetooth') {
      // console.log('BluetoothIndex123', _currentTestingItemIndex);
      await BluetoothService._getData(_currentTestingItemIndex, status);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'WiFi') {
      await WifiService._getData(
        _currentTestingItemIndex,
        this.state.internet_connection_type,
      );
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Proximity') {
      await ProximityService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (
      _featureCollc[_currentTestingItemIndex]?.label === 'Network Connectivity'
    ) {
      const res = await NetworkConnectivityService._getData(
        _currentTestingItemIndex,
        this.state.testingSimIndex,
        this.state.callingState,
      );
      if (res) {
        this._moveTest('__next');
      }
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Rotation') {
      await ScreenOrientationService._getData(_currentTestingItemIndex);
      setTimeout(() => {
        this._moveTest('__next');
      }, 1000);
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Flash') {
      await FlashService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Finger print') {
      await BiometricService._getData(_currentTestingItemIndex, 'finger');
      this._moveTest('__next');
    }
    // if (_featureCollc[_currentTestingItemIndex]?.label === "Face ID") {
    //   await BiometricService._getData(_currentTestingItemIndex, "face")
    //   // this._moveTest("__next")
    // }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Speaker') {
      await SpeakerService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Receiver') {
      await RecieverService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Earphone') {
      await HeadphoneService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Vibration') {
      await VibrationService._startVibraion(_currentTestingItemIndex);
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'Microphone') {
      if (status === null) {
        await MicrophoneService._getData(_currentTestingItemIndex, status);
        this._moveTest('__next');
      }
    }
    if (_featureCollc[_currentTestingItemIndex]?.label === 'NFC') {
      await NFSService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
    if (
      _featureCollc[_currentTestingItemIndex]?.label === 'Physical Condition'
    ) {
      if (typeof status === 'object') {
        await PhysicalConditionService._getData(
          _currentTestingItemIndex,
          status,
        );
        this._moveTest('__next');
      }
    }
  };

  reportCamraStatus = async response => {
    console.log(response);
    const {_currentTestingItemIndex} = this.state;
    if (response !== 'submit') {
      await CameraService.updateOption(response, _currentTestingItemIndex);
    } else {
      await CameraService._getData(_currentTestingItemIndex);
      this._moveTest('__next');
    }
  };

  onCheckNetwork = async sim_index => {
    this.setState(
      {
        testingSimIndex: sim_index,
        callingState: false,
      },
      () => Linking.openURL(`tel:${198}`),
    );
  };

  onPressTorch = () => {
    this._startTest();
  };

  onPressVibrationStatus = async number => {
    const {_currentTestingItemIndex} = this.state;
    await VibrationService._getData(_currentTestingItemIndex, number);
    this._moveTest('__next');
  };

  onPressMicTestStart = () => {
    this.props.navigation.navigate('MicTestScreen');
  };

  submitPhysicalButtonResult = async () => {
    await PhysicalButtonService._getData(this.state._currentTestingItemIndex);
    this._moveTest('__next');
  };

  onPixelFeedback = async (index = null) => {
    const {_currentTestingItemIndex} = this.state;
    if (index === null) {
      this.props.navigation.navigate('Rotate', {
        pixelTest: true,
        // screenName: screenName,
        screenName: null,
        index: _currentTestingItemIndex,
      });
    } else {
      await PixelService._getData(_currentTestingItemIndex, index);
      this._moveTest('__next');
    }
  };

  onPhysicalConditionSubmit = obj => {
    this._startTest(obj);
  };

  onPressViewReport = () => {
    this.setState({
      isAllPermissionGranted: false,
    });
    this.props.setCurrentTestIndexAction(0);
    this.props.navigation.navigate('Report');
  };

  onStartCheckTouchScreen = () => {
    this.props.navigation.navigate('Touch');
  };

  onTouchFeedback = async response_index => {
    const {_currentTestingItemIndex} = this.state;
    await TouchScreenService._getData(_currentTestingItemIndex, response_index);
    this._moveTest('__next');
  };

  onAdjustBrightness = v => {
    BrightnessService.adjustBrightness(v);
  };

  onSubmitBrightnessStatus = async status => {
    const {_currentTestingItemIndex} = this.state;
    await BrightnessService._getData(_currentTestingItemIndex, status);
    this._moveTest('__next');
  };

  onStartCheckDigitizer = () => {
    this.props.navigation.navigate('DrawCanvas');
  };

  onPressProceed = async () => {
    // this.onPressViewReport();
    // return;
    const {permissions} = this.state;
    const filter_permission = permissions.filter(
      item => item.isGranted === false,
    );

    if (filter_permission.length !== 0) {
      requestAllPermission();
    } else {
      this.setState({
        isAllPermissionGranted: true,
      });
    }
  };

  _moveTest = async direction => {
    const {features, _currentTestingItemIndex} = this.state;
    const _featureCollc = [...features];

    if (direction === '__back') {
      if (this.timeOutID) {
        clearTimeout(this.timeOutID);
      }

      if (_currentTestingItemIndex !== 0) {
        _featureCollc[_currentTestingItemIndex].isOk = null;
        _featureCollc[_currentTestingItemIndex - 1].isOk = null;

        //mic
        if (_featureCollc[_currentTestingItemIndex].label == 'Microphone') {
          _featureCollc[_currentTestingItemIndex].mic1Tested = false;
          _featureCollc[_currentTestingItemIndex].mic2Tested = false;
        } else if (
          _featureCollc[_currentTestingItemIndex - 1].label == 'Microphone'
        ) {
          _featureCollc[_currentTestingItemIndex - 1].mic1Tested = false;
          _featureCollc[_currentTestingItemIndex - 1].mic2Tested = false;
        }

        //Vibration
        if (_featureCollc[_currentTestingItemIndex].label == 'Vibration') {
          _featureCollc[_currentTestingItemIndex].totalVibrated = 0;
        } else if (
          _featureCollc[_currentTestingItemIndex - 1].label == 'Vibration'
        ) {
          _featureCollc[_currentTestingItemIndex - 1].totalVibrated = 0;
        }

        //Network Connectivity
        if (
          _featureCollc[_currentTestingItemIndex].label ==
          'Network Connectivity'
        ) {
          _featureCollc[_currentTestingItemIndex].sim1Connection = null;
          _featureCollc[_currentTestingItemIndex].sim2Connection = null;
          this.setState({
            callingState: false,
            testingSimIndex: 0,
          });
        } else if (
          _featureCollc[_currentTestingItemIndex - 1].label ==
          'Network Connectivity'
        ) {
          _featureCollc[_currentTestingItemIndex - 1].sim1Connection = null;
          _featureCollc[_currentTestingItemIndex - 1].sim2Connection = null;
          this.setState({
            callingState: false,
            testingSimIndex: 0,
          });
        }

        //Touch Screen
        if (_featureCollc[_currentTestingItemIndex].label == 'Touch Screen') {
          _featureCollc[_currentTestingItemIndex].box_filled = 0;
        } else if (
          _featureCollc[_currentTestingItemIndex - 1].label == 'Touch Screen'
        ) {
          _featureCollc[_currentTestingItemIndex - 1].box_filled = 0;
        }

        //Pixel
        if (_featureCollc[_currentTestingItemIndex].label == 'Pixel') {
          _featureCollc[_currentTestingItemIndex].isTested = false;
        } else if (
          _featureCollc[_currentTestingItemIndex - 1].label == 'Pixel'
        ) {
          _featureCollc[_currentTestingItemIndex - 1].isTested = false;
        }

        //Physical Button
        if (
          _featureCollc[_currentTestingItemIndex].label == 'Physical Button'
        ) {
          _featureCollc[_currentTestingItemIndex].volUp = null;
          _featureCollc[_currentTestingItemIndex].volDown = null;
          _featureCollc[_currentTestingItemIndex].backBtn = null;
          _featureCollc[_currentTestingItemIndex].homeBtn = null;
        } else if (
          _featureCollc[_currentTestingItemIndex - 1].label == 'Physical Button'
        ) {
          _featureCollc[_currentTestingItemIndex - 1].volUp = null;
          _featureCollc[_currentTestingItemIndex - 1].volDown = null;
          _featureCollc[_currentTestingItemIndex - 1].backBtn = null;
          _featureCollc[_currentTestingItemIndex - 1].homeBtn = null;
        }

        await this.props.setFeaturesTestAction(_featureCollc);
        this.props.setCurrentTestIndexAction(_currentTestingItemIndex - 1);
      }
    }

    if (direction === '__next') {
      if (this.timeOutID) {
        clearTimeout(this.timeOutID);
      }
      this.timeOutID = setTimeout(() => {
        this.props.setCurrentTestIndexAction(_currentTestingItemIndex + 1);
      }, 1500);
    }
  };

  _onSkip = () => {
    const features = this.state.features;
    let _featureCollc = [...features];
    const {_currentTestingItemIndex} = this.state;

    if (_currentTestingItemIndex !== _featureCollc.length - 1) {
      _featureCollc[_currentTestingItemIndex].isOk = false;

      //mic
      if (_featureCollc[_currentTestingItemIndex].label == 'Microphone') {
        _featureCollc[_currentTestingItemIndex].mic1Tested = false;
        _featureCollc[_currentTestingItemIndex].mic2Tested = false;
      }

      //Vibration
      if (_featureCollc[_currentTestingItemIndex].label == 'Vibration') {
        _featureCollc[_currentTestingItemIndex].totalVibrated = 0;
      }

      //Network Connectivity
      if (
        _featureCollc[_currentTestingItemIndex].label == 'Network Connectivity'
      ) {
        _featureCollc[_currentTestingItemIndex].sim1Connection = null;
        _featureCollc[_currentTestingItemIndex].sim2Connection = null;
      }

      //Touch Screen
      if (_featureCollc[_currentTestingItemIndex].label == 'Touch Screen') {
        _featureCollc[_currentTestingItemIndex].box_filled = 0;
      }

      //pixel
      if (_featureCollc[_currentTestingItemIndex].label == 'Pixel') {
        _featureCollc[_currentTestingItemIndex].isTested = false;
      }

      this.props.setFeaturesTestAction(_featureCollc);
      this.props.setCurrentTestIndexAction(+_currentTestingItemIndex + 1);
    }
  };

  componentDidUpdate(prevProps, prevState) {
    if (
      prevProps.currentTestingItemIndex !==
        this.props.currentTestingItemIndex &&
      this.props.currentTestingItemIndex !== 0
    ) {
      console.log(
        'componentDidUpdate ===> ',
        this.props.currentTestingItemIndex,
      );      
      this._startTest();
    }
  }

  render() {
    // const features = this.state.features;
    // // console.log('featuresIndex', this.state._currentTestingItemIndex);
    // if (features[this.state._currentTestingItemIndex]?.label === 'Bluetooth') {
    //   // Alert.alert('hello blurtooth');
    //   this._checkBluetoothState();
    // }
    return (
      <ScreenParentContainer>
        {!this.state.isAllPermissionGranted ? (
          <PermissionsContainer
            permissions={this.state.permissions}
            onPressProceed={this.onPressProceed}
          />
        ) : (
          <>
            <View style={styles.iconListContainer}>
              <FeatureIconComponent
                features={this.state.features}
                initialScrollIndex={this.state._currentTestingItemIndex}
              />
            </View>
            <View style={{flex: 1}}>
              <DynamicTestingContent
                features={this.state.features}
                initialScrollIndex={this.state._currentTestingItemIndex}
                onPressStart={this._startTest}
                reportCamraStatus={this.reportCamraStatus}
                onCheckNetwork={sim => this.onCheckNetwork(sim)}
                onPressTorch={this.onPressTorch}
                onPressVibrationStatus={this.onPressVibrationStatus}
                onPressMicTestStart={this.onPressMicTestStart}
                onPixelFeedback={this.onPixelFeedback}
                onPhysicalConditionSubmit={this.onPhysicalConditionSubmit}
                submitPhysicalButtonResult={this.submitPhysicalButtonResult}
                onPressViewReport={this.onPressViewReport}
                onStartCheckTouchScreen={this.onStartCheckTouchScreen}
                onTouchFeedback={this.onTouchFeedback}
                onAdjustBrightness={this.onAdjustBrightness}
                onSubmitBrightnessStatus={this.onSubmitBrightnessStatus}
                onStartCheckDigitizer={this.onStartCheckDigitizer}
                onSkip={this._onSkip}
              />
            </View>

            {this.state._currentTestingItemIndex !==
              this.state.features.length - 1 && (
              <View style={[styles.footerButtonContainer, styles.row]}>
                {this.state._currentTestingItemIndex !== 0 && (
                  <TouchableOpacity
                    style={styles.footerBtn}
                    onPress={() => this._moveTest('__back')}>
                    <Text style={styles.footerBtnText}>Back</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={[styles.footerBtn, {backgroundColor: colors.red2}]}
                  onPress={this._onSkip}>
                  <Text style={[styles.footerBtnText, {color: colors.white}]}>
                    Skip
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </ScreenParentContainer>
    );
  }
}

const mapStateToProps = state => ({
  permissions: state.permissionsReducer.permissions,
  features: state.testFeaturesReducer.features,
  currentTestingItemIndex: state.testFeaturesReducer.currentTestingItemIndex,
});

const mapDispatchToProps = dispatch => ({
  setFeaturesTestAction: data => dispatch(setFeaturesTestAction(data)),
  setCurrentTestIndexAction: data => dispatch(setCurrentTestIndexAction(data)),
  timeOutIDAction: data => dispatch(timeOutIDAction(data)),
});

const connectComponent = connect(mapStateToProps, mapDispatchToProps);
export default connectComponent(TestMobileScreen);

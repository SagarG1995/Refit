import {Text, View, Image, NativeModules} from 'react-native';
import React, {PureComponent} from 'react';
import {styles} from './style';
import {images} from '../../utils/variables';
import {store} from '../../redux/store';
import {
  setCurrentTestIndexAction,
  setFeaturesTestAction,
} from '../../redux/actions/featuresTestAction';

const {ProximityModule} = NativeModules;

export default class ProximitySensorStatus extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      status: false,
      second: 1,
      sensorReadTimeLapse: 0,
      params: null,
    };

    this._timer = null;
  }

  _startTimer = () => {
    const features = store.getState().testFeaturesReducer.features;
    let _featuresCollec = [...features];
    console.log('_featuresCollec', JSON.stringify(_featuresCollec));
    let currentTestingItemIndex = 0;
    if (this.state.params) {
      currentTestingItemIndex = this.state.params?.index;
    } else {
      currentTestingItemIndex =
        store.getState().testFeaturesReducer.currentTestingItemIndex;
      // console.log('currentTestingItemIndexdadad', currentTestingItemIndex);
    }
    // const currentTestingItemIndex =
    //   store.getState().testFeaturesReducer.currentTestingItemIndex;
    this.setState({
      sensorReadTimeLapse:
        _featuresCollec[currentTestingItemIndex].sensorReadTimeLapse,
    });
    this._timer = setInterval(() => {
      if (
        this.state.second ===
        _featuresCollec[currentTestingItemIndex].sensorReadTimeLapse
      ) {
        this._stopTimer();
        ProximityModule.stopListening();

        _featuresCollec[currentTestingItemIndex].isOk = false;
        _featuresCollec[currentTestingItemIndex].sensorFound = false;
        _featuresCollec[currentTestingItemIndex].sensorReadTimer =
          _featuresCollec[currentTestingItemIndex].sensorReadTimeLapse;
        store.dispatch(setFeaturesTestAction(_featuresCollec));
        setTimeout(() => {
          store.dispatch(
            setCurrentTestIndexAction(currentTestingItemIndex + 1),
          );
        }, 500);
      } else {
        if (_featuresCollec[currentTestingItemIndex].isOK === false) {
          this._stopTimer();
          ProximityModule.stopListening();
          return;
        }

        this.setState(
          {
            second: this.state.second + 1,
          },
          () => {
            _featuresCollec[currentTestingItemIndex].sensorReadTimer += 1;
            store.dispatch(setFeaturesTestAction(_featuresCollec));
          },
        );
      }
    }, 1000);
  };

  _stopTimer = () => {
    this.setState({
      second: 0,
    });
    clearInterval(this._timer);
  };

  static getDerivedStateFromProps(props, state) {
    // console.log('propsData', props.paramData.index);
    return {
      status: props.hasOwnProperty('status') ? props.status : false,
      params: props.hasOwnProperty('paramData') ? props.paramData : null,
    };
  }

  componentDidMount() {
    this._startTimer();
  }

  componentWillUnmount() {
    this._stopTimer();
  }

  render() {
    // console.log('statusData', this.state.status);
    // console.log('totalSec', this.state.sensorReadTimeLapse);
    return (
      <View style={styles.container}>
        <Image
          source={images.phone_near_ear}
          resizeMode="contain"
          style={styles.image}
        />
        {this.state.second !== 0 && (
          <Text style={styles.title}>
            {this.state.second} / {this.state.sensorReadTimeLapse} Sec.
          </Text>
        )}
        <Text style={styles.title}>Please place the phone near to ear.</Text>
      </View>
    );
  }
}

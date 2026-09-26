import {
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  PixelColor,
} from 'react-native';
import React, {Component} from 'react';
import {styles} from './style';
import Orientation from 'react-native-orientation';
import {store} from '../../redux/store';
import {setFeaturesTestAction} from '../../redux/actions/featuresTestAction';

const {width, height} = Dimensions.get('window');

export default class RotateScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      shouldRotate: false,
      pixelTest: false,
      backgroundColor: 'red',
      colorChanged: 0,
      screenName: null,
      currentIndex: null,
    };
  }

  static getDerivedStateFromProps(props, state) {
    console.log('rotateProps1', JSON.stringify(props));
    return {
      shouldRotate: props.route.params?.shouldRotate
        ? props.route.params?.shouldRotate
        : false,
      pixelTest: props.route.params?.pixelTest
        ? props.route.params?.pixelTest
        : false,
      screenName: props.route.params?.screenName ?? null,
      currentIndex: props.route.params?.index ?? null,
    };
  }

  componentDidMount() {
    if (this.state.shouldRotate) {
      Orientation.lockToLandscapeLeft();
      setTimeout(() => {
        this._changeOrientation();
      }, 100);
    }
  }

  _changeOrientation = () => {
    Orientation.lockToPortrait();
    setTimeout(() => {
      // console.log(this.state.screenName);
      if (this.state.screenName === 'single_test_screen') {
        this.props.navigation.navigate('TestSingleModuleScreen', {
          item: {index: this.state.currentIndex},
        });
      } else {
        this.props.navigation.navigate('TestMobile');
      }
    }, 1000);
  };

  ontap = () => {
    const {backgroundColor} = this.state;
    this.setState(
      {
        backgroundColor: backgroundColor === 'red' ? 'green' : 'blue',
      },
      () => {
        if (backgroundColor === 'blue') {
          const features = store.getState().testFeaturesReducer.features;
          let _featuresCollec = [...features];
          console.log('_featuresCollecData', JSON.stringify(_featuresCollec));
          const currentTestingItemIndex =
            store.getState().testFeaturesReducer.currentTestingItemIndex;
          console.log('currentTestingItemIndexVal', currentTestingItemIndex);
          if (this.state.currentIndex) {
            _featuresCollec[this.state.currentIndex].isTested = true;
          } else {
            _featuresCollec[currentTestingItemIndex].isTested = true;
          }
          store.dispatch(setFeaturesTestAction(_featuresCollec));
          setTimeout(() => {
            if (this.state.screenName === 'single_test_screen') {
              this.props.navigation.navigate('TestSingleModuleScreen', {
                item: {index: this.state.currentIndex},
              });
            } else {
              this.props.navigation.navigate('TestMobile');
            }
          }, 100);
        }
      },
    );
  };

  render() {
    console.log('currentIndex', this.state.currentIndex);
    return (
      <View style={styles.container}>
        {this.state.shouldRotate && (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text style={styles.heading}>Please wait....</Text>
          </View>
        )}
        {this.state.pixelTest && (
          <TouchableOpacity
            activeOpacity={1}
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: this.state.backgroundColor,
            }}
            onPress={this.ontap}>
            <Text style={styles.heading}>Tap to check...</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }
}

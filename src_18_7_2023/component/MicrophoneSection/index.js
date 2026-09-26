import {Text, View, TouchableOpacity} from 'react-native';
import React, {PureComponent} from 'react';
import {styles} from './styles';

export default class MicrophoneSection extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      testItem: null,
      onPressMicTestStart: undefined,
      tapIndex: 0,
    };
  }

  static getDerivedStateFromProps(props, state) {
    // console.log('propsddfdf', JSON.stringify(props));
    return {
      testItem: props.hasOwnProperty('item') ? props.item : null,
      onPressMicTestStart: props.hasOwnProperty('onPressMicTestStart')
        ? props.onPressMicTestStart
        : undefined,
    };
  }

  render() {
    return (
      <View style={styles.container}>
        {this.state.testItem?.mic1Tested === false &&
          this.state.testItem?.mic2Tested === false && (
            <TouchableOpacity
              style={styles.startBtn}
              onPress={this.state.onPressMicTestStart}>
              <Text style={styles.btnText}>Start Now</Text>
            </TouchableOpacity>
          )}
      </View>
    );
  }
}

import {Text, View} from 'react-native';
import React, {Component} from 'react';
import {styles} from './styles';

export default class ScreenOrientationSection extends Component {
  constructor(props) {
    super(props);
    this.state = {
      testItem: null,
    };
  }

  static getDerivedStateFromProps(props, state) {
    return {
      testItem: props.hasOwnProperty('item') ? props.item : null,
    };
  }

  componentDidMount() {}

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          {this.state.testItem?.isOk === null ? 'Please wait..' : ''}
        </Text>
      </View>
    );
  }
}

import {Text, View, Button, TouchableOpacity} from 'react-native';
import React, {Component} from 'react';
import SignatureScreen from 'react-native-signature-canvas';
import {canvasStyle, styles} from './style';
import {store} from '../../redux/store';
import {setFeaturesTestAction} from '../../redux/actions/featuresTestAction';
import {connect} from 'react-redux';
class DrawCanvasScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentTestingItemIndex: 0,
      singleTestIndex: null,
    };
    this.canvasRef = React.createRef();
  }
  static getDerivedStateFromProps(props, state) {
    console.log('propsDataVal', JSON.stringify(props));
    return {
      features: props.hasOwnProperty('features') ? props.features : null,
      currentTestingItemIndex: props.hasOwnProperty('currentTestingItemIndex')
        ? props.currentTestingItemIndex
        : 0,
      singleTestIndex: props.route.params?.index ?? null,
    };
  }
  onFeedback = status => {
    this.canvasRef.current.clearSignature();
    const index =
      this.state.singleTestIndex !== null
        ? this.state.singleTestIndex
        : currentTestingItemIndex;
    const currentTestingItemIndex =
      store.getState().testFeaturesReducer.currentTestingItemIndex;
    const features = store.getState().testFeaturesReducer.features;
    let _featureCollc = [...features];
    if (index) {
      _featureCollc[index].isOk = status;
    } else {
      _featureCollc[currentTestingItemIndex].isOk = status;
    }

    store.dispatch(setFeaturesTestAction(_featureCollc));
    if (this.state.singleTestIndex !== null) {
      this.props.navigation.navigate('TestSingleModuleScreen', {
        item: {..._featureCollc[index], index: this.state.singleTestIndex},
        // isMicTested: true,
      });
    } else {
      this.props.navigation.navigate('TestMobile');
    }
    // this.props.navigation.navigate('TestMobile');
  };

  render() {
    return (
      <View style={styles.container}>
        <SignatureScreen
          ref={this.canvasRef}
          // onEnd={this.handleEnd}
          // onOK={this.handleOK}
          // onEmpty={this.handleEmpty}
          // onClear={this.handleClear}
          // onGetData={this.handleData}
          descriptionText={'Write...'}
          webStyle={canvasStyle}
          minWidth={3}
          maxWidth={5}
        />
        <View style={styles.footerBtn}>
          <TouchableOpacity
            style={[styles.btn, styles.success]}
            onPress={() => this.onFeedback(true)}>
            <Text style={styles.btnText}>Working</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.fail]}
            onPress={() => this.onFeedback(false)}>
            <Text style={styles.btnText}>Not Working</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}
const mapStateToProps = state => ({
  features: state.testFeaturesReducer.features,
  currentTestingItemIndex: state.testFeaturesReducer.currentTestingItemIndex,
});

const mapDispatchToProps = dispatch => ({
  setFeaturesTestAction: data => dispatch(setFeaturesTestAction(data)),
});

const connectComponent = connect(mapStateToProps, mapDispatchToProps);
export default connectComponent(DrawCanvasScreen);

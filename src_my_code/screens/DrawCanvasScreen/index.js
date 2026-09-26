import { Text, View, Button, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import SignatureScreen from "react-native-signature-canvas";
import { canvasStyle, styles } from './style';
import {store} from '../../redux/store'
import { setFeaturesTestAction } from '../../redux/actions/featuresTestAction';

export default class DrawCanvasScreen extends Component {
  constructor(props) {
    super(props)
    this.state = {

    }
    this.canvasRef = React.createRef()
  }

  onFeedback = (status) => {
    this.canvasRef.current.clearSignature()
    const currentTestingItemIndex = store.getState().testFeaturesReducer.currentTestingItemIndex
    const features = store.getState().testFeaturesReducer.features
    let _featureCollc = [...features]

    _featureCollc[currentTestingItemIndex].isOk = status
    store.dispatch(setFeaturesTestAction(_featureCollc))
    this.props.navigation.navigate("TestMobile")
  }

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
          descriptionText={"Write..."}
          webStyle={canvasStyle}
          minWidth={3}
          maxWidth={5}
        />
        <View style={styles.footerBtn}>
          <TouchableOpacity style={[styles.btn, styles.success]} onPress={() => this.onFeedback(true)}>
            <Text style={styles.btnText}>Working</Text>
          </TouchableOpacity>  
          <TouchableOpacity style={[styles.btn, styles.fail]} onPress={() => this.onFeedback(false)}>
            <Text style={styles.btnText}>Not Working</Text>
          </TouchableOpacity>          
        </View>
      </View>
    )
  }
}

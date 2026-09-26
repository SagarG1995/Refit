import { Text, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import LinearGradient from 'react-native-linear-gradient';
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import { setHeight, setWidth } from '../../utils/variables'
import colors from '../../utils/colors'
import LottieView from 'lottie-react-native'
import { connect } from 'react-redux';

class MicrophoneTestModal extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isRecording: false,
      isPlaying: false,
      startRecording: undefined,
      features: null,
      currentTestingItemIndex: 0
    }
  }

  static getDerivedStateFromProps(props, state) {
    // console.log(props);
    return {
      features: props.hasOwnProperty("features") ? props.features : null,
      startRecording: props.hasOwnProperty("startRecording") ? props.startRecording : undefined,
      currentTestingItemIndex: props.hasOwnProperty("currentTestingItemIndex") ? props.currentTestingItemIndex : 0
    }
  }

  shouldComponentUpdate(props, state){

    console.log(props.features[props.currentTestingItemIndex]);
    return true
  }

  onPressRecord = () => {
    if (this.state.isRecording === false) {

      this.state.startRecording()
    }
  }

  render() {
    return (
      <View style={styles.container}>
        {/* <View style={styles.content}>
          <Text style={styles.heading}>Test Mic 1</Text>

          

        </View> */}
        <LinearGradient colors={['#5E145E', '#45276B', '#2B2D6B']} style={styles.content}>
          <Text style={styles.heading}>Test Mic 1</Text>

          <Text style={styles.timerText}>
            {
              (this.state.features[this.state.currentTestingItemIndex].recordedTime === "")?
             "00:00:00"
              :
              this.state.features[this.state.currentTestingItemIndex].recordedTime
            }
          </Text>


          <View style={styles.circle1}>
            <View style={styles.circle2}>
              <View style={styles.circle3}>
                <TouchableOpacity style={styles.iconBtn} onPress={this.onPressRecord}>
                  <Icon
                    name={(!this.state.isRecording) ? "mic" : "stop"}
                    type={IconType.Fontisto}
                    size={setWidth(7)}
                    color={colors.white}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {
            this.state.isPlaying &&
            <>
              <View style={styles.equlizer} onPress={this.onPressRecord}>
                <LottieView
                  autoPlay
                  loop
                  style={styles.lottiView}
                  source={require("../../utils/lottieJson/equlizer_yellow.json")}
                />
              </View>
              <Text style={styles.text}>Listen From Main Speaker</Text>
            </>
          }


        </LinearGradient>
      </View>
    )
  }
}


const mapStateToProps = state => ({
  features: state.testFeaturesReducer.features,
  currentTestingItemIndex: state.testFeaturesReducer.currentTestingItemIndex
})

const mapDispatchToProps = dispatch => ({
  setFeaturesTestAction: (data) => dispatch(setFeaturesTestAction(data))
})

const connectComponent = connect(mapStateToProps, mapDispatchToProps)
export default connectComponent(MicrophoneTestModal)


/**
 * 
 * <View style={[styles.row,{justifyContent:'space-around', marginTop: setHeight(5)}]}>
            <TouchableOpacity style={styles.iconBtn}>
              <Icon
                name={"record"}
                type={IconType.Fontisto}
                size={setWidth(10)}
                color={colors.primary_blue}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Icon
                name={"stop"}
                type={IconType.Fontisto}
                size={setWidth(10)}
                color={colors.primary_blue}
              />
            </TouchableOpacity>
          </View>
 */
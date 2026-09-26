import {
  ActivityIndicator,
  BackHandler,
  Dimensions,
  FlatList,
  Text,
  View,
  TouchableOpacity,
  Modal,
} from 'react-native';
import React, {Component} from 'react';
import {styles} from './style';
import colors from '../../utils/colors';
import {setHeight, setWidth} from '../../utils/variables';
import {store} from '../../redux/store';
import {setFeaturesTestAction} from '../../redux/actions/featuresTestAction';
import {connect} from 'react-redux';
const {width, height} = Dimensions.get('window');

const NUMBER_OF_BOX_PER_ROW = 8;

class TouchScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      boxes: [],
      currentTestingItemIndex: 0,
      singleTestIndex: null,
    };
    this.boxSize = 0;
  }

  componentDidMount() {
    this._countBoxes();
    this.props.navigation.addListener('focus', async () => {
      this._backHandler();
    });
  }
  static getDerivedStateFromProps(props, state) {
    console.log('propsDataValData', JSON.stringify(props));
    return {
      features: props.hasOwnProperty('features') ? props.features : null,
      currentTestingItemIndex: props.hasOwnProperty('currentTestingItemIndex')
        ? props.currentTestingItemIndex
        : 0,
      singleTestIndex: props.route.params?.index ?? null,
    };
  }
  _backHandler = () => {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButton);
  };

  handleBackButton = () => {
    const currentTestingItemIndex =
      store.getState().testFeaturesReducer.currentTestingItemIndex;
    const features = store.getState().testFeaturesReducer.features;
    let _featureCollc = [...features];
    console.log('currentTestingItemIndexVal', currentTestingItemIndex);
    if (this.state.singleTestIndex) {
      _featureCollc[this.state.singleTestIndex].box_filled =
        this.state.boxes.filter(item => item.isSelected === true).length;
    } else {
      _featureCollc[currentTestingItemIndex].box_filled =
        this.state.boxes.filter(item => item.isSelected === true).length;
    }

    store.dispatch(setFeaturesTestAction(_featureCollc));
    const index =
      this.state.singleTestIndex !== null
        ? this.state.singleTestIndex
        : currentTestingItemIndex;
    console.log('indexVal', index);
    if (this.state.singleTestIndex !== null) {
      this.props.navigation.navigate('TestSingleModuleScreen', {
        item: {..._featureCollc[index], index: this.state.singleTestIndex},
        // isMicTested: true,
      });
      return true;
    } else {
      this.props.navigation.navigate('TestMobile');
      return true;
    }
    // this.props.navigation.navigate('TestMobile');
  };

  _countBoxes = () => {
    // BOX SIZE
    this.boxSize = width / NUMBER_OF_BOX_PER_ROW;

    // BOX PER COLUMN
    const box_p_col = Math.floor(height / this.boxSize);

    let boxes = [];
    for (let index = 0; index < box_p_col * NUMBER_OF_BOX_PER_ROW; index++) {
      boxes.push({
        id: index,
        isSelected: false,
      });
    }

    this.setState({
      boxes,
    });
  };

  onTouchEvent = (name, ev, itm, index) => {
    const {boxes} = this.state;
    const touch_pageX = ev.nativeEvent.pageX;
    const touch_pageY = ev.nativeEvent.pageY;

    if (name === 'onResponderGrant') {
      boxes[index].isSelected = true;
    } else if (name === 'onResponderMove') {
      boxes.forEach(item => {
        const itemLeft = item.pageX;
        const itemRight = item.pageX + item.width;
        const itemTop = item.pageY;
        const itemBottom = item.pageY + item.height;

        if (
          touch_pageX >= itemLeft &&
          touch_pageX <= itemRight &&
          touch_pageY >= itemTop &&
          touch_pageY <= itemBottom
        ) {
          // console.log("found  ", item);
          item.isSelected = true;
        }
      });
    }

    this.setState({
      boxes,
    });

    const box_filter = boxes.filter(item => item.isSelected === true);
    if (box_filter.length === boxes.length) {
      this.handleBackButton();
    }
  };

  handleItemLayout = itemIndex => {
    return event => {
      event.target.measure((x, y, width, height, pageX, pageY) => {
        const {boxes} = this.state;
        let _boxes = [...boxes];
        _boxes[itemIndex] = {
          ..._boxes[itemIndex],
          x,
          y,
          width,
          height,
          pageX,
          pageY,
        };

        this.setState({
          boxes: _boxes,
        });
        if (itemIndex === this.state.boxes.length - 1) {
          this.setState({
            isLoading: false,
          });
        }
      });
    };
  };

  _renderBoxItem = ({item, index}) => {
    return (
      <View
        style={[
          styles.box,
          {width: this.boxSize, height: this.boxSize},
          item.isSelected && {backgroundColor: colors.primary_blue},
        ]}
        pointerEvents="auto"
        onStartShouldSetResponder={ev => true}
        onResponderGrant={e =>
          this.onTouchEvent('onResponderGrant', e, item, index)
        }
        onResponderMove={e =>
          this.onTouchEvent('onResponderMove', e, item, index)
        }
        onLayout={this.handleItemLayout(index)}>
        {/* <Text>
                    {
                        (index + 1)
                    }
                </Text> */}
      </View>
    );
  };

  render() {
    console.log('jjsjkkjskj', this.state.singleTestIndex);
    return (
      <View style={styles.container}>
        {this.state.isLoading && (
          <View
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(0,0,0,0.8)',
              zIndex: 9999,
            }}>
            <ActivityIndicator size="large" color={colors.white} />
            <Text style={[styles.text, {marginTop: setHeight(5)}]}>
              Loading Graph...
            </Text>
            <Text style={styles.text}>Please Wait...</Text>
          </View>
        )}
        {this.state.boxes.length > 0 ? (
          <FlatList
            data={this.state.boxes}
            renderItem={this._renderBoxItem}
            keyExtractor={(item, index) => index}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            numColumns={NUMBER_OF_BOX_PER_ROW}
          />
        ) : null}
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
export default connectComponent(TouchScreen);

import {Text, View, Image, Linking, Alert} from 'react-native';
import React, {Component} from 'react';
import {styles} from './style';
import {images, setHeight, setWidth} from '../../utils/variables';
import ScreenParentContainer from '../../component/ScreenParentContainer';
import CustomButton from '../../component/CustomButton';
import {setDashboardDataAction} from '../../redux/actions/dashboardAction';
import DeviceInfo from 'react-native-device-info';
import colors from '../../utils/colors';
// import ImagePicker from 'react-native-image-crop-picker';
import IMEIApiService from '../../api/IMEIApiService';
import CustomTextInput from '../../component/CustomTextInput';
import {store} from '../../redux/store';
import {production} from '../../api/config/env.config';

export default class IMEIscreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      imei: production ? '' : '2222222222222222', //2222222222222222
      uniqueID: '',
      image: null,
      loading: false,
    };
  }

  static getDerivedStateFromProps(props, state) {
    return {
      loading: props.hasOwnProperty('loading') ? props.loading : false,
    };
  }

  componentDidMount() {
    DeviceInfo.getUniqueId().then(uniqueID => {
      this.setState({
        uniqueID,
      });
    });
  }

  onSubmitIMEI = () => {
    const imei = this.state.imei;
    console.log(imei.length);
    const reg = /^[0-9]*$/;
    if (reg.test(imei) === false || imei.length < 15) {
      Alert.alert('Oops!', 'please enter a valid imei number');
      this.setState({
        imei: '',
      });
      return;
    }

    this._getPhoneDetails();
  };

  _getPhoneDetails = async () => {
    let device_name = '',
      brand = '',
      model = '';
    const device_info = store.getState().dashboardReducer.phone_details;

    await DeviceInfo.getDeviceName().then(result => {
      device_name = result;
    });

    brand = DeviceInfo.getBrand();
    model = DeviceInfo.getModel();
    store.dispatch(
      setDashboardDataAction({
        ...device_info,
        brand: brand,
        model: model,
        name: device_name,
        imei: this.state.imei,
        deviceID: this.state.uniqueID,
      }),
    );
    this.props.navigation.reset({
      index: 0,
      routes: [{name: 'BottomTabStack'}],
    });
  };

  openGallery = () => {
    // ImagePicker.openPicker({
    //   width: 300,
    //   height: 400,
    //   cropping: true
    // }).then(image => {
    //   this.setState({
    //     image
    //   }, () => {
    //     this.uploadIMEI()
    //   })
    // }).catch(err => {
    //   console.log(err);
    // })
  };

  uploadIMEI = () => {
    const formData = new FormData();
    formData.append('userid', store.getState().loginReducer.userid);
    formData.append('deviceid', this.state.uniqueID);
    formData.append('image', {
      name: 'imei_' + this.state.uniqueID + '.jpg',
      type: this.state.image?.mime,
      uri: this.state.image?.path,
    });

    console.log(formData);
    IMEIApiService.imeiupload(formData)
      .then(res => {
        this.props.navigation.reset({
          index: 0,
          routes: [{name: 'BottomTabStack'}],
        });
      })
      .catch(err => {});
  };

  render() {
    // console.log('deviceId', this.state.uniqueID);
    return (
      <ScreenParentContainer>
        <View style={styles.imageView}>
          <Image
            source={images.themeImage}
            resizeMode="contain"
            style={styles.image}
          />
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.heading}>Please enter the IMEI number.</Text>
          <CustomTextInput
            placeholder="Enter IMEI number"
            value={this.state.imei}
            onChangeText={e => this.setState({imei: e})}
            keyboardType="number-pad"
            maxLength={16}
          />
          <CustomButton
            btnLabel="Submit"
            btnContainerStyle={{
              marginTop: setHeight(2),
            }}
            btnLabelStyle={{
              letterSpacing: 5,
            }}
            onPress={this.onSubmitIMEI}
          />
          {/* <Text style={styles.heading}>⚫ Step 1</Text>
          <Text style={styles.text}>Go to dialer pad and take the IMEI screenshot</Text>
          <CustomButton
            btnLabel="Dial *#06#"
            btnContainerStyle={{
              marginTop: setHeight(2)
            }}
            btnStyle={{
              backgroundColor: colors.yellow,
              height: setHeight(7)
            }}
            btnLabelStyle={{
              letterSpacing: 1
            }}
            onPress={() => Linking.openURL(`tel:*%2306%23`)}
          />

          <Text style={[styles.heading, { marginTop: setHeight(3) }]}>⚫ Step 2</Text>
          <Text style={styles.text}>Upload the IMEI screenshot here.</Text>
          <CustomButton
            btnLabel="Upload"
            btnContainerStyle={{
              marginTop: setHeight(2)
            }}
            btnLabelStyle={{
              letterSpacing: 5
            }}
            onPress={this.openGallery}
            loading={this.state.loading}
          /> */}
        </View>
        <Text style={{textAlign: 'center'}}>
          Device id: {this.state.uniqueID}
        </Text>
      </ScreenParentContainer>
    );
  }
}

import {
  View,
  Text,
  StyleSheet,
  Image,
  Modal,
  TouchableOpacity,
} from 'react-native';
import React, {Component, useEffect, useRef, useState} from 'react';

import {store} from '../../redux/store';
import {styles} from './style';
import colors from '../../utils/colors';
import Icon, {IconType} from 'react-native-dynamic-vector-icons';
import {setWidth} from '../../utils/variables';
import {alertMessage} from '../../helper/alert';
// import ImageCropPicker from 'react-native-image-crop-picker';
// import ImagePicker, {launchCamera} from 'react-native-image-picker';
import {Camera, useCameraDevices, RNCamera} from 'react-native-vision-camera';
export default class CameraSection extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cameraType: 'back',
      showModal: false,
      testItem: null,
      reportCamraStatus: undefined,
      image: null,
      showOptions: false,
      camera: null,
    };
  }
  // componentDidMount() {
  //   async function getPermission() {

  //   }
  // }
  static getDerivedStateFromProps(props, state) {
    console.log('propsDataVal12', JSON.stringify(props.cameraType));

    return {
      testItem: props.hasOwnProperty('item') ? props.item : null,
      cameraType: props.hasOwnProperty('cameraType')
        ? props.cameraType
        : 'back',
      reportCamraStatus: props.hasOwnProperty('reportCamraStatus')
        ? props.reportCamraStatus
        : undefined,
    };
  }

  _openCamera = async () => {
    const permission = await Camera.requestCameraPermission();
    console.log('camerapermission', permission);
    console.log('hello');
    const camera = useRef(null);
    const devices = useCameraDevices();
    const device = this.devices.back;
    if (camera.current !== null) {
      const photo = await camera.current.takePhoto({});
      console.log('photo', photo);
    }
    // if (this.state.camera) {
    // const options = {quality: 0.5, base64: true};
    // const data = await this.state.camera.takePictureAsync(options);
    // console.log('datta', data); // You can access the captured photo URI here
    // }
    // launchCamera(
    //   {
    //     mediaType: 'photo',
    //     includeBase64: false,
    //     maxHeight: 400,
    //     maxWidth: 300,
    //   },
    //   response => {
    //     console.log(response);
    //     this.setState({
    //       image: response.assets,
    //       showModal: true,
    //     });
    //   },
    // );
    // const options = {
    //   mediaType: 'photo',
    //   includeBase64: false,
    //   maxHeight: 400,
    //   maxWidth: 300,
    // };
    // launchCamera(options, response => {
    //   if (response.didCancel) {
    //     console.log('Camera launch cancelled');
    //   } else if (response.error) {
    //     console.log('Camera launch error: ', response.error);
    //   } else {
    //     this.setState({
    //       image: response.assets,
    //       showModal: true,
    //     });
    //     // const source = { uri: response.uri };
    //     // this.setState({ selectedImage: source });
    //   }
    // });
    // try {
    //   // console.log('actionData', this.state.cameraType);
    //   ImageCropPicker.openCamera({
    //     width: 300,
    //     height: 400,
    //     cropping: false,
    //     useFrontCamera: this.state.cameraType === 'back' ? false : true,
    //   })
    //     .then(image => {
    //       console.log('hhsjjsjdj', image);
    //       this.setState({
    //         image: image,
    //         showModal: true,
    //       });
    //     })
    //     .catch(err => {
    //       console.log(err);
    //     });
    // } catch (e) {
    //   console.log(e);
    // }
  };

  render() {
    // console.log('backccc1', this.state.cameraType);
    // console.log('propsDataVal123', JSON.stringify(this.state.cameraType));
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.cameraBtn} onPress={this._openCamera}>
          <Text style={styles.btnText}>Open Camera</Text>
        </TouchableOpacity>
        <Modal
          animationType="fade"
          transparent={true}
          visible={this.state.showModal}
          style={styles.modal}>
          <View style={styles.modalContentContainer}>
            <View style={styles.modalContent}>
              <View style={styles.imageView}>
                <Image
                  source={{
                    uri: this.state.image?.[0].uri
                      ? this.state.image?.[0].uri
                      : 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg?20200913095930',
                  }}
                  style={styles.image}
                  resizeMode="contain"
                />
              </View>
              <TouchableOpacity
                style={styles.collapsBtn}
                onPress={() =>
                  this.setState({showOptions: !this.state.showOptions})
                }>
                <Text style={styles.collapsBtnTxt}>
                  Tap to {this.state.showOptions ? 'hide' : 'show'} options
                </Text>
                <Icon
                  name={this.state.showOptions ? 'caretup' : 'caretdown'}
                  type={IconType.AntDesign}
                  size={setWidth(5)}
                  color={colors.grey2}
                />
              </TouchableOpacity>
              {this.state.showOptions &&
                this.state.testItem.options.map((item, index) => {
                  return (
                    <TouchableOpacity
                      style={[styles.options]}
                      key={index}
                      onPress={() => this.state.reportCamraStatus(index)}>
                      <Text style={[styles.optionText]}>{item.title}</Text>
                      <Icon
                        name={
                          item.isSelected
                            ? 'checkbox-marked-circle'
                            : 'checkbox-blank-circle-outline'
                        }
                        type={IconType.MaterialCommunityIcons}
                        size={setWidth(7)}
                        color={colors.black}
                      />
                    </TouchableOpacity>
                  );
                })}
              {this.state.showOptions && (
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={() => {
                    this.setState({
                      showModal: false,
                      showOptions: false,
                    });
                    this.state.reportCamraStatus('submit');
                  }}>
                  <Text style={[styles.submitText]}>Submit</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </Modal>
      </View>
    );
  }
}

/*
export default function index(props) {

    const cameraType = props.cameraType
    const cameraDevices = useCameraDevices()
    const device = (cameraType === 'back') ? cameraDevices?.back : cameraDevices.front
    let timer = useRef()

    const _cameraRef = useRef(Camera)
    const [second, setSecond] = useState(0)
    const [path, setPath] = useState('')
    const [showModal, setShowModal] = useState(false)
    const [photoOption, setPhotoOption] = useState([
        {
            title: "Camera Working Fine",
            tag: "camera_ok",
            isSelected: false
        },
        {
            title: "Camera Dots",
            tag: "camera_dotted",
            isSelected: false
        },
        {
            title: "Camera Blur",
            tag: "photo_blur",
            isSelected: false
        },
        {
            title: "Photo Black",
            tag: "photo_black",
            isSelected: false
        }
    ])

    const features = store.getState().testFeaturesReducer.features
    let _featuresCollec = [...features]
    const currentTestingItemIndex = store.getState().testFeaturesReducer.currentTestingItemIndex

    useEffect(() => {
        _startTimer()
        return () => clearInterval(timer.current)
    })

    const _startTimer = () => {

        const id = setInterval(() => {
            // console.log(second);
            if (second === _featuresCollec[currentTestingItemIndex].cameraTestTimeLapse) {
                clearInterval(timer.current)                
            } else {
                if (second === 3) {
                    _takePhoto()
                }

                setSecond(second => second + 1)
            }
        }, 1000);
        timer.current = id
    }

    const _takePhoto = async () => {
        if (!_cameraRef?.current?.takePhoto) {
            clearInterval(timer.current)
            setSecond(second => 0)
            setShowModal(true)
            return
        }

        const photo = await _cameraRef.current.takePhoto({
            enableAutoRedEyeReduction: true,
            qualityPrioritization: "quality"
        })
        if (photo && photo?.path) {
            setPath(photo?.path)
            setSecond(second => 0)
            clearInterval(timer.current)
            setShowModal(true)
        } else {
            console.log('_takePhoto else');
            setShowModal(true)
        }
    }

    const onPressCameraOption = (index) => {
        let copyphotoOption = [...photoOption]

        if (copyphotoOption[index].tag === "camera_ok") {
            copyphotoOption.forEach(item => item.isSelected = false)
            copyphotoOption[index].isSelected = true
        } else {
            copyphotoOption.filter(item => (item.tag === "camera_ok"))[0].isSelected = false
            copyphotoOption[index].isSelected = true
        }
        setPhotoOption(copyphotoOption)
    }


    if (device === undefined && device === null) {
        return null
    }
    return (
        <View style={styles.container}>
            {
                (second !== 0) &&
                <View style={styles.timerView}>
                    <Text style={styles.timerText}>{second} Sec.</Text>
                </View>
            }

            <View style={styles.cameraContainer}>

                {
                    (path !== "") ?
                        <Image
                            source={{ uri: `file://${path}` }}
                            resizeMode='cover'
                            style={styles.image}
                        />
                        :
                        (device) &&
                        <Camera
                            ref={_cameraRef}
                            style={StyleSheet.absoluteFill}
                            device={device}
                            isActive={true}
                            photo={true}
                            video={false}
                            onError={(e) => {
                                alertMessage("Camera error: "+e)
                                showModal(true)
                            }}
                            orientation="portrait"
                        />
                }
            </View>
            <Modal
                animationType="fade"
                transparent={true}
                visible={showModal}
                style={styles.modal}
            >
                <View style={styles.modalContentContainer}>
                    <View style={styles.modalContent}>
                        {
                            photoOption.map((item, index) => {
                                return (
                                    <TouchableOpacity
                                        style={[styles.checkboxView]}
                                        key={index}
                                        onPress={() => onPressCameraOption(index)}
                                    >

                                        <Text style={[styles.btnText]}>{item.title}</Text>
                                        <Icon
                                            name={(item.isSelected) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                            type={IconType.MaterialCommunityIcons}
                                            size={setWidth(7)}
                                            color={colors.black}
                                        />
                                    </TouchableOpacity>
                                )
                            })
                        }

                        <TouchableOpacity style={styles.startBtn} onPress={() => {
                            setShowModal(false)
                            props.reportCamraStatus(photoOption)}} >
                            <Text style={[styles.btnText, {color: colors.white}]}>Submit</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )


}
*/

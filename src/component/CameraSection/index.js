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
import {Camera, useCameraDevices} from 'react-native-vision-camera';
import DeviceInfo from 'react-native-device-info';
const CameraSection = props => {
  const [openmodal, setopenmodal] = useState(false);
  const [showModal, setshowModal] = useState(false);
  const [testItem, settestItem] = useState(null);
  const [reportCamraStatus, setreportCamraStatus] = useState(undefined);
  const [showOptions, setshowOptions] = useState(false);
  const [image, setImage] = useState('');
  useEffect(() => {
    load();
  }, []);
  const load = () => {
    settestItem(props.hasOwnProperty('item') ? props.item : null);
    setreportCamraStatus(
      props.hasOwnProperty('reportCamraStatus')
        ? props.reportCamraStatus
        : undefined,
    );
    // testItem: props.hasOwnProperty('item') ? props.item : null,
    //   cameraType: props.hasOwnProperty('cameraType')
    //     ? props.cameraType
    //     : 'back',
    //   reportCamraStatus: props.hasOwnProperty('reportCamraStatus')
    //     ? props.reportCamraStatus
    //     : undefined,
    // cameraType: 'back',
    // showModal: false,
    // testItem: null,
    // reportCamraStatus: undefined,
    // image: null,
    // showOptions: false,
  };
  console.log('imageData', image);
  const cameraType = props.cameraType;
  const cameraDevices = useCameraDevices();
  const device =
    cameraType === 'back' ? cameraDevices?.back : cameraDevices.front;
  const _cameraRef = useRef(Camera);

  if (device == undefined || device == null) {
    return null;
  }

  const _openCamera = async () => {
    setopenmodal(true);
  };
  const onClose = () => {
    setopenmodal(false);
  };
  const onTakePicture = async () => {
    const photo = await _cameraRef.current.takePhoto({
      qualityPrioritization: 'quality',
      flash: 'off',
      enableAutoRedEyeReduction: true,
    });
    if (photo?.path) {
      setImage('file:///' + photo?.path);
      setshowModal(true);
      setopenmodal(false);
    }
    // console.log('photo', photo);
  };

  return (
    <View style={styles.container}>
      <Modal
        animationType="fade"
        transparent={true}
        visible={openmodal}
        onRequestClose={() => onClose()}
        style={styles.modal}>
        <View style={styles.modalContentContainer}>
          <View style={styles.modalContent}>
            <View style={styles.imageView}>
              <Camera
                ref={_cameraRef}
                style={StyleSheet.absoluteFill}
                device={device}
                isActive={true}
                photo={true}
                video={false}
                onError={e => {
                  alertMessage('Camera error: ' + e);
                  // showModal(true);
                }}
                orientation="portrait"
              />

              {/* <TouchableOpacity
                  style={styles.takephoto}
                  onPress={() => onClose()}>
                  <Text style={styles.cancelTxt}>Cancel</Text>
                </TouchableOpacity> */}

              <TouchableOpacity
                style={[styles.takephoto]}
                onPress={() => onTakePicture()}>
                <Text style={styles.cancelTxt}>Take A Picture</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <TouchableOpacity style={styles.cameraBtn} onPress={_openCamera}>
        <Text style={styles.btnText}>Open Camera</Text>
      </TouchableOpacity>
      <Modal
        animationType="fade"
        transparent={true}
        visible={showModal}
        style={styles.modal}>
        <View style={styles.modalContentContainer}>
          <View style={styles.modalContent}>
            <View style={styles.imageView}>
              <Image
                source={{
                  uri: image
                    ? image
                    : 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg?20200913095930',
                }}
                style={styles.image}
                resizeMode="contain"
              />
            </View>
            <TouchableOpacity
              style={styles.collapsBtn}
              onPress={() => setshowOptions(!showOptions)}>
              <Text style={styles.collapsBtnTxt}>
                Tap to {showOptions ? 'hide' : 'show'} options
              </Text>
              <Icon
                name={showOptions ? 'caretup' : 'caretdown'}
                type={IconType.AntDesign}
                size={setWidth(5)}
                color={colors.grey2}
              />
            </TouchableOpacity>
            {showOptions &&
              testItem.options.map((item, index) => {
                return (
                  <TouchableOpacity
                    style={[styles.options]}
                    key={index}
                    onPress={() => props.reportCamraStatus(index)}>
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
            {showOptions && (
              <TouchableOpacity
                style={styles.submitBtn}
                onPress={() => {
                  setshowModal(false);
                  setshowOptions(false);
                  props.reportCamraStatus('submit');
                }}>
                <Text style={[styles.submitText]}>Submit</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};
export default CameraSection;

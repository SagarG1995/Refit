import { IconType } from "react-native-dynamic-vector-icons"
import { RESET_TEST_FEATURES, SET_FEATURES_TEST, SET_RUNNING_TEST_INDEX } from "../type"


const initialState = {
  features: [
    // {
    //   label: "Accelerometer",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.Ionicons,
    //   iconName: "speedometer",
    //   testingCategory: "A",
    //   tag: "Accelerometer"
    // },
    // {
    //   label: "Gyroscope",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.FontAwesome5,
    //   iconName: "sync-alt",
    //   testingCategory: "A",
    //   tag: "Gyroscope"
    // },
    // {
    //   label: "GPS",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.MaterialIcons,
    //   iconName: "gps-fixed",
    //   testingCategory: "A",
    //   tag: "GPS"
    // },
    // {
    //   label: "Sim Reader",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.FontAwesome5,
    //   sim1Status: false,
    //   sim2Status: false,
    //   iconName: "sim-card",
    //   testingCategory: "A",
    //   tag: "Sim_Reader"
    // },
    // {
    //   label: "Bluetooth",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.MaterialIcons,
    //   iconName: "bluetooth",
    //   testingCategory: "A",
    //   tag: "Bluetooth"
    // },
    // {
    //   label: "WiFi",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.FontAwesome5,
    //   iconName: "wifi",
    //   testingCategory: "A",
    //   tag: "WiFi"
    // },
    // {
    //   label: "Proximity",
    //   isOk: null, // [null, true, false]
    //   sensorFound: false,
    //   sensorReadTimer: 1,
    //   sensorReadTimeLapse: 5,
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "waveform",
    //   testingCategory: "A",
    //   tag: "Proximity"
    // },
    // {
    //   label: "Back Camera",
    //   isOk: null, // [null, true, false]      
    //   cameraTestTimeLapse: 10,
    //   iconType: IconType.MaterialIcons,
    //   iconName: "camera-rear",
    //   testingCategory: "A",
    //   options: [
    //     {
    //         title: "Camera Working Fine",
    //         tag: "camera_ok",
    //         isSelected: false
    //     },
    //     {
    //         title: "Camera Dots",
    //         tag: "camera_dotted",
    //         isSelected: false
    //     },
    //     {
    //         title: "Camera Blur",
    //         tag: "photo_blur",
    //         isSelected: false
    //     },
    //     {
    //         title: "Photo Black",
    //         tag: "photo_black",
    //         isSelected: false
    //     }
    // ],
    //   tag: "Back_Camera"
    // },
    // {
    //   label: "Front Camera",
    //   isOk: null, // [null, true, false]
    //   cameraTestTimeLapse: 10,
    //   iconType: IconType.MaterialIcons,
    //   iconName: "camera-front",
    //   testingCategory: "A",
    //   options: [
    //     {
    //         title: "Camera Working Fine",
    //         tag: "camera_ok",
    //         isSelected: false
    //     },
    //     {
    //         title: "Camera Dots",
    //         tag: "camera_dotted",
    //         isSelected: false
    //     },
    //     {
    //         title: "Camera Blur",
    //         tag: "photo_blur",
    //         isSelected: false
    //     },
    //     {
    //         title: "Photo Black",
    //         tag: "photo_black",
    //         isSelected: false
    //     }
    // ],
    //   tag: "Front_Camera"
    // },
    // {
    //   label: "Screen Lock",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.MaterialIcons,
    //   iconName: "screen-lock-portrait",
    //   testingCategory: "M",
    //   tag: "Screen_Lock"
    // },
    // {
    //   label: "Network Connectivity",
    //   isOk: null, // [null, true, false]
    //   sim1Connection: null,
    //   sim2Connection: null,
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "network-strength-4",
    //   testingCategory: "M",
    //   tag: "Network_Connectivity"
    // },
    // {
    //   label: "Rotation",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.MaterialIcons,
    //   iconName: "screen-rotation",
    //   tag: "Rotation"
    // },
    // {
    //   label: "Flash",
    //   isOk: null, // [null, true, false]
    //   isFlashOn: false,
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "flashlight",
    //   tag: "Flash"
    // },
    // {
    //   label: "Finger print",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.Ionicons,
    //   iconName: "finger-print",
    //   tag: "Finger_Print"
    // },
    // {
    //   label: "Face ID",
    //   isOk: null, // [null, true, false]
    //   iconType: IconType.Ionicons,
    //   iconName: "finger-print",
    //   tag: "Face_ID"
    // },   
    // {
    //   label: "Speaker",
    //   isOk: null, // [null, true, false]
    //   second: 1,
    //   timeLapse: 6,
    //   iconType: IconType.MaterialIcons,
    //   iconName: "speaker-phone",
    //   tag: "Speaker"
    // },
    // {
    //   label: "Receiver",
    //   isOk: null, // [null, true, false]
    //   second: 1,
    //   timeLapse: 6,
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "ear-hearing",
    //   tag: "Receiver"
    // },
    // {
    //   label: "Earphone",
    //   isOk: null, // [null, true, false]
    //   second: 0,
    //   timeLapse: 8,
    //   isPluggedIn: false,
    //   iconType: IconType.FontAwesome5,
    //   iconName: "headphones",
    //   tag: "Headphone_Jack"
    // },
    // {
    //   label: "Vibration",
    //   isOk: null, // [null, true, false]
    //   totalVibrated: 0,
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "vibrate",
    //   tag: "Vibration"
    // },
    // {
    //   label: "Microphone",
    //   isOk: null, // [null, true, false],
    //   mic1Tested: false, // main mic 
    //   mic2Tested: false, // camcorder mic
    //   mic1Result: false,
    //   mic2Result: false,
    //   iconType: IconType.FontAwesome,
    //   iconName: "microphone",
    //   tag: "Microphone"
    // },
    // {
    //   label: "Pixel",
    //   isOk: null, // [null, true, false],
    //   isTested: false,
    //   iconType: IconType.Feather,
    //   iconName: "smartphone",
    //   options:[
    //     {
    //       title: "Pixel are perfect.",
    //       tag:"working",
    //       isSelected: false
    //     },
    //     {
    //       title: "Display Dots",
    //       tag:"display_dots",
    //       isSelected: false
    //     },
    //     {
    //       title: "Screen Damage",
    //       tag:"screen_damage",
    //       isSelected: false
    //     },
    //     {
    //       title: "Pixel Damage",
    //       tag:"pixel_damage",
    //       isSelected: false
    //     },
    //     {
    //       title: "Display Lines",
    //       tag:"display_lines",
    //       isSelected: false
    //     },
    //     {
    //       title: "Shadow Image",
    //       tag:"shadow_image",
    //       isSelected: false
    //     }
    //   ],
    //   tag: "Pixel"
    // },
    // {
    //   label: "Brightness",
    //   isOk: null, // [null, true, false],
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "brightness-4",
    //   tag: "Brightness"
    // },   
    // {
    //   label: "Physical Condition",
    //   isOk: null, // [null, true, false],
    //   hard_scratch_on_screen: false,
    //   hard_scratch_on_body: false,
    //   body_dent: false,
    //   body_part_missing: false,
    //   iconType: IconType.FontAwesome5,
    //   iconName: "mobile",
    //   tag: "Physical_Condition"
    // },
    // {
    //   label: "Physical Button",
    //   isOk: null, // [null, true, false],
    //   volUp: null,
    //   volDown: null,
    //   backBtn: null,
    //   homeBtn: null,
    //   overviewBtn: null,
    //   iconType: IconType.MaterialIcons,
    //   iconName: "smart-button",
    //   tag: "Physical_Button"
    // },
    // {
    //   label: "Touch Screen",
    //   isOk: null, // [null, true, false],
    //   box_filled: 0,
    //   iconType: IconType.MaterialIcons,
    //   iconName: "touch-app",
    //   options: [
    //     {
    //       title: "Touch Working",
    //       tag: "working",
    //       isSelected: false
    //     },
    //     {
    //       title: "Touch Not Working",
    //       tag: "not_working",
    //       isSelected: false
    //     },
    //     {
    //       title: "Touch Damage",
    //       tag: "damaged",
    //       isSelected: false
    //     },
    //   ],
    //   tag: "Touch_Screen"
    // },
    // {
    //   label: "Digitizer",
    //   isOk: null, // [null, true, false],
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "draw-pen",
    //   tag: "Digitizer"
    // },
    {
      label: "View Report",
      iconType: IconType.Foundation,
      iconName: "results",
      tag: "report"
    }
  ],
  currentTestingItemIndex: 0,
}

// const defaultFeatures = [...features]

function testFeaturesReducer(state = initialState, action) {
  switch (action.type) {
    case SET_FEATURES_TEST:
      return { ...state, features: action.payload }

    case SET_RUNNING_TEST_INDEX:
      return { ...state, currentTestingItemIndex: action.payload }

    case RESET_TEST_FEATURES:
      return action.payload

    default:
      return state
  }
}

export default testFeaturesReducer

      // {
      //   label: "Face ID",
      //   isOk: null, // [null, true, false]
      //   iconType: IconType.MaterialCommunityIcons,
      //   iconName: "face-recognition"
      // },
       // {
    //   label: "NFC",
    //   isOk: null, // [null, true, false],
    //   iconType: IconType.MaterialCommunityIcons,
    //   iconName: "cellphone-nfc",
    //   tag: "Nfc"
    // },
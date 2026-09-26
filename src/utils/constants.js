import { IconType } from "react-native-dynamic-vector-icons";



module.exports = {
    features: [
        {
          label: "Accelerometer",
          isOk: null, // [null, true, false]
          iconType: IconType.Ionicons,
          iconName: "speedometer",
          testingCategory: "A"
        },
        {
            label: "Gyroscope",
            isOk: null, // [null, true, false]
            iconType: IconType.FontAwesome5,
            iconName: "sync-alt",
            testingCategory: "A"
        },
        {
          label: "GPS",
          isOk: null, // [null, true, false]
          iconType: IconType.MaterialIcons,
          iconName: "gps-fixed",
          testingCategory: "A"
        },
        {
          label: "Sim Reader",
          isOk: null, // [null, true, false]
          iconType: IconType.FontAwesome5,
          sim1Status: false,
          sim2Status: false,
          iconName: "sim-card",
          testingCategory: "A"
        },
        {
            label: "Bluetooth",
            isOk: null, // [null, true, false]
            iconType: IconType.MaterialIcons,
            iconName: "bluetooth",
            testingCategory: "A"
        },
        {
          label: "WiFi",
          isOk: null, // [null, true, false]
          iconType: IconType.FontAwesome5,
          iconName: "wifi",
          testingCategory: "A"
        },
        {
          label: "Proximity",
          isOk: null, // [null, true, false]
          sensorFound: false,
          sensorReadTimer: 1,
          sensorReadTimeLapse: 5,
          iconType: IconType.MaterialCommunityIcons,
          iconName: "waveform",
          testingCategory: "A"
        },
        {
          label: "Back Camera",
          isOk: null, // [null, true, false]      
          cameraTestTimeLapse: 10,
          iconType: IconType.MaterialIcons,
          iconName: "camera-rear",
          testingCategory: "A"
        },
        {
          label: "Front Camera",
          isOk: null, // [null, true, false]
          cameraTestTimeLapse: 10,
          iconType: IconType.MaterialIcons,
          iconName: "camera-front",
          testingCategory: "A"
        },
        {
          label: "Screen Lock",
          isOk: null, // [null, true, false]
          iconType: IconType.MaterialIcons,
          iconName: "screen-lock-portrait",
          testingCategory: "M"
        },
        {
          label: "Network Connectivity",
          isOk: null, // [null, true, false]
          sim1Connection: null,
          sim2Connection: null,
          iconType: IconType.MaterialCommunityIcons,
          iconName: "network-strength-4",
          testingCategory: "M"
        },
        {
          label: "Rotation",
          isOk: null, // [null, true, false]
          iconType: IconType.MaterialIcons,
          iconName: "screen-rotation"
        },
        {
          label: "Flash",
          isOk: null, // [null, true, false]
          isFlashOn: false,
          iconType: IconType.MaterialCommunityIcons,
          iconName: "flashlight"
        },
        {
          label: "Finger print",
          isOk: null, // [null, true, false]
          iconType: IconType.Ionicons,
          iconName: "finger-print"
        },
        {
          label: "Speaker",
          isOk: null, // [null, true, false]
          second: 1,
          timeLapse: 6,
          iconType: IconType.MaterialIcons,
          iconName: "speaker-phone"
        },
        {
          label: "Receiver",
          isOk: null, // [null, true, false]
          second: 1,
          timeLapse: 5,
          iconType: IconType.MaterialCommunityIcons,
          iconName: "ear-hearing"
        },
        {
          label: "Earphone",
          isOk: null, // [null, true, false]
          iconType: IconType.FontAwesome5,
          iconName: "headphones"
        },
        {
          label: "Vibration",
          isOk: null, // [null, true, false]
          iconType: IconType.MaterialCommunityIcons,
          iconName: "vibrate"
        },
        {
          label: "Microphone",
          isOk: null, // [null, true, false],
          mic1Tested: false, // main mic 
          mic2Tested: false, // camcorder mic
          mic1Result: false,
          mic2Result: false,
          iconType: IconType.FontAwesome,
          iconName: "microphone"
        },
        {
          label: "Pixel",
          isOk: null, // [null, true, false],
          isTested: false,
          iconType: IconType.Feather,
          iconName: "smartphone"
        },
        {
          label: "Brightness",
          isOk: null, // [null, true, false],
          iconType: IconType.MaterialCommunityIcons,
          iconName: "brightness-4"
        },
        {
          label: "NFC",
          isOk: null, // [null, true, false],
          iconType: IconType.MaterialCommunityIcons,
          iconName: "cellphone-nfc"
        },
        {
          label: "Physical Condition",
          isOk: null, // [null, true, false],
          hard_scratch_on_screen: false,
          hard_scratch_on_body: false,
          body_dent: false,
          body_part_missing: false,
          iconType: IconType.FontAwesome5,
          iconName: "mobile"
        },
        {
          label: "Physical Button",
          isOk: null, // [null, true, false],
          volUp: null,
          volDown: null,
          backBtn: null,
          homeBtn: null,
          overviewBtn: null,
          iconType: IconType.MaterialIcons,
          iconName: "smart-button"
        },
        {
          label: "Touch Screen",
          isOk: null, // [null, true, false],
          damaged_boxes: -1,
          iconType: IconType.MaterialIcons,
          iconName: "touch-app"
        },
        {
            label: "View Report",
            iconType: IconType.Foundation,
            iconName: "results"
        }
    ],
    currentTestingItemIndex: 0
}

// Object.freeze(featuresObj)

// console.log("featuresObj con ", featuresObj);

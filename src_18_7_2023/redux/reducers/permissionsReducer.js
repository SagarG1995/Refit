import { IconType } from "react-native-dynamic-vector-icons"
import { SET_PERMISSIONS } from "../type"

const initialState = {
    permissions:  [
        {
          label: 'Camera',
          tag: 'camera',
          iconName: "camera",
          iconType: IconType.Entypo,
          isGranted: false
        },
        {
          label: 'Location',
          tag: 'location',
          iconName: "crosshairs-gps",
          iconType: IconType.MaterialCommunityIcons,
          isGranted: false
        },
        {
          label: 'Microphone',
          tag: 'microphone',
          iconName: "microphone",
          iconType: IconType.FontAwesome,
          isGranted: false
        },
        {
          label: 'Phone State',
          tag: 'phone_state',
          iconName: "phone-alt",
          iconType: IconType.FontAwesome5,
          isGranted: false
        },
        // {
        //   label: "Storage",
        //   tag: 'storage',
        //   iconName: "sd-storage",
        //   iconType: IconType.MaterialIcons,
        //   isGranted: false
        // },
        // {
        //   label: "Bluetooth",
        //   tag: 'bluetooth',
        //   iconName: "bluetooth",
        //   iconType: IconType.MaterialIcons,
        //   isGranted: false
        // },
      ]
}


function permissionsReducer (state = initialState, action){
    switch (action.type) {
        case SET_PERMISSIONS:            
            return { permissions: action.payload}
    
        default:
           return state
    }
}

export default permissionsReducer
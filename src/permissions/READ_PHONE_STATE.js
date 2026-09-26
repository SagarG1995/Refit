import { PermissionsAndroid } from 'react-native'
import DeviceInfo from 'react-native-device-info';

export const requestPhoneStatePermission = async () => {
    try {
       const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
            {
                title: 'Refit Needs Phone State Permission',
                message:
                    'Needs to get the phone state.',
                buttonNegative: 'Cancel',
                buttonPositive: 'OK',
            },
        ).catch(err => {
            console.log(err);
        })


        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            return true
        } else {
            
        }
    } catch (err) {
        console.warn(err);
    }
};
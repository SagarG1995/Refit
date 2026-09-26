import { NativeModules, PermissionsAndroid } from "react-native"
import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import AudioRecorderPlayer from 'react-native-audio-recorder-player';

const audioRecorderPlayer = new AudioRecorderPlayer();

class MicrophoneService {

    async _askPermission() {
        try {
            const grants = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            ]);

            console.log('write external stroage', grants);

            if (
                grants['android.permission.WRITE_EXTERNAL_STORAGE'] ===
                PermissionsAndroid.RESULTS.GRANTED &&
                grants['android.permission.READ_EXTERNAL_STORAGE'] ===
                PermissionsAndroid.RESULTS.GRANTED &&
                grants['android.permission.RECORD_AUDIO'] ===
                PermissionsAndroid.RESULTS.GRANTED
            ) {
                console.log('Permissions granted');
            } else {
                console.log('All required permissions not granted');
                return;
            }
        } catch (err) {
            console.warn(err);
            return;
        }
    }


    async _getData(_currentTestingItemIndex){
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        if( _featuresCollec[_currentTestingItemIndex].mic1Result === true && _featuresCollec[_currentTestingItemIndex].mic2Result === true ){
            _featuresCollec[_currentTestingItemIndex].isOk = true
        }else{
            _featuresCollec[_currentTestingItemIndex].isOk = false
        }

        store.dispatch(setFeaturesTestAction(_featuresCollec))
        return true
    }

}

export default new MicrophoneService()
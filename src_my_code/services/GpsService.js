import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import Geolocation from 'react-native-geolocation-service';
import AndroidOpenSettings from 'react-native-android-open-settings'
import { Alert } from 'react-native';


class GpsService {

    async _getData(_currentTestingItemIndex) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {

            const result = await this._getLocation()

            console.log("_getLocation  => ", result);
            if (result) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }

            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true

        } catch (error) {

            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true

        }

    }

    async _getLocation() {
        return new Promise(async (resolve, reject) => {
            await Geolocation.getCurrentPosition(
                (position) => {
                    console.log(position);
                    resolve(true)
                },
                (error) => {
                    // See error code charts below.
                    console.log(error.code, error.message);
                    if (error.code === 2) {
                        AndroidOpenSettings.locationSourceSettings()
                    }
                    else if (error.code === 3) {
                        AndroidOpenSettings.locationSourceSettings()
                    }
                    else {
                        reject(false)
                    }
                },
                { enableHighAccuracy: false, timeout: 15000, forceRequestLocation: true, forceLocationManager: true }
            );

        })
    }

}
export default new GpsService()
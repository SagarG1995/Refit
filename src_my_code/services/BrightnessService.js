import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { NativeModules } from "react-native"
import DeviceBrightness from '@adrianso/react-native-device-brightness';

const { BrightnessModule } = NativeModules

class BrightnessService {

    async _getData(_currentTestingItemIndex, status) {

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {


            _featuresCollec[_currentTestingItemIndex].isOk = status

            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        } catch (error) {

            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }

    }

    adjustBrightness(v) {
        DeviceBrightness.setBrightnessLevel(v);
    }

}
export default new BrightnessService()
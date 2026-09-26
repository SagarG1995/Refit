import { NativeModules, Vibration } from "react-native"
import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"

const { VibratorModule } = NativeModules

class VibrationService {
    async _getData(_currentTestingItemIndex, number) {

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        if (number === _featuresCollec[_currentTestingItemIndex].totalVibrated) {
            _featuresCollec[_currentTestingItemIndex].isOk = true
        } else {
            _featuresCollec[_currentTestingItemIndex].isOk = false
        }

        store.dispatch(setFeaturesTestAction(_featuresCollec))

        return true
    }

    randomIntFromInterval(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min)
    }

    async _startVibraion(_currentTestingItemIndex) {

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        const rndInt = this.randomIntFromInterval(2, 5)
        _featuresCollec[_currentTestingItemIndex].totalVibrated = rndInt

        if (rndInt == 2) {
            Vibration.vibrate([100, 2000, 500, 2000, 400], false)
        }
        if (rndInt == 3) {
            Vibration.vibrate([100, 1000, 300, 1000, 300, 2000, 300], false)
        }
        if (rndInt == 4) {
            Vibration.vibrate([100, 1000, 200, 1000, 300, 1000, 200, 1000, 200], false)
        }
        if (rndInt == 5) {
            Vibration.vibrate([100, 1000, 300, 1000, 200, 1000, 200, 1000, 200, 1000], false)
        }

        // setTimeout(() => {
            store.dispatch(setFeaturesTestAction(_featuresCollec))
        // }, 5000);
    }


}

export default new VibrationService()
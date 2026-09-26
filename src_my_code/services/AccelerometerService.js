
import { NativeModules } from "react-native"
import { store } from '../redux/store'
import { setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { setCurrentTestIndexAction } from "../redux/actions/featuresTestAction"

const { AccelerometerModule } = NativeModules

class AccelerometerService {

    async _getData(_currentTestingItemIndex) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {
            const response = await this._checkFeature()

            if (response) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }
            store.dispatch(setFeaturesTestAction(_featuresCollec))

            return true
            // const id = setTimeout(() => {
            //     store.dispatch(setCurrentTestIndexAction(_currentTestingItemIndex + 1))
            // }, 2000);


        } catch (error) {
            console.log('AccelerometerService error =====> ', error);
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))

            return true
            // const id = setTimeout(() => {
            //     store.dispatch(setCurrentTestIndexAction(_currentTestingItemIndex + 1))
            // }, 2000);

        }

    }

    async _checkFeature() {
        return new Promise(async (resolve, reject) => {

            await AccelerometerModule.hasAccelerometer().then(response => {
                if (response === true) {
                    resolve(true)
                }
            }).catch(error => {
                reject(false)
            })
        })
    }

}

export default new AccelerometerService()


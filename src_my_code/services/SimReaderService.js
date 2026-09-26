
import { NativeModules } from "react-native"
import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"

const { SimReaderModule } = NativeModules

class SimReaderService {


    async _getData(_currentTestingItemIndex) {

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {
            const response = await this._checkFeature()

            if (response.sim1 === true && response.sim2 === true) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }
            _featuresCollec[_currentTestingItemIndex].sim1Status = response.sim1
            _featuresCollec[_currentTestingItemIndex].sim2Status = response.sim2
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true

        } catch (error) {
            console.log('SimReaderService error =====> ', error);
            _featuresCollec[_currentTestingItemIndex].sim1Status = false
            _featuresCollec[_currentTestingItemIndex].sim2Status = false
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }
    }

    async _checkFeature() {

        let sim1_result = false
        let sim2_result = false

        return new Promise(async (resolve, reject) => {

            await SimReaderModule.getSim1Status().then(response => {
                sim1_result = true
            }).catch(error => {
                sim1_result = false
            })

            await SimReaderModule.getSim2Status().then(response => {
                sim2_result = true
            }).catch(error => {
                sim2_result = false
            })

            resolve({
                sim1: sim1_result,
                sim2: sim2_result
            })
        })
    }

}

export default new SimReaderService()
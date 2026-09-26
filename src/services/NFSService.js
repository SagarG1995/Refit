import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { NativeModules } from "react-native"
import NfcManager, { Ndef, NfcEvents, NfcTech } from 'react-native-nfc-manager';

const { NFCModule } = NativeModules


class NFSService {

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

        } catch (error) {
            console.log("nfc service error ===> ", error);
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }

    }


    async _checkFeature() {
        return new Promise(async (resolve, reject) => {

            const deviceIsSupported = await NfcManager.isSupported()
            if (deviceIsSupported) {
                resolve(true)
            }else{
                reject(false)
            }
        })
    }

}

export default new NFSService()
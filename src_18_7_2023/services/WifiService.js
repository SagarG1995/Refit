
import { NativeModules } from "react-native"
import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { alertWithButton } from "../helper/alert"

const { WifiModule } = NativeModules

class WifiService {


    async _getData(_currentTestingItemIndex, internet_connection_type) {

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {
            const response = (internet_connection_type === "wifi") ? true : await this._checkFeature()

            if (response) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true

        } catch (error) {
            console.log('WifiService error =====> ', error);
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }

    }

    async _checkFeature() {
        return new Promise(async (resolve, reject) => {

            await WifiModule.checkWifi().then(response => {
                if (response === true) {
                    resolve(true)
                } else {
                    reject(false)
                }
            }).catch(error => {
                console.log('error ==> ', error);
                if (error?.message === "turnon_manually") {
                    alertWithButton("Oops!", "Please turn on Wifi.", [
                        {
                            title: "Ok",
                            onPress: () => { }
                        }
                    ])
                } else {
                    reject(false)
                }
            })
        })
    }

}

export default new WifiService()
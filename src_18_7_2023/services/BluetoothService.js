
import { NativeModules, Linking } from "react-native"
import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import BluetoothStateManager from 'react-native-bluetooth-state-manager'
import { alertWithButton } from "../helper/alert"
const { BluetoothModule } = NativeModules


class BluetoothService {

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
            console.log('BluetoothService error =====> ', error);
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }

    }

    async _checkFeature() {
        return new Promise(async (resolve, reject) => {

            await BluetoothModule.checkBluetooth().then(response => {
                console.log('response  ',response);
                if (response === true) {
                    resolve(true)
                } else {
                    reject(false)
                }
            }).catch(error => {
                if (error?.message === "turnon_manually") {
                    alertWithButton("Oops!", "Please turn on bluetooth.", [
                        {
                            title: "Ok",
                            onPress: () => BluetoothStateManager.openSettings().then(response => {
                            }).catch(error => {
                                reject(false)
                            })
                        }
                    ])

                } else {
                    reject(false)
                }

            })
        })
    }

}

export default new BluetoothService()


// Linking.sendIntent("android.settings.BLUETOOTH_SETTINGS");

/*



                            */
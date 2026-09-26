import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'
import AndroidOpenSettings from 'react-native-android-open-settings'
import { store } from '../redux/store'
import { setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { setCurrentTestIndexAction } from "../redux/actions/featuresTestAction"
import { NativeModules } from 'react-native'
import { alertWithButton } from '../helper/alert'


const rnBiometrics = new ReactNativeBiometrics()

class BiometricService {

    async _getData(_currentTestingItemIndex, bio_type = '') {

        const biometric_type = (bio_type === "finger") ? BiometryTypes.Biometrics : (bio_type === "face") ? BiometryTypes.FaceID : BiometryTypes.TouchID

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {

            const sensor_response = await this._sensorAvailable(biometric_type)

            if (sensor_response) {

                if (bio_type === "finger") {
                    const test_response = await this._checkFingerPrint()
                    if (test_response) {
                        _featuresCollec[_currentTestingItemIndex].isOk = true
                        store.dispatch(setFeaturesTestAction(_featuresCollec))
                        return true

                    } else {
                        _featuresCollec[_currentTestingItemIndex].isOk = false
                        store.dispatch(setFeaturesTestAction(_featuresCollec))
                        return true
                    }
                }

            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
                store.dispatch(setFeaturesTestAction(_featuresCollec))
                return true

            }

        } catch (error) {
            console.log(error);
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true

        }



    }

    async _sensorAvailable(biometric_type) {

        return new Promise((resolve, reject) => {
            rnBiometrics.isSensorAvailable()
                .then((resultObject) => {
                    const { available, biometryType } = resultObject

                    // console.log('_sensorAvailable  ===> ',resultObject);

                    if (available && biometryType === biometric_type) {
                        resolve(true)
                    } else if (available && biometryType === biometric_type) {
                        resolve(true)
                    } else if (available && biometryType === biometric_type) {
                        resolve(true)
                    }
                    else {
                        console.log('resultObject ', resultObject);
                       
                        if (resultObject?.error === "BIOMETRIC_ERROR_NONE_ENROLLED") {
                            alertWithButton("Biometric not enrolled","Please go to settings to setup.",[
                                {
                                    text: "Cancel",
                                    onPress: () => {},
                                    style: 'cancel',
                                },
                                {
                                    text: "Ok",
                                    onPress: () => AndroidOpenSettings.biometricSettings()
                                }
                            ])
                        } else if (resultObject?.error === "BIOMETRIC_ERROR_HW_UNAVAILABLE") {
                            reject(false)
                        } else{
                            reject(false)
                        }                     
                    }
                })
        })
    }

//

    _checkFingerPrint() {
        return new Promise(async (resolve, reject) => {

            rnBiometrics.simplePrompt({ promptMessage: 'Confirm fingerprint' })
                .then((resultObject) => {
                    const { success } = resultObject

                    if (success) {
                        console.log('successful biometrics provided')
                        resolve(true)
                    } else {
                        console.log('user cancelled biometric prompt')
                        reject(false)
                    }
                })
                .catch(async () => {
                    // console.log('biometrics failed')
                    // const keyExists = await this._checkKeyExists()
                    // console.log('keyExists',keyExists);
                    // if (!keyExists) {
                    //     // const createsig = await this._createSignature()
                    //     // if (createsig) {
                    //     //     resolve(true)
                    //     // } else {
                    //     //     reject(false)
                    //     // }
                    // } else {
                    reject(false)
                    // }

                })
        })
    }

    async _checkKeyExists() {
        return new Promise(async (resolve, reject) => {
            await rnBiometrics.biometricKeysExist()
                .then((resultObject) => {
                    const { keysExist } = resultObject

                    if (keysExist) {
                        resolve(true)
                        console.log('Keys exist')
                    } else {
                        console.log('Keys do not exist or were deleted')
                        reject(false)
                    }
                }).catch(err => {
                    console.log('err ==> ', err);
                })
        })
    }

    async _createSignature() {
        alert(1)
        let epochTimeSeconds = Math.round((new Date()).getTime() / 1000).toString()
        let payload = epochTimeSeconds + 'refitApp'

        return new Promise(async (resolve, reject) => {
            await rnBiometrics.createSignature({
                promptMessage: 'Sign in',
                payload: payload
            })
                .then((resultObject) => {
                    const { success, signature } = resultObject

                    if (success) {
                        resolve(true)
                        console.log('Keys created.......')
                    } else {
                        console.log('key not created ......... x')
                        reject(false)
                    }
                })
        })
    }



}

export default new BiometricService()
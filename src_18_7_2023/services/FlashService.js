import { store } from '../redux/store'
import { setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { setCurrentTestIndexAction } from "../redux/actions/featuresTestAction"
import Torch from 'react-native-torch';

class FlashService {

    async _getData(_currentTestingItemIndex) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {

            const response = await this._switchTorch(_currentTestingItemIndex)

            if (response) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true


        } catch (error) {
            Torch.switchState(false);
            console.log("error => ", error);
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }
    }

    async _switchTorch(_currentTestingItemIndex) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        return new Promise(async (resolve, reject) => {
            try {

                const cameraAllowed = await Torch.requestCameraPermission(
                    'Flash Permissions', // dialog title
                    'We require camera permissions to use the torch on the back of your phone.' // dialog body
                );

                if (cameraAllowed) {
                    Torch.switchState(true);
                    _featuresCollec[_currentTestingItemIndex].isFlashOn = true
                    store.dispatch(setFeaturesTestAction(_featuresCollec))

                    setTimeout(() => {
                        Torch.switchState(false);
                        _featuresCollec[_currentTestingItemIndex].isFlashOn = false
                        store.dispatch(setFeaturesTestAction(_featuresCollec))
                        resolve(true)
                    }, 800);
                }

            } catch (error) {
                reject(error)
            }
        })
    }
}

export default new FlashService()
import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"


class LockScreenService {

    async _getData(status, _currentTestingItemIndex) {
        // console.log('_currentTestingItemIndex', _currentTestingItemIndex);
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {

            if (status) {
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
   
}

export default new LockScreenService()
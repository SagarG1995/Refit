import { store } from '../redux/store'
import { setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { setCurrentTestIndexAction } from "../redux/actions/featuresTestAction"


class PhysicalButtonService {

    async _getData(_currentTestingItemIndex) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        const item = _featuresCollec[_currentTestingItemIndex]

        if (
            item.volUp === true &&
            item.volDown === true &&
            item.backBtn === true &&
            item.homeBtn === true) {

            _featuresCollec[_currentTestingItemIndex].isOk = true
        } else {
            _featuresCollec[_currentTestingItemIndex].isOk = false
        }

        store.dispatch(setFeaturesTestAction(_featuresCollec))
        return true
    }

    async _buttonState(_currentTestingItemIndex, button_type) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]


        if (button_type == "volUp") {
            _featuresCollec[_currentTestingItemIndex].volUp = true
        }
        else if (button_type == "volDown") {
            _featuresCollec[_currentTestingItemIndex].volDown = true
        }

        else if (button_type == "backBtn") {
            _featuresCollec[_currentTestingItemIndex].backBtn = true
        }
        else if (button_type == "homeBtn") {
            _featuresCollec[_currentTestingItemIndex].homeBtn = true
        }
        else if (button_type == "overviewBtn") {
            _featuresCollec[_currentTestingItemIndex].overviewBtn = true
        }

        store.dispatch(setFeaturesTestAction(_featuresCollec))

    }

}

export default new PhysicalButtonService()
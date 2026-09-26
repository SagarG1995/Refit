import { store } from '../redux/store'
import { setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { setCurrentTestIndexAction } from "../redux/actions/featuresTestAction"


class PhysicalConditionService {

    async _getData(_currentTestingItemIndex, obj) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]


        _featuresCollec[_currentTestingItemIndex].isOk = obj.all_ok
        _featuresCollec[_currentTestingItemIndex].body_dent = obj.body_dent
        _featuresCollec[_currentTestingItemIndex].body_part_missing = obj.body_part_missing
        _featuresCollec[_currentTestingItemIndex].hard_scratch_on_body = obj.hard_scratch_on_body
        _featuresCollec[_currentTestingItemIndex].hard_scratch_on_screen = obj.hard_scratch_on_screen

        store.dispatch(setFeaturesTestAction(_featuresCollec))
        return true

    }
}

export default new PhysicalConditionService()
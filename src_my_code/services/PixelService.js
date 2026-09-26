import { store } from '../redux/store'
import { setFeaturesTestAction } from "../redux/actions/featuresTestAction"


class PixelService {

    async _getData(_currentTestingItemIndex, index) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]
        _featuresCollec[_currentTestingItemIndex].options.forEach(item => item.isSelected = false)
        try {

            if(_featuresCollec[_currentTestingItemIndex].options[index].tag === "working"){
                _featuresCollec[_currentTestingItemIndex].isOk = true
            }else{
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }
            _featuresCollec[_currentTestingItemIndex].options[index].isSelected = true
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true

        } catch (error) {
            _featuresCollec[_currentTestingItemIndex].isOk = status
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }
    }
}

export default new PixelService()
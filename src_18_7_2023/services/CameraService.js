import { store } from '../redux/store'
import { setFeaturesTestAction } from "../redux/actions/featuresTestAction"

class CameraService{

    async _getData(_currentTestingItemIndex){

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {            
            const filter = _featuresCollec[_currentTestingItemIndex].options.filter(item => (item.tag === "camera_ok"))[0]
            console.log(filter);
            if(filter.isSelected){
                _featuresCollec[_currentTestingItemIndex].isOk = true
            }else{
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }
            
            store.dispatch(setFeaturesTestAction(_featuresCollec))
           return true
            
        } catch (error) {
            return true
        }
    }

    async updateOption(index, _currentTestingItemIndex){
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        if (_featuresCollec[_currentTestingItemIndex].options[index].tag === "camera_ok") {
            _featuresCollec[_currentTestingItemIndex].options.forEach(item => item.isSelected = false)
            _featuresCollec[_currentTestingItemIndex].options[index].isSelected = true
        } else {
            _featuresCollec[_currentTestingItemIndex].options.filter(item => (item.tag === "camera_ok"))[0].isSelected = false
            _featuresCollec[_currentTestingItemIndex].options[index].isSelected = true
        }
        store.dispatch(setFeaturesTestAction(_featuresCollec))
    }
}

export default new CameraService()
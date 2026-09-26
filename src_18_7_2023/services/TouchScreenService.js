import {store} from '../redux/store';
import {
  setCurrentTestIndexAction,
  setFeaturesTestAction,
} from '../redux/actions/featuresTestAction';

class TouchScreenService {
  async _getData(_currentTestingItemIndex, response_index) {
    console.log('_currentTestingItemIndex', _currentTestingItemIndex);
    console.log('response_index', response_index);
    const features = store.getState().testFeaturesReducer.features;
    let _featuresCollec = [...features];
    console.log('_featuresCollec', JSON.stringify(_featuresCollec));
    if (_featuresCollec[_currentTestingItemIndex].box_filled === 0) {
      return;
    }

    _featuresCollec[_currentTestingItemIndex].options[
      response_index
    ].isSelected = true;

    if (
      _featuresCollec[_currentTestingItemIndex].options[response_index].tag ===
      'working'
    ) {
      _featuresCollec[_currentTestingItemIndex].isOk = true;
    } else {
      _featuresCollec[_currentTestingItemIndex].isOk = false;
    }

    store.dispatch(setFeaturesTestAction(_featuresCollec));
    return true;
  }
}

export default new TouchScreenService();

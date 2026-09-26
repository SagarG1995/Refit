import Orientation from 'react-native-orientation';
import {store} from '../redux/store';
import {
  setCurrentTestIndexAction,
  setFeaturesTestAction,
} from '../redux/actions/featuresTestAction';
import {navigationRef} from '../helper/NavigationRoot';

class ScreenOrientationService {
  async _getData(_currentTestingItemIndex, screenName = null) {
    console.log('screenName from service ', screenName);
    const features = store.getState().testFeaturesReducer.features;
    let _featuresCollec = [...features];

    let orientation = '';

    try {
      setTimeout(() => {
        navigationRef.navigate('Rotate', {
          shouldRotate: true,
          screenName: screenName,
          index: _currentTestingItemIndex,
        });
      }, 1000);

      setTimeout(async () => {
        orientation = await this._getOrientation();
        if (orientation) {
          _featuresCollec[_currentTestingItemIndex].isOk = true;
        } else {
          _featuresCollec[_currentTestingItemIndex].isOk = false;
        }
        store.dispatch(setFeaturesTestAction(_featuresCollec));
        return true;
      }, 1500);
    } catch (error) {
      _featuresCollec[_currentTestingItemIndex].isOk = false;
      store.dispatch(setFeaturesTestAction(_featuresCollec));
      return true;
    }
  }

  _getOrientation = async () => {
    return new Promise(async (resolve, reject) => {
      await Orientation.getOrientation((err, orientation) => {
        if (err === null) {
          resolve(true);
        } else {
          reject(false);
        }
      });
    });
  };
}
export default new ScreenOrientationService();

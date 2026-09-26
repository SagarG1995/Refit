//ProximityService

import { NativeModules, DeviceEventEmitter } from 'react-native';
import { store } from '../redux/store';
import { setFeaturesTestAction } from '../redux/actions/featuresTestAction';
import { setCurrentTestIndexAction } from '../redux/actions/featuresTestAction';

const { ProximityModule } = NativeModules;

class ProximityService {
  async _getData(_currentTestingItemIndex) {
    const features = store.getState().testFeaturesReducer.features;
    let _featuresCollec = [...features];

    try {
      const checkSensorRes = await this._checkSensor();

      if (checkSensorRes) {
        _featuresCollec[_currentTestingItemIndex].sensorFound = true;
        store.dispatch(setFeaturesTestAction(_featuresCollec));
        const response = await this.handleProximityModal(_currentTestingItemIndex);
        console.log("handleProximityModal response  ", response);
        if (response) {
          _featuresCollec[_currentTestingItemIndex].isOk = true;
        } else {
          _featuresCollec[_currentTestingItemIndex].isOk = false;
        }
        _featuresCollec[_currentTestingItemIndex].sensorFound = false;
        // _featuresCollec[_currentTestingItemIndex].sensorReadTimer = 0;
        store.dispatch(setFeaturesTestAction(_featuresCollec));
        return true;
      } else {
        _featuresCollec[_currentTestingItemIndex].isOk = false;
        _featuresCollec[_currentTestingItemIndex].sensorFound = false;
        // _featuresCollec[_currentTestingItemIndex].sensorReadTimer = 0;
        store.dispatch(setFeaturesTestAction(_featuresCollec));
        return true;
      }
    } catch (error) {
      console.log('ProximityService  ', error);
      _featuresCollec[_currentTestingItemIndex].isOk = false;
      _featuresCollec[_currentTestingItemIndex].sensorFound = false;
      // _featuresCollec[_currentTestingItemIndex].sensorReadTimer = 0;
      store.dispatch(setFeaturesTestAction(_featuresCollec));
      return true;
    }
  }

  async _checkSensor() {
    return new Promise(async (resolve, reject) => {
      await ProximityModule.checkProximitySensor()
        .then(response => {
          if (response === true) {
            resolve(true);
          }
        })
        .catch(error => {
          reject(false);
        });
    });
  }

  handleProximityModal = async _currentTestingItemIndex => {
    const features = store.getState().testFeaturesReducer.features;
    let _featuresCollec = [...features];
    const sensorReadTimeLapse =
      _featuresCollec[_currentTestingItemIndex].sensorReadTimeLapse;


    return new Promise((resolve, reject) => {
      ProximityModule.startListening();

      let second = 0
      let timer = setInterval(() => {
        if (second === sensorReadTimeLapse) {
          ProximityModule.stopListening();
          subscription.remove();
          clearInterval(timer)
          reject(false);
        } else {
          second += 1
          console.log(second);
        }
      }, 1000);

      let subscription = DeviceEventEmitter.addListener(
        'proximityChanged',
        event => {
          const proximityValue = event.proximity;

          if (proximityValue === 0) {
            ProximityModule.stopListening();
            subscription.remove();
            clearInterval(timer)
            resolve(true);
          }
          // const currentTimer =
          //   _featuresCollec[_currentTestingItemIndex].sensorReadTimer;


          // if (currentTimer !== sensorReadTimeLapse) {
          //   if (proximityValue === 0) {
          //     ProximityModule.stopListening();
          //     subscription.remove();
          //     resolve(true);
          //   }
          // } else if (currentTimer === sensorReadTimeLapse) {
          //   alert('timer up')
          //   ProximityModule.stopListening();
          //   subscription.remove();
          //   reject(false);
          // }
        },
      );
    });
  };
}

export default new ProximityService();

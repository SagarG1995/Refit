import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import { NativeModules } from 'react-native'

const { EarpieceModule } = NativeModules;

class RecieverService {

    async _getData(_currentTestingItemIndex) {
    
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {
            const response = await this._startPlaying(_currentTestingItemIndex)
            console.log('response  ',response);
            if (response) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
                store.dispatch(setFeaturesTestAction(_featuresCollec))
                return true
            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
                store.dispatch(setFeaturesTestAction(_featuresCollec))
                return true
            }
        } catch (error) {
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }

    }

    _startPlaying(_currentTestingItemIndex) {

        return new Promise((resolve, reject) => {
            try {

                EarpieceModule.play();
               
                timer = setInterval(() => {
                    const features = store.getState().testFeaturesReducer.features
                    let _featuresCollec = [...features]

                    if (_featuresCollec[_currentTestingItemIndex].second === _featuresCollec[_currentTestingItemIndex].timeLapse) {
                        clearInterval(timer)
                        _featuresCollec[_currentTestingItemIndex].second = 0
                        EarpieceModule.stop();
                        store.dispatch(setFeaturesTestAction(_featuresCollec))
                        resolve(true)
                    } else {
                        _featuresCollec[_currentTestingItemIndex].second += 1
                        store.dispatch(setFeaturesTestAction(_featuresCollec))
                    }
                }, 1000);

            } catch (error) {
                EarpieceModule.stop();
                console.log("player err ", error);
                reject(false)
            }
        })

    }
}

export default new RecieverService()
// second += 1
// if (second === 8) {
//     if (music_status) {
//         music.stop(() => { }, err => { console.log('stop err', err) });
//         resolve(true)
//     } else {
//         reject(false)
//     }

//     second = 0
//     clearInterval(timer)
// }
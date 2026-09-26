import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
var Sound = require("react-native-sound");

Sound.setCategory("Playback");

var music = new Sound("voicenote.mp3", Sound.MAIN_BUNDLE, (error) => {
    if (error) {
        console.log("failed to load the sound", error);
        return;
    }
});

class SpeakerService {

    async _getData(_currentTestingItemIndex) {

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {
            const response = await this._startPlaying(_currentTestingItemIndex)
            if (response) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
                store.dispatch(setFeaturesTestAction(_featuresCollec))
                return true
            }else{
                _featuresCollec[_currentTestingItemIndex].isOk = false
                store.dispatch(setFeaturesTestAction(_featuresCollec))
                return true
            }
        } catch (error) {
            _featuresCollec[_currentTestingItemIndex].isOk = true
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }

    }

    _startPlaying(_currentTestingItemIndex) {


        let timer = null       
        let music_status = false

        return new Promise((resolve, reject) => {
            try {
                music.play((success) => {
                    if (success) {
                        console.log('successfully finished playing');
                        music_status = true
                    } else {
                        console.log('playback failed due to audio decoding errors');
                        music_status = false
                    }
                });
                music.setVolume(1);

                timer = setInterval(() => {
                    const features = store.getState().testFeaturesReducer.features
                    let _featuresCollec = [...features]

                    if(_featuresCollec[_currentTestingItemIndex].second === _featuresCollec[_currentTestingItemIndex].timeLapse){
                        clearInterval(timer)
                        _featuresCollec[_currentTestingItemIndex].second = 0
                        music.stop(() => { console.log("music stopped") }, err => { console.log('stop err', err) });
                        store.dispatch(setFeaturesTestAction(_featuresCollec))
                        resolve(true)
                    }else{
                        _featuresCollec[_currentTestingItemIndex].second += 1
                        store.dispatch(setFeaturesTestAction(_featuresCollec))                        
                    }
                }, 1000);

            } catch (error) {
                music.stop(() => { console.log("music stopped") }, err => { console.log('stop err', err) });
                reject(false)
            }
        })

    }
}

export default new SpeakerService()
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
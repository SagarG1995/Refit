import { ToastAndroid } from 'react-native';
import { store } from '../redux/store'
import { setCurrentTestIndexAction, setFeaturesTestAction } from "../redux/actions/featuresTestAction"
import AudioJackManager from 'react-native-audio-jack';
var Sound = require("react-native-sound");

Sound.setCategory("Playback");

var music = new Sound("voicenote.mp3", Sound.MAIN_BUNDLE, (error) => {
    if (error) {
        console.log("failed to load the sound", error);
        return;
    }
});

class HeadphoneService {

    async _getData(_currentTestingItemIndex) {

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {
            const response = await this._checkFeature(_currentTestingItemIndex)
            console.log('head response ' , response);
            
            if (response) {
                _featuresCollec[_currentTestingItemIndex].isOk = true
            } else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
            }
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true

        } catch (error) {
            console.log('headphone error =====> ', error);
            _featuresCollec[_currentTestingItemIndex].isOk = false
            store.dispatch(setFeaturesTestAction(_featuresCollec))
            return true
        }
    }

  
    async _checkFeature(_currentTestingItemIndex) {
        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        return new Promise(async (resolve, reject) => {

            const isPluggedin = await AudioJackManager.isPluggedIn()
            var audioJackListener = AudioJackManager.addListener(async({ isPluggedIn }) =>                
                {
                    if(isPluggedIn){
                        ToastAndroid.show("plugged in.", ToastAndroid.SHORT)
                        _featuresCollec[_currentTestingItemIndex].isPluggedIn = true
                        store.dispatch(setFeaturesTestAction(_featuresCollec))
                        
                        setTimeout(() => {
                            audioJackListener.remove(); 
                            resolve(true)
                        }, _featuresCollec[_currentTestingItemIndex].timeLapse*1000 );   
                                           
                    }else{
                        ToastAndroid.show("Please plugged in headphone", ToastAndroid.SHORT)
                    }
                }
            );

            if (!isPluggedin) {
                ToastAndroid.show("Please plugged in headphone", ToastAndroid.SHORT)
            } else {
                console.log("else");
                _featuresCollec[_currentTestingItemIndex].isPluggedIn = true
                store.dispatch(setFeaturesTestAction(_featuresCollec))
                setTimeout(() => {
                    resolve(true)
                }, _featuresCollec[_currentTestingItemIndex].timeLapse * 1000 );  
            }
        })
    }

}

export default new HeadphoneService()



  // _startPlaying(_currentTestingItemIndex) {


    //     let timer = null       

    //     return new Promise((resolve, reject) => {
    //         try {
    //             music.play((success) => {
    //                 if (success) {
    //                     console.log('successfully finished playing');                     
    //                 } else {
    //                     console.log('playback failed due to audio decoding errors');                     
    //                 }
    //             });

    //             music.setVolume(1);

    //             timer = setInterval(() => {
                   
    //                 const features = store.getState().testFeaturesReducer.features
    //                 let _featuresCollec = [...features]

    //                 if(_featuresCollec[_currentTestingItemIndex].second === _featuresCollec[_currentTestingItemIndex].timeLapse){
    //                     clearInterval(timer)
    //                     _featuresCollec[_currentTestingItemIndex].second = 0
    //                     music.stop(() => { console.log("music stopped") }, err => { console.log('stop err', err) });
    //                     store.dispatch(setFeaturesTestAction(_featuresCollec))
                        
    //                     resolve(true)
    //                 }else{
    //                     _featuresCollec[_currentTestingItemIndex].second += 1
    //                     store.dispatch(setFeaturesTestAction(_featuresCollec))                        
    //                 }
    //             }, 1000);

    //         } catch (error) {
    //             music.stop(() => { console.log("music stopped") }, err => { console.log('stop err', err) });
    //             reject(false)
    //         }
    //     })

    // }

import { setCurrentTestIndexAction, setFeaturesTestAction } from '../redux/actions/featuresTestAction'
import { store } from '../redux/store'

class NetworkConnectivityService {

    constructor() {
        this.sim_reader = store.getState().testFeaturesReducer.features.filter((item) => item.label === "Sim Reader")[0]
    }

    async _getData(_currentTestingItemIndex, sim_index, calling_state) {

        if (sim_index === 0) {
            return false
        }

        const features = store.getState().testFeaturesReducer.features
        let _featuresCollec = [...features]

        try {
            
            if (this.sim_reader.sim1Status && this.sim_reader.sim2Status) { // check if both sim is working
                
                let sim1_res = false, sim2_res = false
                if (sim_index === 1) {
                    sim1_res = await this._getSIM1Status(calling_state)                  
                    _featuresCollec[_currentTestingItemIndex].sim1Connection = sim1_res
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                }

                if (sim_index == 2) {
                    sim2_res = await this._getSIM2Status(calling_state)
                    _featuresCollec[_currentTestingItemIndex].sim2Connection = sim2_res
                    _featuresCollec[_currentTestingItemIndex].isOk = (_featuresCollec[_currentTestingItemIndex].sim1Connection === true && sim2_res === true) ? true : false  // final result taken and move to next
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                    return true
                }
            }

            if (this.sim_reader.sim1Status && !this.sim_reader.sim2Status) { // only sim 1 working
                if (sim_index === 1) {
                    const result = await this._getSIM1Status(calling_state)
                    _featuresCollec[_currentTestingItemIndex].isOk = result // final result taken and move to next
                    _featuresCollec[_currentTestingItemIndex].sim1Connection = result
                    _featuresCollec[_currentTestingItemIndex].sim2Connection = false
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                    return true
                }
            }

            if (!this.sim_reader.sim1Status && this.sim_reader.sim2Status) { // only sim 2 working
                if (sim_index === 2) {
                    const result = await this._getSIM2Status(calling_state)
                    _featuresCollec[_currentTestingItemIndex].isOk = result // final result taken and move to next
                    _featuresCollec[_currentTestingItemIndex].sim2Connection = result
                    _featuresCollec[_currentTestingItemIndex].sim1Connection = false
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                    return true
                }
            }

        } catch (error) {

        }


    }

    async _getSIM1Status(calling_state) {
        if (calling_state) {
            if (this.sim_reader.sim1Status) {
                return true
            }
        } else {
            return false
        }
    }

    async _getSIM2Status(calling_state) {
        if (calling_state) {
            if (this.sim_reader.sim2Status) {
                return true
            }
        } else {
            return false
        }
    }

}

export default new NetworkConnectivityService()


/**
 * 
 *  if (status === true) {

                if (sim_index === 1 && sim_reader.sim2Status === false) { // SIM 2 error
                    _featuresCollec[_currentTestingItemIndex].isOk = true
                    _featuresCollec[_currentTestingItemIndex].sim1Connection = true
                    _featuresCollec[_currentTestingItemIndex].sim2Connection = false
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                    setTimeout(() => {
                        store.dispatch(setCurrentTestIndexAction(_currentTestingItemIndex + 1))
                    }, 1000);
                }
                else if (sim_index === 1 && sim_reader.sim2Status === true) {
                    _featuresCollec[_currentTestingItemIndex].isOk = true
                    _featuresCollec[_currentTestingItemIndex].sim1Connection = true
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                    if (_featuresCollec[_currentTestingItemIndex].sim2Connection === true) {
                        setTimeout(() => {
                            store.dispatch(setCurrentTestIndexAction(_currentTestingItemIndex + 1))
                        }, 1000);
                    }
                }
                else if (sim_index === 2 && sim_reader.sim1Status === false) { // SIM 1 error
                    _featuresCollec[_currentTestingItemIndex].isOk = true
                    _featuresCollec[_currentTestingItemIndex].sim1Connection = false
                    _featuresCollec[_currentTestingItemIndex].sim2Connection = true
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                    setTimeout(() => {
                        store.dispatch(setCurrentTestIndexAction(_currentTestingItemIndex + 1))
                    }, 1000);
                }
                else if (sim_index === 2 && sim_reader.sim1Status === true) {

                    _featuresCollec[_currentTestingItemIndex].isOk = true
                    _featuresCollec[_currentTestingItemIndex].sim2Connection = true
                    store.dispatch(setFeaturesTestAction(_featuresCollec))
                    if (_featuresCollec[_currentTestingItemIndex].sim1Connection === true) {
                        setTimeout(() => {
                            store.dispatch(setCurrentTestIndexAction(_currentTestingItemIndex + 1))
                        }, 1000);
                    }

                }

            }
            else {
                _featuresCollec[_currentTestingItemIndex].isOk = false
                _featuresCollec[_currentTestingItemIndex].sim1Connection = false
                _featuresCollec[_currentTestingItemIndex].sim2Connection = false
                store.dispatch(setFeaturesTestAction(_featuresCollec))
                setTimeout(() => {
                    store.dispatch(setCurrentTestIndexAction(_currentTestingItemIndex + 1))
                }, 1000);
            }
 */
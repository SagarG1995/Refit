import { RESET_TEST_FEATURES, SET_FEATURES_TEST, SET_INTERVAL_ID, SET_RUNNING_TEST_INDEX, SET_TIME_OUT_ID } from "../type"


export const setFeaturesTestAction = data => {    
    return{
        type: SET_FEATURES_TEST,
        payload: data
    }
}

export const setCurrentTestIndexAction = data => {    
    return{
        type: SET_RUNNING_TEST_INDEX,
        payload: data
    }
}

export const resetTestAction = data => {  
    return{
        type: RESET_TEST_FEATURES,
        payload: data
    }
}
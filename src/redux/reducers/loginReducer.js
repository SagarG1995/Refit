import { ON_LOGGED_IN } from "../type"

const initialState = {
    isLoggedin: false,
    userid: "",
}

function loginreducer(state = initialState, action) {

    switch (action.type) {
        case ON_LOGGED_IN:            
            return {...state, isLoggedin: action.payload.isLoggedin, userid:  action.payload.userid }
    
        default:
           return state
    }
}

export default loginreducer
import { SET_LOADER } from "../type"

const initialState = {
    loading: false
}

function commonReducer(state = initialState, action) {

    switch (action.type) {
        case SET_LOADER:
            return { loading: action.payload }

        default:
            return state
    }

}

export default commonReducer
import { SET_DASHBOARD_DATA } from "../type";

const initialState = {
    phone_details: {
        brand: "",
        model: "",
        name: "",
        imei: "",
        deviceID: "",
        ram: "",
        storage: "",
        charging: false
    }
}

function dashboardReducer(state = initialState, action) {

    switch (action.type) {
        case SET_DASHBOARD_DATA:
            return { phone_details: action.payload }

        default:
            return state
    }

}

export default dashboardReducer
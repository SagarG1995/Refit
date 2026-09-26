import { SET_DASHBOARD_DATA } from "../type"

export const setDashboardDataAction = data => {    
    return{
        type: SET_DASHBOARD_DATA,
        payload: data
    }
}
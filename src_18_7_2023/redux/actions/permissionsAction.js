import { SET_PERMISSIONS } from "../type"


export const setPermissionAction = data => {
    return{
        type: SET_PERMISSIONS,
        payload: data
    }
}
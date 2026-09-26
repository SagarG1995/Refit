import { SET_LOADER } from "../type"


export const  setLoaderAction = data => {
    return{
        type: SET_LOADER,
        payload: data
    }
}
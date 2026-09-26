import { ON_LOGGED_IN } from "../type"


export const onLoginAction = data => {
    return{
        type: ON_LOGGED_IN,
        payload: data
    }
}
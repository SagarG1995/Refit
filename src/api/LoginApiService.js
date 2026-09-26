const Base = require("./Base");
import { alertMessage } from '../helper/alert';
import { onLoginAction } from '../redux/actions/loginAction';
import {LOGIN_SLUG} from './slug'
import {store} from '../redux/store'
import {ToastAndroid} from 'react-native'

class LoginApiService extends Base{

    login(param){
        return new Promise((resolve, reject) => {
            //  let header = {"Content-Type": "application/json"}
            this.post(LOGIN_SLUG, param).then(response => {
                
                if(response.error){                    
                    alertMessage("Oops!", response?.message )
                }else{
                    ToastAndroid.show('Successfully login !!!', ToastAndroid.SHORT);
                    store.dispatch(onLoginAction({
                        isLoggedin: true,
                        userid: response.data?.user_id
                    }))
                }

            }).catch(error => {
                console.log('error => ', error);
                alertMessage("Oops!", error?.message )
            })
        })
    }
}

export default new LoginApiService()
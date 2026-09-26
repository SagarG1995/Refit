import { alertMessage } from "../helper/alert";
import Base from "./Base";
import { IMEI_SLUG } from "./slug";
import {ToastAndroid} from 'react-native'


class IMEIApiService extends Base{

    imeiupload(param){
        return new Promise((resolve, reject) => {
            this.post(IMEI_SLUG, param).then(response => {
                
                if(response.error){                    
                    alertMessage("Oops!", response?.message )
                }else{
                    ToastAndroid.show('Successfully Uploaded !!!', ToastAndroid.SHORT);
                    resolve(true)
                }

            }).catch(error => {
                console.log('error => ', error);
                reject(false)
            })
        })
    }
}

export default new IMEIApiService()
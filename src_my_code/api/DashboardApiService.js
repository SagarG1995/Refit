import { alertMessage } from "../helper/alert";
import { DISK_SPACE_SLUG } from "./slug";
import {ToastAndroid} from 'react-native'

const Base = require("./Base");


class DashboardApiService extends Base{

    saveDiskSpace(param){
        return new Promise((resolve, reject) => {
            this.post(DISK_SPACE_SLUG, param).then(response => {
               
                console.log(response);
                if(response.error){                    
                    alertMessage("Oops!", response?.message )
                }else{
                    ToastAndroid.show('Successfully updated!!!', ToastAndroid.SHORT);
                }

            }).catch(error => {
                console.log('error => ', error);
            })
        })
    }
}

export default new DashboardApiService()
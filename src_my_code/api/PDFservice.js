import { Linking, ToastAndroid } from 'react-native'
import { alertMessage } from "../helper/alert";
import { PDF_GENERATE_SLUG } from "./slug";

const Base = require("./Base");


class PDFservice extends Base {

    generate(param) {
        // console.log('param  ===> ',JSON.stringify(param));
        return new Promise((resolve, reject) => {
            // let header = {"Content-Type": "application/json"}
            this.post(PDF_GENERATE_SLUG, param).then(response => {
                
                if (response.error) {
                    alertMessage("Oops!", response?.message)
                } else {
                    ToastAndroid.show('Successfully Generated !!!', ToastAndroid.SHORT);
                    Linking.canOpenURL(response?.data?.pdf_url).then(res => {
                        console.log('====================================');
                        console.log(response?.data?.pdf_url);
                        console.log('====================================');
                        // Linking.openURL(response?.data?.pdf_url);
                    }).catch(err => {
                        alertMessage("Oops!", err)
                    })  
                    resolve(true)                  
                }

            }).catch(error => {
                alertMessage("Oops!", error?.message)
            })
        })
    }
}

export default new PDFservice()
const axios = require('axios').default;
const config = require("./config/refit.config")
import { setLoaderAction } from '../redux/actions/commonAction';
import {store} from '../redux/store'

class Base {
    constructor() {

        this.http = {}
        this.#init()
    }

    #commonHeader = {
        'Access-Control-Allow-Origin': '*',
        'Accept': 'application/json',
        "Content-Type": "multipart/form-data",
        "Client-Service": "app-client",
        "Auth-Key": "refitrepairapi"
    }

    #init = async () => {
        this.http = await axios.create({
            baseURL: config.serviceUrl,
        })
        //request interceptor
        this.http.interceptors.request.use(data => {
             console.log("request =====> ", JSON.stringify(data));        
            return data
        }, (error) => {
            return Promise.reject(error)
        })

        //response interceptor
        this.http.interceptors.response.use(response => {
            //  console.log("response =====> ", JSON.stringify(response));
            return response;
        }, (error) => {
            return Promise.reject(error)
        });
    }

    async getHeader() {
        return { ...this.#commonHeader }
    }


    post(slug, body = {}, customheader = null) {
        // console.log(" ====> ",body);
        return new Promise(async (resolve, reject) => {

            if (slug) {
                let headers = await this.getHeader()

                if(customheader){
                    headers = {...headers, ...customheader}
                }

                if (!headers) {
                    reject({
                        status: false,
                        message: "Header not forund.\nSomething went wrong."
                    })
                }
                else {
                    // console.log('headers  ',headers);
                    try {
                        store.dispatch(setLoaderAction(true))
                        let resp = await this.http({
                            url: slug,
                            method: "POST",
                            headers,
                            data: body
                        })
                        // console.log(JSON.stringify(resp));
                        store.dispatch(setLoaderAction(false))
                        resolve(this.responseBody(resp))

                    } catch (err) {
                        store.dispatch(setLoaderAction(false))
                        console.log('api error ==========> ', JSON.stringify(err));
                        reject(this.responseBody(null))
                    }
                }
            }
            else {
                reject({
                    status: false,
                    message: "Slug missing."
                })
            }
        })
    }

    responseBody(response = null) {        
        if (response?.status === 200) {
            if (response?.data) {
                return {
                    status: true,
                    error: response?.data?.error,
                    message: response?.data?.message,
                    data: response?.data
                }
            }
        }else{
            return{
                status: false,
                message: "Something went wrong.\nPlease check the internet connection and try again",
                data: response
            }
        }
    }

}

module.exports = Base

/**
 * 
 * 
 * yellow v8
open ai whisper (text to speech)

gpt 4  (hook up with web cam and internet)

====================================================

1. camera manual capture
2. touch  - done
3. vibration not working button - done
4. nfc cancel - done
5. feature listing - done

*/
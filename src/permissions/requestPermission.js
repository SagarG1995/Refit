import { RESULTS, request } from "react-native-permissions";


export const _requestPermission = async (PERMISSION) => {

    return new Promise(async (resolve, reject) => {
        try {
            await request(PERMISSION, {
                title: "Refit wants to access",
                message: "Refit wants to access"
            })
                .then((result) => {                   
                    resolve(result)
                })
                .catch((error) => {
                    reject(error)
                });
        } catch (error) {
            reject(error)
        }
    })

}
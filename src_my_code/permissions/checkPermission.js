import { RESULTS, check } from "react-native-permissions";


export const _checkPermission = async (PERMISSION) => {

    return new Promise(async(resolve, reject) => {
        try {
            await check(PERMISSION)
                .then((result) => {
                    switch (result) {
                        case RESULTS.UNAVAILABLE:
                            reject({
                                status: false,
                                message: "This feature is not available (on this device / in this context",
                                result: 'unavailable'
                            })
                        case RESULTS.DENIED:
                            reject({
                                status: false,
                                message: "The permission has not been requested / is denied but requestable",
                                result: 'denied'
                            })
                        case RESULTS.LIMITED:
                            reject({
                                status: false,
                                message: "The permission is limited: some actions are possible",
                                result: 'limited'
                            })
                        case RESULTS.GRANTED:
                            resolve({
                                status: true,
                                message: "The permission is granted",
                                result: 'granted'
                            })
                        case RESULTS.BLOCKED:
                            reject({
                                status: false,
                                message: "The permission is denied and not requestable anymore",
                                result: 'blocked'
                            })
                    }
                })
                .catch((error) => {
                    reject(error)
                });
        } catch (error) {
            reject(error)
        }
    })
    
}
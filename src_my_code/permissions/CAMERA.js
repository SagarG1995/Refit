import { PERMISSIONS, RESULTS } from 'react-native-permissions';
import { _checkPermission } from './checkPermission';
import { _requestPermission } from './requestPermission';
import { Linking } from 'react-native';
import { store } from '../redux/store'
import { setPermissionAction } from '../redux/actions/permissionsAction';
import { alertWithButton } from '../helper/alert';


const permissionState = store.getState().permissionsReducer.permissions
const permission = PERMISSIONS.ANDROID.CAMERA

export const requestCameraPermission = async () => {

    try {

        _checkPermission(permission).then(response => {
            _reqPermission()

        }).catch(error => {
           
            if (error.result === RESULTS.DENIED || error.result === RESULTS.LIMITED) {
                _reqPermission()
            } else {
                alertMessage("Oops!", error?.message ?? "Features not available")
            }
        })

    } catch (error) {
        alertMessage("Oops!", error?.message ?? "Something Went Wrong./n"+error)
    }
}

const _reqPermission = async () => {
    _requestPermission(permission).then(async response => {
        
        if (response !== 'granted') {
            Linking.openSettings()
        } else {
            let _newcollection = [...permissionState]
            _newcollection.forEach(element => {
                if (element.tag === 'camera')
                    element.isGranted = true
            });
            
            store.dispatch(setPermissionAction(_newcollection))
        }
    }).catch(error => {
                
        alertMessage("Oops!", error?.message ?? "Something Went Wrong./n"+error)
    })
}
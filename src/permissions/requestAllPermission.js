
import {PERMISSIONS, requestMultiple} from 'react-native-permissions';
import {store} from '../redux/store'
import { setPermissionAction } from '../redux/actions/permissionsAction';


export const requestAllPermission = async () => {
    try {
        await requestMultiple([
            PERMISSIONS.ANDROID.CAMERA,
            PERMISSIONS.ANDROID.RECORD_AUDIO,
            PERMISSIONS.ANDROID.READ_PHONE_STATE,
            PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
            PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,            
        ]).then((statuses) => {
    
            const _permissions = store.getState().permissionsReducer.permissions
            let _permissionCollc = [..._permissions]
            
            console.log('====================================');
            console.log(JSON.stringify(statuses));
            console.log('====================================');
    
            _permissionCollc[0].isGranted = (statuses[PERMISSIONS.ANDROID.CAMERA] === 'granted') ?  true : false   // camera
    
            _permissionCollc[1].isGranted = (statuses[PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION] === 'granted') ?  true : false  // location
    
            _permissionCollc[2].isGranted = (statuses[PERMISSIONS.ANDROID.RECORD_AUDIO] === 'granted') ?  true : false  // microphone
    
            _permissionCollc[3].isGranted = (statuses[PERMISSIONS.ANDROID.READ_PHONE_STATE] === 'granted') ?  true : false  // phone state
    
           
            store.dispatch(setPermissionAction(_permissionCollc))
          });

    } catch (error) {
        console.log('====================================');
        console.log("PERMISSION REQUEST ERROR ==> ",error);
        console.log('====================================');
    }
   
}
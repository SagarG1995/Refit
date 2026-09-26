import { Camera } from 'react-native-vision-camera';


export const checkPermission = async() => {

    //// CHECKING CAMERA PERMISSION 
    const permissionStatus = await Camera.getCameraPermissionStatus()
    console.log('permissionStatus',permissionStatus);
    const newCameraPermission = await Camera.requestCameraPermission()
    console.log('newCameraPermission',newCameraPermission);
}
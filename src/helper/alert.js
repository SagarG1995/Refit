import { Alert } from "react-native"


export const alertWithButton = (title, message, button) => {
    Alert.alert(title, message,button)
}

export const alertMessage = (title, message) => {
    Alert.alert(title, message)
}
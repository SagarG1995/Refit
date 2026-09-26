import { Dimensions, PixelRatio, } from 'react-native'

export const images = {
    refit_bg: require("../../assets/images/bg.png"),
    themeImage: require("../../assets/images/themeImage.png"),
    logo: require("../../assets/images/logo.png"),
    phone_near_ear: require("../../assets/images/phone_to_ear.png")
}

export const icons = {
    country: require("../../assets/icons/country.png"),
    thumb:  require("../../assets/icons/thumb.png"),
}


export const DEVICE_HEIGHT = Dimensions.get("screen").height
export const DEVICE_WIDTH = Dimensions.get("screen").width

export const setHeight = (height) => Dimensions.get("window").height * Number(height) / 100
export const setWidth = (width) => Dimensions.get("window").width * Number(width) / 100


export const fonts = {
    regular: "Poppins-Regular",
    bold: "Poppins-Bold",
    light: "Poppins-Light",
    medium: "Poppins-Medium"
}

export const shadow_css = {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 1,  
    elevation: 8
}
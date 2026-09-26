import { Text, View } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './style'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'

export default class AboutPhoneSection extends PureComponent {
    constructor(props) {
        super(props)
        this.state = {
            brand: "",
            model: "",
            name: "",
            imei: ""
        }
    }

    static getDerivedStateFromProps(props, state) {     
        return {
            brand: props.hasOwnProperty("brand") ? props.brand : "",
            model: props.hasOwnProperty("model") ? props.model : "",
            name: props.hasOwnProperty("name") ? props.name : "",
            imei: props.hasOwnProperty("imei") ? props.imei : "",
        }
    }

    render() {
        return (
            <View style={styles.container}>
                <View style={styles.headingView}>
                    <MaterialCommunityIcons name="cellphone" size={setWidth(7)} color={colors.black} />
                    <Text style={styles.heading}>ABOUT PHONE</Text>
                </View>
                <View style={styles.content}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Brand:</Text>
                        <Text style={styles.value} adjustsFontSizeToFit numberOfLines={2}>{this.state.brand}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Model:</Text>
                        <Text style={styles.value} adjustsFontSizeToFit numberOfLines={2}>{this.state.model}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Name:</Text>
                        <Text style={styles.value} adjustsFontSizeToFit numberOfLines={2}>{this.state.name}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>IMEI:</Text>
                        <Text style={[styles.value, { marginLeft: setWidth(7) }]} adjustsFontSizeToFit numberOfLines={2}>{this.state.imei}</Text>
                    </View>
                </View>
            </View>
        )
    }
}
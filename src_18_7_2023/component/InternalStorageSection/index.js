import { Text, View } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './style'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { setHeight, setWidth } from '../../utils/variables'
import colors from '../../utils/colors'
import CustomTextInput from '../CustomTextInput'
import CustomButton from '../CustomButton'

export default class InternalStorageSection extends PureComponent {
    constructor(props) {
        super(props)
        this.state = {
            availableSpace: "",
            totalSpace: '',
            setTotalSpace: undefined,
            updateTotalDiskSpace: undefined,
            containerStyle: null,
            textColor: null,
            loading: false
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            availableSpace: props.hasOwnProperty("availableSpace") ? props.availableSpace : "",
            setTotalSpace: props.hasOwnProperty("setTotalSpace") ? props.setTotalSpace : undefined,
            containerStyle: props.hasOwnProperty("containerStyle") ? props.containerStyle : null,
            textColor: props.hasOwnProperty("textColor") ? props.textColor : null,
            updateTotalDiskSpace: props.hasOwnProperty("updateTotalDiskSpace") ? props.updateTotalDiskSpace : undefined,
            loading: props.hasOwnProperty("loading") ? props.loading : false, 
        }
    }

    render() {
        return (
            <View style={[styles.container, this.state.containerStyle]}>

                <View style={[styles.headingView, this.state.textColor && { borderBottomColor: this.state.textColor.color }]}>
                    <MaterialIcons name="sd-storage" size={setWidth(7)} color={this.state.textColor ? this.state.textColor.color : colors.black} />
                    <Text style={[styles.heading, this.state.textColor, { marginLeft: setWidth(1) }]}>
                        INTERNAL STORAGE STATUS
                    </Text>
                </View>

                <View style={styles.content}>
                    <View style={styles.row}>
                        <Text style={[styles.label, this.state.textColor]}>
                            Available Space:
                        </Text>
                        <Text style={[styles.value, this.state.textColor]} adjustsFontSizeToFit numberOfLines={2}>
                            {this.state.availableSpace}
                        </Text>
                    </View>
                    <View style={[styles.row, {alignItems:'center'}]}>
                        <Text style={[styles.label, this.state.textColor]}>
                            Total Space:
                        </Text>
                        <CustomTextInput
                            placeholder="Total space(GB)"
                            inputContainerStyle={{
                                flex: 1,
                                marginLeft: setWidth(1)
                            }}
                            keyboardType="number-pad"
                            value={this.state.totalSpace}
                            onChangeText={e=> {  
                                this.setState({
                                    totalSpace: e
                                })
                                this.state.setTotalSpace(e)}}
                        />
                        <CustomButton
                            btnLabel="Ok"
                            btnStyle={{
                                backgroundColor: colors.primary_blue,  
                                paddingHorizontal: setWidth(6),                              
                            }}                  
                            onPress={this.state.updateTotalDiskSpace}    
                            loading={this.state.loading} 
                        />
                        {/* <Text style={[styles.value, this.state.textColor]} adjustsFontSizeToFit numberOfLines={2}>
                            {this.state.totalSpace} GB
                        </Text> */}
                    </View>
                </View>
            </View>
        )
    }
}
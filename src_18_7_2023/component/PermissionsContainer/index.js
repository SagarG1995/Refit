import { FlatList, Text, View, TouchableOpacity } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './style'
import { setHeight, setWidth } from '../../utils/variables'
import Icon, { IconType } from "react-native-dynamic-vector-icons";
import colors from '../../utils/colors';
import CustomButton from '../CustomButton';



export default class PermissionsContainer extends PureComponent {
    constructor(props) {
        super(props)
        this.state = {
            permissions: [],
            onPressProceed: undefined
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            permissions: props.hasOwnProperty("permissions") ? props.permissions : [],
            onPressProceed: props.hasOwnProperty("onPressProceed") ? props.onPressProceed : undefined
        }
    }

    renderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={[styles.card, (item.isGranted) ? styles.success : styles.danger]}>
                <View style={styles.statusIcon}>
                    {
                        item.isGranted ?
                            <Icon
                                name="checkcircle"
                                type={IconType.AntDesign}
                                size={setWidth(5)}
                                color={colors.white}
                                onPress={() => { }}
                            />
                            :
                            <Icon
                                name="circle-with-cross"
                                type={IconType.Entypo}
                                size={setWidth(5)}
                                color={colors.white}
                                onPress={() => { }}
                            />
                    }

                </View>
                <Icon
                    name={item.iconName}
                    type={item.iconType}
                    size={setWidth(7)}
                    color={colors.white}
                />
                <Text style={styles.cardLabel}>{item.label}</Text>
            </TouchableOpacity>
        )
    }

    render() {
        return (
            <View style={styles.container}>
                <View style={styles.headingView}>
                    <Text style={styles.heading}>Permissions Required</Text>
                </View>
                <View style={styles.content}>
                    <FlatList
                        data={this.state.permissions}
                        keyExtractor={(item, index) => index}
                        renderItem={this.renderItem}
                        numColumns={2}
                        contentContainerStyle={{
                            flexGrow: 1,
                            paddingVertical: setHeight(2)

                        }}
                        columnWrapperStyle={{
                            justifyContent: 'space-around'
                        }}
                        ItemSeparatorComponent={() => <View style={{ marginTop: setHeight(1.5) }} />}                       
                    />

                </View>
                <View style={styles.footerBtnContainer}>
                    <CustomButton
                        btnLabel="PROCEED"
                        btnLabelStyle={{
                            letterSpacing: 5
                        }}
                        onPress={this.state.onPressProceed}
                    />
                </View>

            </View>
        )
    }
}
import { Text, View, TouchableOpacity } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import { setHeight, setWidth } from '../../utils/variables'
import colors from '../../utils/colors'

export default class PhysicalButtonSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            testItem: null,
            submitPhysicalButtonResult: undefined,
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            testItem: props.hasOwnProperty("item") ? props.item : null,
            submitPhysicalButtonResult: props.hasOwnProperty("submitPhysicalButtonResult") ? props.submitPhysicalButtonResult : undefined,
        }
    }



    render() {

        return (
            <View style={styles.container}>
                <View style={[styles.row, styles.justifyEvenly]}>
                    <View style={[styles.iconView,
                    (this.state.testItem?.volUp === true) ?
                        styles.bgYellow :
                        (this.state.testItem?.volUp === false) &&
                        styles.bgRed
                    ]}>
                        <Icon
                            name={"volume-plus"}
                            type={IconType.MaterialCommunityIcons}
                            size={setWidth(5)}
                            color={colors.black}
                        />
                    </View>
                    <View style={[styles.iconView,
                    (this.state.testItem?.volDown === true) ?
                        styles.bgYellow :
                        (this.state.testItem?.volDown === false) &&
                        styles.bgRed
                    ]}>
                        <Icon
                            name={"volume-minus"}
                            type={IconType.MaterialCommunityIcons}
                            size={setWidth(5)}
                            color={colors.black}
                        />
                    </View>
                </View>

                <View style={[styles.row, styles.justifyEvenly, { marginTop: setHeight(3) }]}>
                    <View style={[styles.iconView,
                    (this.state.testItem?.overviewBtn === true) ?
                        styles.bgYellow :
                        (this.state.testItem?.overviewBtn === false) &&
                        styles.bgRed
                    ]}>
                        <Icon
                            name={"menu"}
                            type={IconType.Entypo}
                            size={setWidth(5)}
                            color={colors.black}
                        />
                    </View>
                    <View style={[styles.iconView,
                           (this.state.testItem?.homeBtn === true) ?
                           styles.bgYellow :
                           (this.state.testItem?.homeBtn === false) &&
                           styles.bgRed
                    ]}>
                        <Icon
                            name={"home-filled"}
                            type={IconType.MaterialIcons}
                            size={setWidth(5)}
                            color={colors.black}
                        />
                    </View>
                    <View style={[styles.iconView, 
                           (this.state.testItem?.backBtn === true) ?
                           styles.bgYellow :
                           (this.state.testItem?.backBtn === false) &&
                           styles.bgRed
                    ]}>
                        <Icon
                            name={"back"}
                            type={IconType.Entypo}
                            size={setWidth(5)}
                            color={colors.black}
                        />
                    </View>
                </View>

                <TouchableOpacity style={styles.submitBtn} onPress={this.state.submitPhysicalButtonResult}>
                    <Text style={styles.btnText}>Submit</Text>
                </TouchableOpacity>

            </View>
        )
    }
}
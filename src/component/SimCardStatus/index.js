import { Text, View } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './style'
import colors from '../../utils/colors'

export default class SimCardStatus extends Component {
    constructor(props) {
        super(props)
        this.state = {
            item: null
        }
    }

    static getDerivedStateFromProps(props, state) {
        
        return {
            item: props.item ? props.item : null
        }
    }



    render() {
        
        if (!this.state.item) {
            return null
        }
        return (
            <View style={[styles.row, { justifyContent: 'space-evenly', marginTop: 10 }]}>
                <View style={[styles.simStatusView,

                (this.state.item.isOk === null && this.state.item.sim1Status === false) ?
                    { backgroundColor: colors.primary_blue } :

                    (this.state.item.sim1Status) ?
                        { backgroundColor: colors.yellow } :
                        { backgroundColor: colors.red }
                ]}>
                    <Text style={styles.simStatusText}>
                        {
                            (this.state.item.isOk === null && this.state.item.sim1Status === false) ?
                                "SIM 1 testing..."
                                :
                                (this.state.item.sim1Status) ?
                                    "SIM 1 (OK)" :
                                    "SIM 1 (FAILED)"
                        }
                    </Text>
                </View>
                <View style={[styles.simStatusView,
                (this.state.item.isOk === null && this.state.item.sim2Status === false) ?
                    { backgroundColor: colors.primary_blue } :

                    (this.state.item.sim2Status) ?
                        { backgroundColor: colors.yellow } :
                        { backgroundColor: colors.red }
                ]}>
                    <Text style={styles.simStatusText}>
                        {
                            (this.state.item.isOk === null && this.state.item.sim2Status === false) ?
                                "SIM 2 testing..."
                                :
                                (this.state.item.sim2Status) ?
                                    "SIM 2 (OK)" :
                                    "SIM 2 (FAILED)"
                        }
                    </Text>
                </View>
            </View>
        )
    }
}
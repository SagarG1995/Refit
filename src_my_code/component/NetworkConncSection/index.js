import { Text, TouchableOpacity, View } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import { store } from '../../redux/store'
import colors from '../../utils/colors'
import { setWidth } from '../../utils/variables'

export default class NetworkConncSection extends Component {

    constructor(props) {
        super(props)
        this.state = {
            callFromSim1: undefined,
            callFromSim2: undefined,
            testItem: null,
            onSkip: undefined
        }
    }

    static getDerivedStateFromProps(props, state) {
        console.log("NetworkConncSection   ", props.item);
        return {
            callFromSim1: props.hasOwnProperty("callFromSim1") ? props.callFromSim1 : undefined,
            callFromSim2: props.hasOwnProperty("callFromSim2") ? props.callFromSim2 : undefined,
            testItem: props.hasOwnProperty("item") ? props.item : null,
            onSkip: props.hasOwnProperty("onSkip") ? props.onSkip : undefined
        }
    }

    render() {
        const sim_reader_item = store.getState().testFeaturesReducer.features.filter((item) => item.label === "Sim Reader")[0]
        // console.log("sim_reader_item ===> ", sim_reader_item);

        return (
            <View style={styles.container}>
                <TouchableOpacity
                    style={[styles.btn,
                    {
                        backgroundColor: (this.state.testItem.sim1Connection === true) ? colors.yellow : (this.state.testItem.sim1Connection === false) ? colors.red2 : (!sim_reader_item?.sim1Status) ? colors.red2 : colors.primary_blue
                    }
                    ]}
                    onPress={this.state.callFromSim1}
                    disabled={!sim_reader_item?.sim1Status}
                >
                    <Text style={styles.btnText}>
                        {
                            (sim_reader_item?.sim1Status === true) ?
                                "Call from SIM 1"
                                :
                                "SIM 1 not available"
                        }
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.btn,
                    {
                        backgroundColor: (this.state.testItem.sim2Connection === true) ? colors.yellow : (this.state.testItem.sim2Connection === false) ? colors.red2 : (!sim_reader_item?.sim2Status) ? colors.red2 : colors.primary_blue
                    },
                    { marginTop: 10 }]}
                    onPress={this.state.callFromSim2}
                    disabled={!sim_reader_item?.sim2Status}
                >
                    <Text style={styles.btnText}>
                        {
                            (sim_reader_item?.sim2Status) ?
                                "Call from SIM 2"
                                :
                                "SIM 2 not available"
                        }
                    </Text>
                </TouchableOpacity>

                {/*
                    (!sim_reader_item?.sim1Status && !sim_reader_item?.sim2Status) &&
                    <TouchableOpacity
                        style={[styles.btn, {backgroundColor: colors.primary_blue, marginTop: 10, borderRadius: setWidth(20)}
                        ]}
                        onPress={this.state.onSkip}
                    >
                        <Text style={styles.btnText}>
                            Next
                        </Text>
                    </TouchableOpacity>
                    */  }
            </View>
        )
    }
}
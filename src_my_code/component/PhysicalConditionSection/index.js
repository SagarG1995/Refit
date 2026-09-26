import { Text, View, TouchableOpacity, Modal } from 'react-native'
import React, { Component } from 'react'
import { styles } from './style'
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import { setWidth } from '../../utils/variables'
import colors from '../../utils/colors'
import { alertMessage } from '../../helper/alert'

export default class PhysicalConditionSection extends Component {
    constructor(props) {
        super(props)
        this.state = {
            onPhysicalConditionSubmit: undefined,
            testItem: null,
            openModal: false,
            all_ok: false,
            hard_scratch_on_screen: false,
            hard_scratch_on_body: false,
            body_dent: false,
            body_part_missing: false,
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            onPhysicalConditionSubmit: props.hasOwnProperty("onPhysicalConditionSubmit") ? props.onPhysicalConditionSubmit : undefined,
            testItem: props.hasOwnProperty("item") ? props.item : null,
        }
    }

    onPresSubmit = () => {
        const { hard_scratch_on_body, hard_scratch_on_screen, body_dent, body_part_missing, all_ok } = this.state
        if(!hard_scratch_on_body && !hard_scratch_on_screen && !body_dent && !body_part_missing && !all_ok){
            alertMessage("Please select an option")
            return
        }

        this.setState({
            openModal: false,
            all_ok: false,
            hard_scratch_on_screen: false,
            hard_scratch_on_body: false,
            body_dent: false,
            body_part_missing: false,
        })
        this.state.onPhysicalConditionSubmit({hard_scratch_on_body, hard_scratch_on_screen, body_dent, body_part_missing, all_ok})
    }

    render() {
        return (
            <View style={styles.container}>
                {
                    (!this.state.openModal) ?
                        <TouchableOpacity style={styles.startBtn} onPress={() => this.setState({ openModal: true })}>
                            <Text style={styles.btnText}>Check</Text>
                        </TouchableOpacity>
                        :
                        <Modal
                            animationType="fade"
                            transparent={true}
                            visible={this.state.openModal}
                            style={styles.modal}
                        >
                            <View style={styles.modalContentContainer}>
                                <View style={styles.modalContent}>
                                    <TouchableOpacity
                                        style={[styles.checkboxView, styles.border_zero, { backgroundColor: colors.yellow }]}
                                        onPress={() => this.setState({
                                            all_ok: !this.state.all_ok,
                                            hard_scratch_on_screen: false,
                                            hard_scratch_on_body: false,
                                            body_dent: false,
                                            body_part_missing: false,
                                        })} >

                                        <Text style={[styles.btnText, styles.whiteText]}>Physical Condition Ok.</Text>
                                        <Icon
                                            name={(this.state.all_ok) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                            type={IconType.MaterialCommunityIcons}
                                            size={setWidth(7)}
                                            color={colors.white}
                                        />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.checkboxView, styles.mr_t_2]}
                                        onPress={() => this.setState({
                                            hard_scratch_on_screen: !this.state.hard_scratch_on_screen,
                                            all_ok: false
                                        })} >
                                        <Text style={[styles.btnText, styles.blackText]}>Hard Scratch On Screen</Text>
                                        <Icon
                                            name={(this.state.hard_scratch_on_screen) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                            type={IconType.MaterialCommunityIcons}
                                            size={setWidth(7)}
                                            color={colors.black}
                                        />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.checkboxView, styles.mr_t_2]}
                                        onPress={() => this.setState({
                                            hard_scratch_on_body: !this.state.hard_scratch_on_body,
                                            all_ok: false
                                        })} >
                                        <Text style={[styles.btnText, styles.blackText]}>Hard Scratch On Body</Text>
                                        <Icon
                                            name={(this.state.hard_scratch_on_body) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                            type={IconType.MaterialCommunityIcons}
                                            size={setWidth(7)}
                                            color={colors.black}
                                        />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.checkboxView, styles.mr_t_2]}
                                        onPress={() => this.setState({
                                            body_dent: !this.state.body_dent,
                                            all_ok: false
                                        })} >
                                        <Text style={[styles.btnText, styles.blackText]}>Body Dent</Text>
                                        <Icon
                                            name={(this.state.body_dent) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                            type={IconType.MaterialCommunityIcons}
                                            size={setWidth(7)}
                                            color={colors.black}
                                        />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.checkboxView, styles.mr_t_2]}
                                        onPress={() => this.setState({
                                            body_part_missing: !this.state.body_part_missing,
                                            all_ok: false
                                        })} >
                                        <Text style={[styles.btnText, styles.blackText]}>Body Part Missing</Text>
                                        <Icon
                                            name={(this.state.body_part_missing) ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                                            type={IconType.MaterialCommunityIcons}
                                            size={setWidth(7)}
                                            color={colors.black}
                                        />
                                    </TouchableOpacity>

                                    <TouchableOpacity style={styles.startBtn} onPress={this.onPresSubmit}>
                                        <Text style={styles.btnText}>Submit</Text>
                                    </TouchableOpacity>

                                </View>
                            </View>
                        </Modal>
                }


            </View>
        )
    }
}
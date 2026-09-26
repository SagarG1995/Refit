import { Text, View, SectionList, TouchableOpacity, Dimensions } from 'react-native'
import React, { Component } from 'react'
import ScreenParentContainer from '../../component/ScreenParentContainer'
import { connect } from 'react-redux'
import { styles } from './style'
import { setHeight, setWidth } from '../../utils/variables'
import Icon, { IconType } from 'react-native-dynamic-vector-icons'
import colors from '../../utils/colors'
import { resetTestAction } from '../../redux/actions/featuresTestAction'
import PDFservice from '../../api/PDFservice'
const featuresObj = require("../../utils/constants")

const WORKING = "Working"
const NOT_WORKING = "Not Wroking"
const NOT_AVAILABLE = "Not Available"

class ReportScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            userid: "",
            phone_details: null,
            features: [],
            _result_list: [],
            loading: true
        }

    }

    static getDerivedStateFromProps(props, state) {
        return {
            features: props.hasOwnProperty("features") ? props.features : [],
            userid: props.hasOwnProperty("userid") ? props.userid : "",
            phone_details: props.hasOwnProperty("phone_details") ? props.phone_details : null,
        }
    }

    componentDidMount() {
        this._populateData()
    }

    _populateData = () => {
        const { features } = this.state
        let _featureCollc = []
        features.map((item, index) => {
            if (index !== (features.length - 1)) {
                _featureCollc.push({
                    title: item.label,
                    data: [{
                        ...item
                    }],
                    index: index
                })
            }
        })

        this.setState({
            _result_list: _featureCollc,
            loading: false
        })
    }

    _renderHeader = ({ section }) => {
        return (
            <View style={[styles.section, { backgroundColor: section.data[0].isOk ? colors.yellow : colors.red }]}>
                <Text style={styles.heading}>{section.title}</Text>
            </View>
        )
    }

    _renderItem = ({ item, index, section }) => {

        // console.log({ ...item, index: section.index });

        return (
            <View style={styles.sectionitem}>
                <View style={[styles.row, { alignItems: 'center' }]}>
                    <Text style={styles.subheading}>Status : </Text>
                    <Text style={styles.text}>
                        {
                            (item?.isOk) ?
                                WORKING : NOT_WORKING
                        }
                    </Text>
                    <Icon
                        name={item?.isOk ? "check" : "cross"}
                        type={IconType.Entypo}
                        size={setWidth(5)}
                        color={item?.isOk ? colors.yellow : colors.red}
                        style={{ marginLeft: setWidth(2) }}
                    />
                </View>
                {
                    (item.hasOwnProperty("sim1Status") && item.hasOwnProperty("sim2Status")) &&
                    <>
                        <View style={styles.row}>
                            <Text style={styles.subheading}>Sim 1 : </Text>
                            <Text style={styles.text}>
                                {
                                    item.sim1Status ? WORKING : NOT_WORKING
                                }
                            </Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.subheading}>Sim 2 : </Text>
                            <Text style={styles.text}>
                                {
                                    item.sim2Status ? WORKING : NOT_WORKING
                                }
                            </Text>
                        </View>
                    </>

                }
                {
                    ((item.tag === "Back_Camera" || item.tag === "Front_Camera") && (!item.isOk)) &&
                    <View>
                        <Text style={[styles.subheading, { textDecorationLine: 'underline' }]}>Reason:</Text>
                        {
                            item?.options &&
                            item?.options.map((item, index) => {
                                if (item.isSelected) {
                                    return (
                                        <Text style={styles.text} key={index}>{item.title}</Text>
                                    )
                                }
                            }
                            )
                        }
                    </View>
                }
                {
                    (item.hasOwnProperty("sim1Connection") && item.hasOwnProperty("sim2Connection")) &&
                    <>
                        <View style={styles.row}>
                            <Text style={styles.subheading}>Sim 1 : </Text>
                            <Text style={styles.text}>
                                {
                                    item.sim1Connection ? WORKING : NOT_WORKING
                                }
                            </Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.subheading}>Sim 2 : </Text>
                            <Text style={styles.text}>
                                {
                                    item.sim2Connection ? WORKING : NOT_WORKING
                                }
                            </Text>
                        </View>
                    </>
                }
                {
                    (item.hasOwnProperty("mic1Result") && item.hasOwnProperty("mic2Result")) &&
                    <>
                        <View style={styles.row}>
                            <Text style={styles.subheading}>Mic 1 : </Text>
                            <Text style={styles.text}>
                                {
                                    item.mic1Result ? WORKING : NOT_WORKING
                                }
                            </Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.subheading}>Mic 2 : </Text>
                            <Text style={styles.text}>
                                {
                                    item.mic2Result ? WORKING : NOT_WORKING
                                }
                            </Text>
                        </View>
                    </>
                }
                {
                    (item.tag === "Pixel" && (!item.isOk)) &&
                    <View>
                        <Text style={[styles.subheading, { textDecorationLine: 'underline' }]}>Reason:</Text>
                        {
                            item?.options &&
                            item?.options.map((item, index) => {
                                if (item.isSelected) {
                                    return (
                                        <Text style={styles.text} key={index}>{item.title}</Text>
                                    )
                                }
                            }
                            )
                        }
                    </View>
                }
                {
                    (item.tag === "Physical_Condition" && (!item.isOk)) &&
                    <>
                        <Text style={[styles.subheading, { textDecorationLine: 'underline' }]}>Reason:</Text>
                        {
                            item.hard_scratch_on_screen &&
                            <Text style={styles.text}>Hard Scratch On Screen</Text>
                        }
                        {
                            item.hard_scratch_on_body &&
                            <Text style={styles.text}>Hard Scratch On Body</Text>
                        }
                        {
                            item.body_dent &&
                            <Text style={styles.text}>Body Dent</Text>
                        }
                        {
                            item.body_part_missing &&
                            <Text style={styles.text}>Body Part Missing</Text>
                        }
                    </>
                }
                {
                    (item.tag === "Physical_Button" && (!item.isOk)) &&
                    <>
                        <Text style={[styles.subheading, { textDecorationLine: 'underline' }]}>Reason:</Text>
                        {
                            !item.volUp &&
                            <View style={styles.row}>
                                <Text style={styles.subheading}>Volumn Up: </Text>
                                <Text style={styles.text}>{NOT_WORKING}</Text>
                            </View>
                        }
                        {
                            !item.volDown &&
                            <View style={styles.row}>
                                <Text style={styles.subheading}>Volumn Down: </Text>
                                <Text style={styles.text}>{NOT_WORKING}</Text>
                            </View>
                        }
                        {
                            !item.backBtn &&
                            <View style={styles.row}>
                                <Text style={styles.subheading}>Back Button: </Text>
                                <Text style={styles.text}>{NOT_WORKING}</Text>
                            </View>
                        }
                        {
                            !item.homeBtn &&
                            <View style={styles.row}>
                                <Text style={styles.subheading}>Home Button: </Text>
                                <Text style={styles.text}>{NOT_WORKING}</Text>
                            </View>
                        }
                        {
                            !item.overviewBtn &&
                            <View style={styles.row}>
                                <Text style={styles.subheading}>Overview Button: </Text>
                                <Text style={styles.text}>{NOT_WORKING}</Text>
                            </View>
                        }
                    </>
                }
                {
                    (item.tag === "Touch_Screen" && (!item.isOk)) &&
                    <View>
                        <Text style={[styles.subheading, { textDecorationLine: 'underline' }]}>Reason:</Text>
                        {
                            item?.options &&
                            item?.options.map((item, index) => {
                                if (item.isSelected) {
                                    return (
                                        <Text style={styles.text} key={index}>{item.title}</Text>
                                    )
                                }
                            }
                            )
                        }
                    </View>
                }

            </View>
        )
    }

    _generateReport = async () => {

        const formdata = new FormData()

        formdata.append("employee_id", this.state.userid)
        const responseBody = await this._populateFormBody()
        // formdata.append("report_data", responseBody)

        PDFservice.generate(formdata).then(res => {
            // if (res) {
            //     this.props.resetTestAction(featuresObj)
            //     setTimeout(() => {
            //         this.props.navigation.navigate("Dashboard")
            //     }, 300);
            // }
        }).catch(err => {

        })
    }

    _populateFormBody = async () => {
        const { features } = this.state
        let report_data = {
            'Employee_Id': this.state.userid,
            "Brand": this.state.phone_details?.brand,
            "Model": this.state.phone_details?.model,
            "Device_Name": this.state.phone_details?.name,
            "Ram": this.state.phone_details?.ram + " GB",
            "Storage": this.state.phone_details?.storage,
            "IMEI": this.state.phone_details?.imei,
            "Charging": this.state.phone_details?.charging,
        }

        features.map((item, index) => {

            if (item.tag === "Sim_Reader") {
                report_data.Sim_Reader_1 = item.sim1Status ? item.sim1Status : false
                report_data.Sim_Reader_2 = item.sim2Status ? item.sim2Status : false
            }
            else if (item.tag === "Back_Camera") {

                const options = item?.options ?? {}
                let obj = (options[0]?.isSelected === true) ?
                    { camera_ok: options[0]?.isSelected } :
                    {
                        camera_dotted: options[1]?.isSelected ?? false,
                        photo_blur: options[2]?.isSelected ?? false,
                        photo_black: options[3]?.isSelected ?? false,
                    }

                report_data.Back_Camera = obj
            }
            else if (item.tag === "Front_Camera") {

                const options = item?.options ?? {}
                let obj = (options[0]?.isSelected === true) ?
                    { camera_ok: options[0]?.isSelected } :
                    {
                        camera_dotted: options[1]?.isSelected ?? false,
                        photo_blur: options[2]?.isSelected ?? false,
                        photo_black: options[3]?.isSelected ?? false,
                    }

                report_data.Front_Camera = obj
            }
            else if (item.tag === "Network_Connectivity") {
                report_data.Network_Connectivity = {
                    sim1Connection: item?.sim1Connection ?? false,
                    sim2Connection: item?.sim2Connection ?? false
                }

            }
            else if (item.tag === "Microphone") {
                report_data.Microphone = {
                    mic_1: item.mic1Result,
                    mic_2: item.mic2Result
                }
            }
            else if (item.tag === "Pixel") {
                const options = item?.options
                const filter = options.filter(item => item.isSelected === true)[0]
                let obj = {
                    [filter.tag]: filter.isSelected
                }

                report_data.Pixel = obj
            }
            else if (item.tag === "Physical_Condition") {
                report_data.Physical_Condition = {
                    isOk: item?.isOk ?? false,
                    hard_scratch_on_screen: item?.hard_scratch_on_screen ?? false,
                    hard_scratch_on_body: item?.hard_scratch_on_body ?? false,
                    body_dent: item?.body_dent ?? false,
                    body_part_missing: item?.body_part_missing ?? false,
                }
            }
            else if (item.tag === "Physical_Button") {
                report_data.Physical_Button = {
                    isOk: item?.isOk ?? false,
                    volUp: item?.volUp ?? false,
                    volDown: item?.volDown ?? false,
                    backBtn: item?.backBtn ?? false,
                    homeBtn: item?.homeBtn ?? false,
                    overviewBtn: item?.overviewBtn ?? false,
                }
            }
            else if (item.tag === "Touch_Screen") {
                const options = item?.options
                report_data.Touch_Screen = {
                    working: options[0].isSelected,
                    not_working: options[1].isSelected,
                    damaged: options[2].isSelected
                }
            }
            else if (item.tag !== "report") {
                let obj = { [item.tag]: (item.isOk) ? true : false }
                Object.assign(report_data, obj)

            }
        })

        return report_data
    }

    render() {
        return (
            <ScreenParentContainer>
                <View style={styles.content}>
                    {/* <Text>
                        {
                            this.state.features.length
                        }
                        </Text> */}
                    <View style={{ height: setHeight(75) }}>
                        {
                            !this.state.loading &&
                            <SectionList
                                sections={this.state._result_list}
                                keyExtractor={(item, index) => index}
                                listKey={(item, index) => `_key${index.toString()}`}
                                renderItem={this._renderItem}
                                renderSectionHeader={this._renderHeader}
                            />
                        }
                    </View>

                    <View style={{ flex: 1, justifyContent: 'center' }} >
                        <TouchableOpacity style={styles.footerBtn} onPress={this._generateReport}>
                            <Text style={styles.footerBtnText}>Generate Report</Text>
                        </TouchableOpacity>
                    </View>
                </View>



            </ScreenParentContainer>
        )
    }
}

const mapStateToProps = state => ({
    features: state.testFeaturesReducer.features,
    userid: state.loginReducer.userid,
    phone_details: state.dashboardReducer.phone_details
})

const mapDispatchToProps = dispatch => ({
    resetTestAction: (data) => dispatch(resetTestAction(data))
})

const connectComponent = connect(mapStateToProps, mapDispatchToProps)
export default connectComponent(ReportScreen)


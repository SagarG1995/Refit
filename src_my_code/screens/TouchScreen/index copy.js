import { Dimensions, FlatList, Text, View } from 'react-native'
import React, { Component } from 'react'
import ScreenParentContainer from '../../component/ScreenParentContainer'
import { styles } from './style'

const { width, height } = Dimensions.get("screen")

console.log("screen width ", width);
console.log("screen height ", height);

const BOX_AREA = 50

export default class TouchScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            boxes: [],
            boxPerRow: 0
        }
        this.layoutArry = []
    }

    componentDidMount() {
        this._countBoxes()
    }

    _countBoxes = () => {
        //box per row
        const box_p_row = Math.round(width / BOX_AREA)

        // total row in screen
        const total_row_in_scren = Math.floor(height / BOX_AREA)
        console.log('total_row_in_scren ', total_row_in_scren);


        let boxes = []
        for (let index = 0; index < total_row_in_scren; index++) {
            let pocket = {
                row_id: index,
                row_boxes: []
            }
            for (let j = 0; j < box_p_row; j++) {
                pocket.row_boxes.push({
                    id: j,
                    isSelected: false
                })

            }

            boxes.push(pocket)
        }

        this.setState({
            boxes,
            boxPerRow: box_p_row
        })
    }

    onLayout = (e) => {
        // console.log(e.nativeEvent.layout);
        this.layoutArry.push(e.nativeEvent.layout)
    }

    onTouchEvent = (name, ev, itm) => {
        // console.log(item);
        // console.log(
        //     `[${name}] ` +
        //     `pageX: ${ev.nativeEvent.pageX}, pageY: ${ev.nativeEvent.pageY} ` +
        //     `locationX: ${ev.nativeEvent.locationX}, locationY: ${ev.nativeEvent.locationY} ` +
        //     `target: ${ev.nativeEvent.target}`
        // );
        console.log(this.layoutArry);
      
        this.layoutArry.map((item, index) => {
            // console.log('====================================');
            // console.log("item.x ",item.x);
            // console.log("ev.nativeEvent.pageX ",ev.nativeEvent.pageX);
            // console.log("item.y ",item.y);
            // console.log("ev.nativeEvent.pageY ",ev.nativeEvent.pageY);
            // console.log('====================================');

            if (item.x < ev.nativeEvent.pageX &&
                ev.nativeEvent.pageX < item.x + BOX_AREA &&
                item.y < ev.nativeEvent.pageY &&
                ev.nativeEvent.pageY < item.y + BOX_AREA) {
                console.log('here');
            }
        })
    };

    _renderBoxItem = ({ item, index }) => {

        return (
            <View style={styles.row}>
                {
                    item.row_boxes.map((itm, idx) =>
                        <View
                            style={[styles.box, { width: BOX_AREA, height: BOX_AREA }]}
                            pointerEvents="auto"
                            onStartShouldSetResponder={(ev) => true}
                            onResponderGrant={(e) =>
                                this.onTouchEvent("onResponderGrant", e, item)
                            }
                            onResponderMove={(e) => this.onTouchEvent("onResponderMove", e, item)}
                            key={idx}
                            onLayout={e => this.onLayout(e, item)}
                        >

                        </View>
                    )
                }
            </View>
        )
    }

    _renderBoxesRow = () => {
        const { boxes, boxPerRow } = this.state

        if (boxes.length > 0) {
            return (
                <FlatList
                    data={boxes}
                    renderItem={this._renderBoxItem}
                    keyExtractor={(item, index) => index}
                    scrollEnabled={false}
                    showsVerticalScrollIndicator={false}
                />
            )
        } else {
            return <>
                <Text>null</Text>
            </>
        }
    }

    render() {
        return (
            <View style={styles.container}>
                {
                    this._renderBoxesRow()
                }
            </View>
        )
    }
}
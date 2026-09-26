import { FlatList, Text, View } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './style'
import Icon from 'react-native-dynamic-vector-icons'
import colors from '../../utils/colors'
import { setWidth } from '../../utils/variables'
import Orientation from 'react-native-orientation';

export default class FeatureIconComponent extends PureComponent {
    constructor(props) {
        super(props)
        this.state = {
            features: [],
            initialScrollIndex: 0,
            iconSize: setWidth(6)
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            features: props.hasOwnProperty("features") ? props.features : [],
            initialScrollIndex: props.hasOwnProperty("initialScrollIndex") ? props.initialScrollIndex : 0
        }
    }


    componentDidMount() {
        Orientation.addOrientationListener(this._orientationDidChange);
    }
    
    componentWillUnmount() {
        Orientation.removeOrientationListener(this._orientationDidChange);
      }

    _orientationDidChange = (orientation) => {
        if (orientation === 'LANDSCAPE') {
            this.setState({
                iconSize: setWidth(3)
            })
            // do something with landscape layout
        } else {
            this.setState({
                iconSize: setWidth(6)
            })
            // do something with portrait layout
        }
    }

    renderFeaturesIcon = ({ item, index }) => {
        const iconData = item
        let bgColor = (item.isOk === null) ? null : (item.isOk) ? styles.success :  (item.isOk === false) ? styles.failure : styles.active
        let txtColor = (item.isOk === null) ? colors.grey2 :  (item.isOk === false) ? colors.white : (item.isOk === true) ? colors.white : colors.white

        if (this.state.initialScrollIndex === index && item.isOk === null) {
            bgColor = styles.active
            txtColor = colors.white
        }
        return (
            <View style={[styles.iconView, bgColor]}>
                <Icon
                    name={iconData?.iconName}
                    type={iconData?.iconType}
                    size={25}
                    color={txtColor}
                />
            </View>
        )
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevProps.initialScrollIndex !== this.props.initialScrollIndex) {
            this.ref.scrollToIndex({
                index: this.state.initialScrollIndex,
                animated: true,
                viewPosition: 0.5
            })
        }
    }

    render() {
        return (
            <FlatList
                ref={ref => this.ref = ref}
                data={this.state.features}
                scrollEnabled={false}
                initialScrollIndex={this.state.initialScrollIndex}
                keyExtractor={(item, index) => index}
                renderItem={this.renderFeaturesIcon}
                horizontal
                contentContainerStyle={{
                    alignItems: 'center',
                }}
                ItemSeparatorComponent={() => <View style={{ marginLeft: 10 }} />}
                showsHorizontalScrollIndicator={false}
                onScrollToIndexFailed={error => {
                    console.log("FeatureIconComponent Failed ", error);
                }}
            />

        )
    }
}
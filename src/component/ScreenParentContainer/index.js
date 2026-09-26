import { Image, Text, View } from 'react-native'
import React, { Children, Component, PureComponent } from 'react'
import { styles } from './style'
import { images, setHeight, setWidth } from '../../utils/variables'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

export default class ScreenParentContainer extends PureComponent {
    constructor(props) {
        super(props)
        this.state = {
            children: null,
            containerStyle: null,
            contentContainerStyle: null
        }
    }

    static getDerivedStateFromProps(props, state) {
        return {
            children: props.hasOwnProperty("children") ? props.children : null,
            containerStyle: props.hasOwnProperty("containerStyle") ? props.containerStyle : null,
            contentContainerStyle: props.hasOwnProperty("contentContainerStyle") ? props.contentContainerStyle : null
        }
    }

    render() {
        return (
            <View style={[styles.container, this.state.containerStyle]} >
                <View style={styles.header}>
                    <Image source={images.logo} style={styles.logo} resizeMode='contain' />
                </View>
                <View style={styles.content}>
                    <KeyboardAwareScrollView contentContainerStyle={[{
                        flexGrow: 1,
                        paddingHorizontal: setWidth(2),
                        paddingVertical: setHeight(2)
                    }, this.state.contentContainerStyle]} keyboardShouldPersistTaps="handled" nestedScrollEnabled>

                        {this.state.children}

                    </KeyboardAwareScrollView>
                </View>
                {/* <View style={{backgroundColor: colors.white}}>
                <FooterMenu />
                </View> */}
            </View>
        )
    }
}
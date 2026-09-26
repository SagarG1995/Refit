import { Text, View, TextInput, Image } from 'react-native'
import React, { Component, PureComponent } from 'react'
import { styles } from './styles'
import colors from '../../utils/colors'
import { icons } from '../../utils/variables'

export default class CustomTextInput extends PureComponent {
  constructor(props) {
    super(props)
    this.state = {
      placeholder: "",
      value: "",
      onChangeText: undefined,
      inputMode: "none",
      showCountryIcon: false,
      keyboardType: null,
      inputContainerStyle: null,
      textAlign: 'left',
      multiline: false,
      numberOfLines: 1,
      maxLength: 100,
      secureTextEntry: false
    }
  }

  static getDerivedStateFromProps(props, state) {
    return {
      placeholder: props.hasOwnProperty("placeholder") ? props.placeholder : "Type here...",
      value: props.hasOwnProperty("value") ? props.value : "",
      onChangeText: props.hasOwnProperty("onChangeText") ? props.onChangeText : undefined,
      inputMode: props.hasOwnProperty("inputMode") ? props.inputMode : "none",
      showCountryIcon: props.hasOwnProperty("showCountryIcon") ? props.showCountryIcon : false,
      keyboardType: props.hasOwnProperty("keyboardType") ? props.keyboardType : null,
      inputContainerStyle: props.hasOwnProperty("inputContainerStyle") ? props.inputContainerStyle : null,
      textAlign: props.hasOwnProperty("textAlign") ? props.textAlign : 'left',
      multiline: props.hasOwnProperty("multiline") ? props.multiline : false,
      numberOfLines: props.hasOwnProperty("numberOfLines") ? props.numberOfLines : 1,
      maxLength: props.hasOwnProperty("maxLength") ? props.maxLength : 100,
      secureTextEntry: props.hasOwnProperty("secureTextEntry") ? props.secureTextEntry : false
    }
  }

  onChangeText = e => {
    if (this.state.onChangeText) {
      this.state.onChangeText(e)
    }
  }


  render() {
    return (
      <View style={[styles.inputContainer, this.state.inputContainerStyle]}>
        {
          this.state.showCountryIcon &&
          <Image
            source={icons.country}
            style={styles.icon}
            resizeMode='contain'
          />
        }

        <TextInput
          textAlign={this.state.textAlign}
          value={this.state.value}
          style={[styles.input, this.state.inputStyle]}
          keyboardType={this.state.keyboardType}
          placeholder={this.state.placeholder}
          placeholderTextColor={colors.grey1}
          onChangeText={this.onChangeText}
          multiline={this.state.multiline}
          numberOfLines={this.state.numberOfLines}
          maxLength={this.state.maxLength}
          secureTextEntry={this.state.secureTextEntry}
        />
      </View>
    )
  }
}
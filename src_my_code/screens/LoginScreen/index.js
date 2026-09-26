import { Text, View, ImageBackground } from 'react-native'
import React, { Component } from 'react'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { styles } from './style'
import { images, setHeight } from '../../utils/variables'
import CustomTextInput from '../../component/CustomTextInput'
import CustomButton from '../../component/CustomButton'
import LoginApiService from '../../api/LoginApiService'
import { connect } from 'react-redux'
import { production } from '../../api/config/env.config'

class LoginScreen extends Component {
  constructor(props) {
    super(props)
    this.state = {
      phone: production? "" : '9883043596', //9883043596
      password: production? "" : 'admin', //admin
      loading: false
    }
  }

  static getDerivedStateFromProps(props, state) {
    return {
      loading: props.hasOwnProperty("loading") ? props.loading : false, 
    }
  }

  onLogin = async () => {

    const formData = new FormData();
    formData.append('user_mobile',this.state.phone);
    formData.append("password", this.state.password);

    LoginApiService.login(formData).then(response => {

    }).catch(error => {

    })

  }

  render() {
    return (
      <KeyboardAwareScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <ImageBackground source={images.refit_bg} style={styles.bgImage} resizeMode='cover'>
          <View style={styles.content}>
            <CustomTextInput
              showCountryIcon
              keyboardType={"number-pad"}
              placeholder="+91 9784563210"
              value={this.state.phone}
              onChangeText={v => this.setState({ phone: v })}
            />
             <CustomTextInput
              showCountryIcon
              placeholder="Enter password"
              value={this.state.password}
              onChangeText={v => this.setState({ password: v })}
              inputContainerStyle={{marginTop: setHeight(2)}}
              secureTextEntry
            />
            <CustomButton
              btnLabel="LOGIN"
              btnContainerStyle={{
                marginTop: setHeight(2)
              }}
              btnLabelStyle={{
                letterSpacing: 5
              }}
              onPress={this.onLogin}
              loading={this.state.loading}
            />
          </View>
        </ImageBackground>
      </KeyboardAwareScrollView>
    )
  }
}


const mapStateToProps = state => ({
  loading: state.commonReducer.loading
})

const mapDispatchToProps = dispatch => ({
})

const connectComponent = connect(mapStateToProps, mapDispatchToProps)
export default connectComponent(LoginScreen)

import {NativeEventEmitter, NativeModules, Keyboard} from 'react-native';
import React, {Component} from 'react';
import ScreenParentContainer from '../../component/ScreenParentContainer';
import AboutPhoneSection from '../../component/AboutPhoneSection';
import BatteryStatusSection from '../../component/BatteryStatusSection';
import {setHeight, setWidth} from '../../utils/variables';
import RamStatusSection from '../../component/RamStatusSection';
import colors from '../../utils/colors';
import InternalStorageSection from '../../component/InternalStorageSection';
import {connect} from 'react-redux';
import DeviceInfo from 'react-native-device-info';
import DashboardApiService from '../../api/DashboardApiService';
import {alertMessage} from '../../helper/alert';
import {setDashboardDataAction} from '../../redux/actions/dashboardAction';

const deviceInfoEmitter = new NativeEventEmitter(NativeModules.RNDeviceInfo);

class DashboardScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: 'asas',
      model: '',
      name: '',
      imei: '',
      deviceID: '',

      isCharging: false,
      batteryLevel: '',

      total_memory: '',
      used_memory: '',

      total_disk_space: '',
      available_disk: '',

      loading: false,
      deviceInfo: null,
    };

    this.interval = null;
    this.interval2 = null;
  }

  static getDerivedStateFromProps(props, state) {
    return {
      brand: props.deviceInfo.hasOwnProperty('brand')
        ? props.deviceInfo.brand
        : '',
      model: props.deviceInfo.hasOwnProperty('model')
        ? props.deviceInfo.model
        : '',
      name: props.deviceInfo.hasOwnProperty('name')
        ? props.deviceInfo.name
        : '',
      imei: props.deviceInfo.hasOwnProperty('imei')
        ? props.deviceInfo.imei
        : '',
      deviceID: props.deviceInfo.hasOwnProperty('deviceID')
        ? props.deviceInfo.deviceID
        : '',
      loading: props.hasOwnProperty('loading') ? props.loading : false,
      deviceInfo: props.hasOwnProperty('deviceInfo') ? props.deviceInfo : null,
    };
  }

  componentDidMount() {
    deviceInfoEmitter.addListener(
      'RNDeviceInfo_powerStateDidChange',
      batteryState => {
        let phone_details = this.state.deviceInfo;
        this.props.setDashboardDataAction({
          ...phone_details,
          charging: batteryState === 'charging' ? true : false,
        });
        if (batteryState === 'charging') {
          this.setState({
            isCharging: true,
          });
        } else {
          this.setState({
            isCharging: false,
          });
        }
      },
    );
    deviceInfoEmitter.addListener(
      'RNDeviceInfo_batteryLevelDidChange',
      level => {
        this.setState({
          batteryLevel: Math.round(level * 100),
        });
      },
    );

    this._checkCurrentBatteryActions();
    this._getMemory();
    this._getMemoryUsage();
    this._getAvailableDisk();

    this.props.navigation.addListener('focus', async () => {
      this._getMemoryUsage();
      this._getAvailableDisk();
    });

    this.props.navigation.addListener('blur', () => {
      clearInterval(this.interval);
      clearInterval(this.interval2);
    });
  }

  _checkCurrentBatteryActions = () => {
    DeviceInfo.isBatteryCharging().then(isCharging => {
      this.setState({
        isCharging: isCharging,
      });
    });

    DeviceInfo.getPowerState().then(state => {
      this.setState({
        batteryLevel: Math.round(state.batteryLevel * 100),
      });
      // {
      //   batteryLevel: 0.759999,
      //   batteryState: 'unplugged',
      //   lowPowerMode: false,
      // }
    });
  };

  _getMemory = () => {
    DeviceInfo.getTotalMemory().then(totalMemory => {
      const memory = Math.round(totalMemory / 1000000000);

      let phone_details = this.state.deviceInfo;
      this.props.setDashboardDataAction({
        ...phone_details,
        ram: memory,
      });

      this.setState({
        total_memory: memory,
      });
    });
  };

  _getAvailableDisk = () => {
    this.interval2 = setInterval(() => {
      DeviceInfo.getFreeDiskStorage().then(freeDiskStorage => {
        this.setState({
          available_disk: this.formatBytes(freeDiskStorage),
        });
      });
    }, 2000);
  };

  _getMemoryUsage = () => {
    this.interval = setInterval(() => {
      DeviceInfo.getUsedMemory().then(usedMemory => {
        this.setState({
          used_memory: this.formatBytes(usedMemory),
        });
      });
    }, 2000);
  };

  formatBytes(a, b = 2) {
    if (!+a) return '0 Bytes';
    const c = 0 > b ? 0 : b,
      d = Math.floor(Math.log(a) / Math.log(1024));
    // return `${parseFloat((a / Math.pow(1024, d)).toFixed(c))}`;
    // ${["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"][d]}
    return `${parseFloat((a / Math.pow(1024, d)).toFixed(c))} ${
      ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'][d]
    }`;
  }

  updateTotalDiskSpace = async () => {
    Keyboard.dismiss();
    const total_disk_space = this.state.total_disk_space;

    if (total_disk_space == '') {
      alertMessage('Oops!', 'Please enter total disk space.');
      return;
    }

    if (+total_disk_space <= +this.state.available_disk) {
      alertMessage('Oops!', 'Please enter valid total disk space.');
      return;
    }

    const formData = new FormData();
    formData.append('deviceid', this.state.deviceID);
    formData.append('storage', total_disk_space + ' GB');
    let phone_details = this.state.deviceInfo;
    this.props.setDashboardDataAction({
      ...phone_details,
      storage: total_disk_space + ' GB',
    });
    DashboardApiService.saveDiskSpace(formData)
      .then(res => {})
      .catch(err => {});
  };

  render() {
    return (
      <ScreenParentContainer
        contentContainerStyle={{
          paddingVertical: setHeight(4),
          paddingHorizontal: setWidth(4),
        }}>
        <AboutPhoneSection
          brand={this.state.brand}
          model={this.state.model}
          name={this.state.name}
          imei={this.state.imei}
        />

        <BatteryStatusSection
          containerStyle={{
            marginTop: setHeight(3),
          }}
          charginStatus={this.state.isCharging}
          batteryLevel={this.state.batteryLevel}
        />

        <RamStatusSection
          totalMemory={this.state.total_memory}
          // memoryInUse={this.state.used_memory + ' GB'}
          memoryInUse={this.state.used_memory}
          containerStyle={{
            marginTop: setHeight(3),
            backgroundColor: colors.green1,
          }}
          textColor={{
            color: colors.white,
          }}
        />

        <InternalStorageSection
          loading={this.state.loading}
          // availableSpace={this.state.available_disk + ' GB'}
          availableSpace={this.state.available_disk}
          setTotalSpace={v => this.setState({total_disk_space: v})}
          updateTotalDiskSpace={this.updateTotalDiskSpace}
          containerStyle={{
            marginTop: setHeight(3),
            backgroundColor: colors.green1,
          }}
          textColor={{
            color: colors.white,
          }}
        />
      </ScreenParentContainer>
    );
  }
}

const mapStateToProps = state => ({
  deviceInfo: state.dashboardReducer.phone_details,
  loading: state.commonReducer.loading,
});

const mapDispatchToProps = dispatch => ({
  setDashboardDataAction: data => dispatch(setDashboardDataAction(data)),
});

const connectComponent = connect(mapStateToProps, mapDispatchToProps);
export default connectComponent(DashboardScreen);

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DashboardNavigator, TestMobileNavigator } from './RootStackNavigator';
import FooterTab from '../component/FooterTab';

const Tab = createBottomTabNavigator();

function BottomTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName='Dashboard'
            tabBar={props => <FooterTab {...props} />}
    >
      <Tab.Screen name="Dashboard" component={DashboardNavigator} />
      <Tab.Screen name="TestMobile" component={TestMobileNavigator} screenOptions={{
        unmountOnBlur: true,
        presentation: 'modal'
      }} />     
    </Tab.Navigator >
  );
}

export default BottomTabNavigator
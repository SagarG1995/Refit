import React,{useEffect,useState} from 'react';
import { View, TouchableOpacity, Text } from 'react-native'
import { styles } from './style';
import Fontisto from 'react-native-vector-icons/Fontisto'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { setHeight, setWidth } from '../../utils/variables';
import colors from '../../utils/colors';
import Orientation from 'react-native-orientation';

const NavigationIcon = ({ route, isFocused, iconSize }) => {
  if (route === "Dashboard") {
    return (
      <MaterialCommunityIcons name="view-dashboard" size={ iconSize ?? setWidth(5)} color={ !isFocused ? colors.primary_blue : colors.white} />
    )
  }
  else if (route === 'TestMobile') {
    return (
      <Fontisto name="test-tube-alt" size={iconSize ?? setWidth(5)} color={ !isFocused ? colors.primary_blue :colors.white} />
    )
  }
}

const FooterTab = ({ state, descriptors, navigation }) => {

  useEffect(() => {
    

    //return () => Orientation.removeOrientationListener(_orientationDidChange)
  }, [])

  return (
    <View style={styles.mainContainer}>
      {state.routes.map((route, index) => {
        if(route.name ==="Rotate"){
          return (
            null
          )
        }
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={[styles.btn, isFocused && styles.activeBtnColor]}
            key={index}
          >
            <NavigationIcon route={label} isFocused={isFocused} iconSize={25}/>
            <Text style={[styles.btnText, isFocused && styles.activeBtnText, {fontSize: 12}]}>
              {label}
            </Text>
          </TouchableOpacity>        
        );
      })}
    </View>
  );
}

export default FooterTab
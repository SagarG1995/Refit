import {StyleSheet} from 'react-native';
import colors from '../../utils/colors';
import {fonts, setHeight, setWidth} from '../../utils/variables';
export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: colors.primary_blue,
    margin: 5,
    paddingVertical: setHeight(2),
    borderRadius: setWidth(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitTxt: {
    color: '#fff',
    fontSize: setWidth(5),
    fontFamily: fonts.bold,
  },
  featuresIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: setHeight(2),
  },
});

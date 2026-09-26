import {StyleSheet, Dimensions} from 'react-native';
import {fonts, setHeight, setWidth} from '../../utils/variables';
import colors from '../../utils/colors';
const {width, height} = Dimensions.get('screen');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: colors.primary_blue,
    borderTopLeftRadius: setWidth(3),
    borderTopRightRadius: setWidth(3),
  },
  row: {
    flexDirection: 'row',
  },
  heading: {
    fontFamily: fonts.medium,
    fontSize: setWidth(5),
    color: colors.white,
    marginTop: 5,
    textAlign: 'center',
  },
  sectionitem: {
    paddingHorizontal: setWidth(2),
    paddingVertical: setHeight(1),
    borderColor: colors.grey1,
    borderWidth: setWidth(0.3),
    borderBottomLeftRadius: setWidth(3),
    borderBottomRightRadius: setWidth(3),
    marginBottom: setHeight(3),
  },
  subheading: {
    fontFamily: fonts.medium,
    fontSize: setWidth(4),
    color: colors.black,
    marginTop: 5,
    textAlign: 'center',
  },
  text: {
    fontFamily: fonts.light,
    fontSize: setWidth(4),
    color: colors.black,
    marginTop: 5,
    textAlign: 'center',
  },
  footerBtn: {
    backgroundColor: colors.primary_blue,
    paddingVertical: setHeight(2),
    borderRadius: setWidth(5),
  },
  footerBtnText: {
    fontFamily: fonts.light,
    fontSize: setWidth(4),
    color: colors.white,
    // marginTop: 5,
    textAlign: 'center',
  },
  testAgainButton: {
    backgroundColor: colors.green1,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 10,
  },
  testTxt: {
    color: colors.black,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
    justifyContent: 'center',
  },
});

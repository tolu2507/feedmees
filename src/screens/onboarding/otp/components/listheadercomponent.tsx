/* eslint-disable react-native/no-inline-styles */
import {StyleSheet, View} from 'react-native';
import CaretLeft from '../../../../assets/svg/caretleft';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';

export const ListOtpHeader = ({navigation}: {navigation: any}) => {
  return (
    <View style={styles.container}>
      <CaretLeft onPress={() => navigation.goBack()} />
      <View style={{height: 14}} />
      <StyledText
        align="center"
        size={30}
        lineHeight={38}
        colors={color.black}
        family="Proxima Nova Alt Bold"
        text={'Verify your number'}
      />
      <StyledText
        align="center"
        size={14}
        lineHeight={20}
        colors={color.gray}
        family="Proxima Nova Alt Regular"
        text={'We’ve sent a 6-digit code to ***1234 via SMS'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    paddingBottom: 24,
    // paddingTop: 10,
  },
});

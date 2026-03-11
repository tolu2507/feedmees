/* eslint-disable react-native/no-inline-styles */
import {StyleSheet} from 'react-native';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import { View } from 'tamagui';
import CaretLeft from '../../../../assets/svg/caretleft';

export const ListHeader = ({navigation}: {navigation: any}) => {
  return (
    <View style={styles.container}>
      <View overflow='hidden'>
        <CaretLeft onPress={() => navigation.goBack()} />
      </View>
      <View style={{height: 14}} />
      <StyledText
        align="center"
        size={24}
        lineHeight={34}
        colors={color.black}
        family="Proxima Nova Alt Bold"
        text={'Welcome to FeedMe!'}
      />
      <StyledText
        align="center"
        size={12}
        lineHeight={20}
        colors={color.gray}
        family="Proxima Nova Alt Regular"
        text={'Please enter your details to get started'}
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

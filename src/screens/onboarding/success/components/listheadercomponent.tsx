import {StyleSheet} from 'react-native';
import CaretLeft from '../../../../assets/svg/caretleft';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import { View } from 'tamagui';

export const ListSuccessHeader = ({navigation}: {navigation: any}) => {
  return (
    <View gap={10} style={styles.container}>
      <CaretLeft onPress={() => navigation.goBack()} />
      <StyledText
        align="center"
        size={36}
        lineHeight={38}
        colors={color.black}
        family="Proxima Nova Alt Bold"
        text={'Welcome to FeedMe!'}
      />
      <StyledText
        align="center"
        size={16}
        lineHeight={20}
        colors={color.gray}
        family="Proxima Nova Alt Regular"
        text={'We have an exciting welcome bonus for you'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    paddingBottom: 24,
    paddingTop: 10,
  },
});

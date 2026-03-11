import {Pressable, StyleSheet, View} from 'react-native';
import Plus from '../assets/svg/plus';
import Minus from '../assets/svg/minus';
import color from '../navigators/color';
import StyledText from './styledtext';

export default function SharedUpdateButton({
  increase,
  decrease,
  count,
  size = 16,
  wrap,
}: {
  increase: () => void;
  decrease: () => void;
  count: number;
  size?: number;
  wrap?: any;
}) {
  return (
    <View style={[styles.bet, wrap && wrap]}>
      <Pressable onPress={decrease}>
        <Minus />
      </Pressable>
      <StyledText
        text={count + ''}
        size={size}
        family={'Proxima Nova Alt Condensed Semibold'}
        align={'center'}
        colors={color.green}
        lineHeight={size+10}
      />
      <Pressable onPress={increase}>
        <Plus />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bet: {
    width: 90,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: color.green,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 6,
  },
});

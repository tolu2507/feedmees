import {StyleSheet, View} from 'react-native';
import StyledText from './styledtext';
import color from '../navigators/color';

export default function ProgressBar({
  text = '',
  percent,
  colors = color.oblack,
}: {
  text?: string;
  percent: number;
  colors?: string;
}) {
  return (
    <View style={styles.n}>
      {text && (
        <StyledText
          text={text}
          size={12}
          family={'Proxima Nova Alt Semibold'}
          align={'left'}
          colors={colors}
          lineHeight={18}
        />
      )}
      <View style={styles.percentage}>
        {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(it => (
          <View
            key={it}
            style={[
              styles.single,
              it <= percent && {
                backgroundColor: color.green,
              },
            ]}
          />
        ))}
        {/* <View
          style={[
            styles.single,
            percent > 0 && {
              backgroundColor: color.green,
              borderTopStartRadius: 10,
              borderBottomStartRadius: 10,
            },
          ]}
        />
        <View
          style={[
            styles.single,
            percent === 100 && {
              backgroundColor: color.green,
              borderTopEndRadius: 10,
              borderBottomEndRadius: 10,
            },
          ]}
        /> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  n: {gap: 6, flex: 1},
  percentage: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderRadius: 30,
    height: 4,
    backgroundColor: color.inputbordercolor,
    overflow: 'hidden',
  },
  single: {
    height: 4,
    flex: 1,
  },
});

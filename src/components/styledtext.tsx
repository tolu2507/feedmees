import { ReactNode } from 'react';

// import {Dimensions} from 'react-native';
import color from '../navigators/color';
import { RFValue } from 'react-native-responsive-fontsize';
import { Text } from 'tamagui';

// const {width} = Dimensions.get('window');

// const isTablet = width >= 600;

export default function StyledText({
  text = '',
  size = 14,
  family = 'Proxima Nova Alt Regular',
  children,
  align = 'left',
  colors = color.black,
  position = 'right',
  lineHeight,
  nol,
  w,
  clicked = () => {},
  decoration = 'none',
}: {
  text?: string;
  size?: number;
  family?: string;
  children?: ReactNode;
  align?: 'center' | 'right' | 'left' | 'auto' | 'justify' | undefined;
  colors?: string;
  position?: 'right' | 'left';
  lineHeight?: number;
  nol?: number;
  w?: any;
  clicked?: () => void;
  decoration?: 'none' | 'line-through' | 'underline' | 'underline line-through';
}) {
  return (
    <Text
      onPress={clicked}
      allowFontScaling={true}
      numberOfLines={nol ?? undefined}
      style={{
        color: colors || color.white,
        fontSize: RFValue(size),
        fontFamily: family,
        textAlign: align,
        lineHeight: lineHeight || size,
        width: w,
        textDecorationLine: decoration,
      }}
    >
      {position === 'left' && children}
      {text}
      {position === 'right' && children}
    </Text>
  );
}

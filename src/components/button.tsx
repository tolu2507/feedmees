/* eslint-disable react-native/no-inline-styles */
import {Pressable, StyleSheet, Text, ActivityIndicator} from 'react-native';
import color from '../navigators/color';
import {ReactNode} from 'react';
import {RFValue} from 'react-native-responsive-fontsize';

export default function Button({
  text,
  style,
  action,
  textStyle,
  disabled = false,
  icon,
  loading = false,
}: {
  text: string;
  style?: any;
  action: () => void;
  textStyle?: any;
  disabled?: boolean;
  icon?: ReactNode;
  loading?: boolean;
}) {
  return (
    <Pressable
      disabled={loading ? true : disabled}
      onPress={action}
      style={({pressed}) => [
        styles.button,
        style && style,
        loading && {backgroundColor: color.lightwhite},
        pressed && {backgroundColor: color.lightwhite},
      ]}>
      {loading && <ActivityIndicator size={20} color={color.white} />}
      {icon && icon}
      <Text
        allowFontScaling
        style={[
          {
            color: color.white,
            fontSize: RFValue(12),
            fontFamily: 'Proxima Nova Alt Condensed Semibold',
          },
          textStyle && textStyle,
        ]}>
        {text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    // flex: 1,
    height: 46,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: color.black,
    gap: 4,
  },
});

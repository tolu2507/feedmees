import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import DropDown from '../assets/svg/downarrow';
import StyledText from './styledtext';
import color from '../navigators/color';
import { useAppDispatch, useAppSelector } from '../hooks/useDispatchHook';
import { appsettingState, setFocus } from '../store/features/satest';
import { ReactNode } from 'react';

export const Input = ({
  item,
  action,
  left,
  right,
  inputstyle,
}: {
  item: {
    isNumber?: boolean;
    isButton?: boolean;
    value: string;
    onChange: (val: string) => void;
    error: boolean;
    text?: string;
    placeholder?: string;
  };
  action?: () => void;
  left?: ReactNode;
  right?: ReactNode;
  inputstyle?: any;
}) => {
  const { focus, countrycode } = useAppSelector(appsettingState);
  const dispach = useAppDispatch();
  const { text, isNumber, value, onChange, error } = item;
  let ng = countrycode.flag || 'ng';
  return (
    <Pressable
      onPress={item.isNumber ? action : item.isButton ? action : () => {}}
      style={styles.container}
    >
      {text && (
        <StyledText
          align="left"
          size={12}
          lineHeight={20}
          colors={color.black}
          family="Proxima Nova Alt Semibold"
          text={text}
        />
      )}
      <View
        style={[
          styles.inputcontainer,
          inputstyle && inputstyle,
          error
            ? { borderColor: color.red }
            : focus === text
            ? { borderColor: color.green }
            : {},
        ]}
      >
        {isNumber && (
          <Pressable onPress={action} style={styles.number}>
            <Image
              alt="numcountry"
              style={styles.image}
              source={{ uri: `https://flagcdn.com/w40/${ng}.png` }}
            />
            <DropDown />
          </Pressable>
        )}
        {left && left}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange}
          onFocus={() => dispach(setFocus(text + ''))}
          placeholder={item.placeholder || 'Enter your ' + text}
          placeholderTextColor={color.inputbordercolor}
          editable={!item.isButton}
          keyboardType={isNumber ? 'number-pad' : 'default'}
          secureTextEntry={item.text === 'Password' ? true : false}
          maxLength={isNumber ? 10 : undefined}
          
        />
        {right && right}
      </View>
      {error && (
        <StyledText
          align="left"
          size={10}
          lineHeight={13}
          colors={color.red}
          family="Proxima Nova Alt Condensed Regular"
          text={'Enter a valid ' + text}
        />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', gap: 12 },
  inputcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: color.lightwhite,
    width: '100%',
    borderRadius: 8,
    paddingHorizontal: 9,
  },
  input: {
    flex: 1,
    height: 44,
    color: color.black,
    fontFamily: 'Proxima Nova Alt Condensed Regular',
    fontSize: 13,
  },
  number: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  image: {
    width: 24,
    height: 24,
    borderRadius: 30,
    objectFit: 'cover',
    borderWidth: 0.5,
    borderColor: color.lightwhite,
  },
});

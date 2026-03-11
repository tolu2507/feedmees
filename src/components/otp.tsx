import React, {useRef, useState} from 'react';
import {View, TextInput, StyleSheet} from 'react-native';
import color from '../navigators/color';
import {responsiveFontSize} from '../utils/reponsivetext';

const OTP_LENGTH = 6;

interface OtpInputProps {
  onComplete: (val: string) => Promise<void>;
}

export default function OtpInput({onComplete}: OtpInputProps) {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const handleChange = async (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setIsValid(null); // reset validation

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every(digit => digit !== '')) {
      try {
        await onComplete(newOtp.join(''));
        setIsValid(true);
      } catch (err) {
        setIsValid(false);
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleFocus = (index: number) => {
    inputRefs.current[index]?.setNativeProps({selection: {start: 0, end: 1}});
  };

  return (
    <View style={styles.container}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={ref => {
            inputRefs.current[index] = ref;
          }}
          style={[
            styles.input,
            isValid === true
              ? styles.valid
              : isValid === false
              ? styles.invalid
              : null,
          ]}
          keyboardType="number-pad"
          maxLength={1}
          value={digit}
          onChangeText={value => handleChange(value, index)}
          onKeyPress={e => handleKeyPress(e, index)}
          onFocus={() => handleFocus(index)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    height: 50,
    fontSize: responsiveFontSize(24, {withFontScale: true, min: 16, max: 30}),
    textAlign: 'center',
    backgroundColor: color.white,
    borderColor: color.lightwhite,
    borderWidth: 1,
    borderRadius: 8,
    elevation: 1,
    flex: 1,
  },
  valid: {
    borderColor: 'green',
  },
  invalid: {
    borderColor: 'red',
  },
});

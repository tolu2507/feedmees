/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import {StyleSheet, Text, View, Animated, Easing} from 'react-native';
import color from '../navigators/color';
import {ReactNode, useEffect, useRef} from 'react';
import {create} from 'zustand';
import X from '../assets/svg/x';

interface Toasts {
  text: string;
  success: boolean | null;
}

let toast: Toasts = {
  text: '',
  success: false,
};

export const useToasts = create(set => ({
  toast,
  updateToast: (newToken: Toasts) => set({toast: newToken}),
}));

function Toast() {
  const tst = useToasts((state: any) => state.toast);
  return (
    <View
      style={[
        styles.toast,
        tst.success && {
          borderStartColor: color.green,
          backgroundColor: color.lightgreen,
        },
      ]}>
      <Text
        allowFontScaling
        style={{color: tst.success ? color.green : color.red, fontSize: 14}}>
        {tst.text}
      </Text>
      <X
        fontSize={12}
        width={20}
        height={16}
        style={{top: 2}}
        fill={tst.success ? color.green : color.red}
      />
    </View>
  );
}

export default function Toasts({children}: {children: ReactNode}) {
  const slideAnim = useRef(new Animated.Value(600)).current;
  const tst = useToasts((state: any) => state.toast);
  const setToast = useToasts((state: any) => state.updateToast);
  useEffect(() => {
    if (tst.success !== null) {
      // Slide in
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();

      // Slide out after 3s and hide
      setTimeout(() => {
        Animated.timing(slideAnim, {
          toValue: 600,
          duration: 600,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          setToast({text: '', success: null});
        });
      }, 5000);
    }
  }, [tst.success]);

  return (
    <>
      {children}
      {tst.success && (
        <Animated.View
          style={[
            {
              position: 'absolute',
              right: 10,
              top: 20,
              transform: [{translateX: slideAnim}],
            },
          ]}>
          <Toast />
        </Animated.View>
      )}
      {!tst.success && (
        <Animated.View
          style={[
            {
              position: 'absolute',
              right: 10,
              top: 20,
              transform: [{translateX: slideAnim}],
            },
          ]}>
          <Toast />
        </Animated.View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  toast: {
    flexDirection: 'row',
    gap: 10,
    borderStartColor: color.red,
    borderRadius: 6,
    borderStartWidth: 8,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: '#fce5e5',
  },
});

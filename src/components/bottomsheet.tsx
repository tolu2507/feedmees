// AnimatedWrapper.tsx
import React from 'react';
import {View, ViewStyle} from 'react-native';

type AnimatedWrapperProps = {
  children: React.ReactNode;
  onExitComplete?: () => void;
  style?: ViewStyle;
};

export const BottomSheetModal = ({
  children,
  onExitComplete,
  style,
}: AnimatedWrapperProps) => {
  onExitComplete;
  return <View style={style}>{children}</View>;
};

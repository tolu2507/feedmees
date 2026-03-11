import React, {useEffect, useRef, memo, useState} from 'react';
import {
  View,
  Animated,
  StyleSheet,
  Text,
  Pressable,
  Easing,
} from 'react-native';
import {useAppSelector} from '../hooks/useDispatchHook';
import {loadingState} from '../store/features/loading';
import color from '../navigators/color';

const ORBIT_SIZE = 80;

// import BootharkLogo from '../assets/svg/bootharklogo'; // Make sure this is RN-compatible

interface SpinnerProps {
  type?: 'small' | 'large';
  style?: any;
  onClick?: () => void;
  refresh?: boolean;
}

export const Spinner = memo(
  ({type = 'small', style, onClick, refresh = false}: SpinnerProps) => {
    const [isHovered, setIsHovered] = useState(false);
    const spinAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 2000, // Faster loop for a cleaner feel
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ).start();
    }, [spinAnim]);

    const spin = spinAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    const isLarge = type === 'large';

    return (
      <Pressable
        onPressIn={() => setIsHovered(true)}
        onPressOut={() => setIsHovered(false)}
        style={[
          isLarge ? styles.icontainerLarge : styles.icontainerSmall,
          style,
        ]}>
        <Animated.View
          style={[
            isLarge ? styles.spinnerLarge : styles.spinnerSmall,
            {transform: [{rotate: spin}]},
          ]}
        />

        {refresh && isHovered && (
          <Pressable style={styles.refreshLoader} onPress={onClick}>
            <Text style={styles.refreshText}>Refresh</Text>
          </Pressable>
        )}

        {/* <BootharkLogo /> */}
      </Pressable>
    );
  },
);

export default function LoadingComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  const loading = useAppSelector(loadingState);
  // const toogles = useAppSelector(toogle);

  return (
    <View style={styles.wrapper}>
      {loading && (
        <View style={styles.overlay}>
          <Spinner type="small" />
        </View>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 100,
    height: 100,
    // backgroundColor: 'tomato',
    borderWidth: 1,
    // borderColor: 'transparent',
    borderTopColor: '#3498db',
    borderRadius: 999,
  },
  wrapper: {
    flex: 1,
    position: 'relative',
    backgroundColor: color.white,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
    backgroundColor: color.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  dot: {
    width: 15,
    height: 2,
    borderRadius: 6,
    backgroundColor: color.grey,
  },
  fullscreenOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  inlineWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 16,
  },
  orbit: {
    width: ORBIT_SIZE,
    height: ORBIT_SIZE,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  refreshBtn: {
    marginTop: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    backgroundColor: '#eee',
  },
  refreshText: {
    color: '#333',
    fontSize: 14,
  },
  icontainerSmall: {
    height: 100,
    minWidth: 150,
    // borderWidth: 0.2,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
  },
  icontainerLarge: {
    width: '100%',
    height: '100%',
    zIndex: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  spinnerSmall: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transaparent',
    borderRadius: 30,
    position: 'absolute',
  },

  spinnerLarge: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transaparent',
    borderRadius: 30,
    position: 'absolute',
  },

  refreshLoader: {
    position: 'absolute',
    zIndex: 10,
    top: '60%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    position: 'absolute',
    top: '50.7%',
    left: '48%',
  },
});

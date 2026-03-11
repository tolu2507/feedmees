import {ReactNode} from 'react';
import {Dimensions, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../navigators/color';

const {width, height} = Dimensions.get('window');

export default function LandingScreen({children}: {children: ReactNode}) {
  return <SafeAreaView style={styles.container}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  container: {width, height, backgroundColor: color.white},
});

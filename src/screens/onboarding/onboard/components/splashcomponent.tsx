import { StatusBar, StyleSheet } from 'react-native';
import color from '../../../../navigators/color';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text, View } from 'tamagui';

export default function Splash() {
  return (
    <SafeAreaProvider style={styles.container}>
      <StatusBar barStyle={'light-content'} />
      <View
        borderWidth={3}
        paddingHorizontal={20}
        paddingVertical={10}
        borderColor={color.green}
        borderRadius={30}
        justifyContent="center"
        alignItems="center"
        backgroundColor={color.lightgreen}
        shadowColor={color.black}
        shadowOpacity={0.5}
      >
        <Text
          color={color.green}
          fontFamily={'unset'}
          fontWeight={'700'}
          fontSize={50}
        >
          Feed Me
        </Text>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.green,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    width: '100%',
  },
});

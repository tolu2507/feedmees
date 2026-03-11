/* eslint-disable react-native/no-inline-styles */
import {StyleSheet} from 'react-native';
import Container from '../../../../components/background';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import Button from '../../../../components/button';
import useNavigationUpdate from '../../../../hooks/useupdatenavigation';
import LottieView from 'lottie-react-native';
import { Spacer, View } from 'tamagui';

export default function Landing() {
  const {navigation} = useNavigationUpdate();
  return (
    <Container>
      <View style={styles.container}>
        <View flex={1} marginBottom={30} gap={10}>
          <LottieView
            source={require('../../../../assets/animations/Fruitbasket.json')}
            autoPlay
            loop
            style={{ flex: 1 }}
          />
          <View style={styles.textspace}>
            <StyledText
              align="left"
              size={30}
              lineHeight={38}
              colors={color.black}
              family="Proxima Nova Alt Bold"
              text={'Fresh Food, Straight from Farms to Your Doorstep'}
            />
            <Spacer/>
            <StyledText
              align="center"
              size={16}
              lineHeight={20}
              colors={color.gray}
              family="Proxima Nova Alt Regular"
              text={
                'Enjoy the freshest produce and farm products delivered directly from local farmers. '
              }
            />
            <View style={styles.tracker}>
              {[1, 2, 3].map(item => {
                if (item === 1) {
                  return <View key={item} style={styles.activeicon} />;
                } else {
                  return <View style={styles.icon} key={item} />;
                }
              })}
            </View>
          </View>
        </View>
        <View style={{ width: '100%', gap: 10 }}>
          {/* <View style={{width: '100%'}}>
            <GoogleSigninButton
              onPress={handleGoogleSignIn}
              size={GoogleSigninButton.Size.Wide}
              color={GoogleSigninButton.Color.Dark}
            />
          </View> */}
          <View style={styles.bottom}>
            <Button
              text={'Login'}
              action={() => navigation.navigate('signin')}
              style={styles.login}
              textStyle={styles.lgntext}
            />
            <Button
              text={'Get Started'}
              action={() => navigation.navigate('signup')}
              style={styles.started}
              textStyle={styles.strtext}
            />
          </View>
        </View>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  strtext: {fontSize: 16},
  lgntext: {fontSize: 16, color: color.green},
  started: {flex: 1, backgroundColor: color.green, borderRadius: 8},
  container: {
    flex: 1,
    backgroundColor: color.white,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'column',
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  top: {gap: 36, alignItems: 'center', flex: 1},
  bottom: {flexDirection: 'row', gap: 16},
  tracker: {
    flexDirection: 'row',
    gap: 6,
  },
  textspace: {gap: 12, alignItems: 'center'},
  activeicon: {
    width: 16,
    height: 8,
    backgroundColor: color.green,
    borderRadius: 20,
  },
  icon: {
    backgroundColor: color.lightwhite,
    borderRadius: 20,
    height: 8,
    width: 8,
  },
  login: {
    width: 120,
    borderRadius: 8,
    backgroundColor: color.lightwhite,
  },
});

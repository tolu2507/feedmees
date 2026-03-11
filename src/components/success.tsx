/* eslint-disable react-native/no-inline-styles */
import {StatusBar, StyleSheet, View} from 'react-native';
import LottieView from 'lottie-react-native';
import color from '../navigators/color';
import StyledText from './styledtext';
import Container from './background';
import Button from './button';
import useNavigationUpdate from '../hooks/useupdatenavigation';
import {useCart} from '../hooks/useStateManagers';
import {useApiClient} from '../hooks/useclienthook';
import {useCallback, useEffect} from 'react';

export default function Success() {
  const {navigation} = useNavigationUpdate();
  const clearCart = useCart((state: any) => state.clearCart);
  const getCartsItem = useCart((state: any) => state.getCartItems);
  const client = useApiClient();

  async function handleClearCart() {
    console.log('started clearing');
    return await clearCart(client, async () => {
      return await getCartsItem(client);
    });
  }

  const clear = useCallback(handleClearCart, [clearCart, client, getCartsItem]);

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <Container>
      <StatusBar backgroundColor={color.green} barStyle={'light-content'} />
      <View style={styles.container}>
        <View style={styles.bottom}>
          <View style={styles.animation}>
            <LottieView
              source={require('../assets/animations/placed.json')}
              autoPlay
              loop
              style={{flex: 1}}
            />
          </View>
          <StyledText
            align="center"
            size={30}
            lineHeight={50}
            colors={color.white}
            family="Proxima Nova Alt Bold"
            text={'Success!!!'}
          />
          <StyledText
            align="center"
            size={18}
            lineHeight={30}
            colors={color.white}
            family="Proxima Nova Alt Regular"
            text={'Track your orders now.'}
          />
        </View>
        <Button
          text={'View Orders ...'}
          action={() =>
            navigation.navigate('home', {
              screen: 'Orders',
              params: {screen: 'orderslist'},
            })
          }
          style={styles.started}
          textStyle={styles.strtext}
        />
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  strtext: {fontSize: 16, color: color.green},
  started: {
    margin: 12,
    backgroundColor: color.lightgreen,
    borderRadius: 8,
    height: 40,
  },
  container: {
    flex: 1,
    backgroundColor: color.green,
    flexDirection: 'column',
    gap: 12,
  },
  bottom: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
  animation: {
    width: 280,
    height: 280,
  },
});

/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useAppDispatch, useAppSelector} from '../hooks/useDispatchHook';
import {appsettingState} from '../store/features/satest';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import color from './color';
import StyledText from '../components/styledtext';
import HomeLogo from '../assets/svg/home';
import OrdersLogo from '../assets/svg/orders';
import AccountLogo from '../assets/svg/account';
import CartLogo from '../assets/svg/cart';
import ShopLogo from '../assets/svg/shop';
import InactiveHome from '../assets/svg/inactivehome';
import ActiveShop from '../assets/svg/activeshop';
import ActiveOrders from '../assets/svg/activeorders';
import ActiveAccount from '../assets/svg/activeaccount';
import ActiveCart from '../assets/svg/activeaccount';
import React from 'react';
import HomeScreen from '../screens/application/home/home';
import ShopScreen from '../screens/application/shop/shop';
import CartScreen from '../screens/application/cart/cart';
import AccountScreen from '../screens/application/account/account';
import OrderScreen from '../screens/application/orders/order';
import {useCart} from '../hooks/useStateManagers';
import {CartItem} from '../interface/application/cart';

const Tab = createBottomTabNavigator();

const Empty = () => <View />;

export default function TabApplication() {
  const {tabmodal, themecolor} = useAppSelector(appsettingState);
  const dispatch = useAppDispatch();
  const carts: CartItem[] = useCart((state: any) => state.cart);

  return (
    <Tab.Navigator
      screenOptions={({route, navigation}) => ({
        tabBarIcon: ({size: s, focused}) => {
          const size = 18;
          return route.name === 'Home' ? (
            <Pressable
              onPress={() => navigation.navigate('Home' as any)}
              style={[styles.tab]}>
              {focused ? (
                <HomeLogo width={size} height={size} />
              ) : (
                <InactiveHome width={size} height={size} />
              )}
              <StyledText
                text={'Home'}
                size={10}
                lineHeight={14}
                family={'Proxima Nova Alt Condensed Semibold'}
                align={'center'}
                colors={focused ? color.green : color.oblack}
              />
            </Pressable>
          ) : route.name === 'Shop' ? (
            <Pressable
              onPress={() => navigation.navigate('Shop' as any)}
              style={[styles.tab]}>
              {focused ? (
                <ActiveShop width={size} height={size} />
              ) : (
                <ShopLogo width={size} height={size} />
              )}
              <StyledText
                text={'Category'}
                size={10}
                lineHeight={14}
                family={'Proxima Nova Alt Condensed Semibold'}
                align={'center'}
                colors={focused ? color.green : color.oblack}
              />
            </Pressable>
          ) : route.name === 'Cart' ? (
            <Pressable
              onPress={() => navigation.navigate('Cart' as any)}
              style={[styles.tab]}>
              {focused ? (
                <ActiveCart width={size} height={size} />
              ) : carts?.length > 0 ? (
                <Pressable
                  onPress={() => navigation.navigate('Cart' as any)}
                  style={styles.n}>
                  <StyledText
                    text={carts?.length + ''}
                    size={14}
                    lineHeight={20}
                    family={'Proxima Nova Alt Condensed Bold'}
                    align={'center'}
                    colors={color.lightgreen}
                    clicked={() => navigation.navigate('Cart' as any)}
                  />
                </Pressable>
              ) : (
                <CartLogo width={size} height={size} />
              )}
              {carts?.length === 0 && (
                <StyledText
                  text={'Cart'}
                  size={12}
                  lineHeight={16}
                  family={'Proxima Nova Alt Condensed Semibold'}
                  align={'center'}
                  colors={focused ? color.green : color.oblack}
                  clicked={() => navigation.navigate('Cart' as any)}
                />
              )}
            </Pressable>
          ) : route.name === 'Orders' ? (
            <Pressable
              onPress={() => navigation.navigate('Orders' as any)}
              style={[styles.tab]}>
              {focused ? (
                <ActiveOrders width={size} height={size} />
              ) : (
                <OrdersLogo width={size} height={size} />
              )}
              <StyledText
                text={'Orders'}
                size={10}
                lineHeight={14}
                family={'Proxima Nova Alt Condensed Semibold'}
                align={'center'}
                colors={focused ? color.green : color.oblack}
              />
            </Pressable>
          ) : route.name === 'Account' ? (
            <Pressable
              onPress={() => navigation.navigate('Account' as any)}
              style={[styles.tab]}>
              {focused ? (
                <ActiveAccount width={size} height={20} />
              ) : (
                <AccountLogo width={20} height={20} />
              )}
              <StyledText
                text={'Account'}
                size={10}
                lineHeight={14}
                family={'Proxima Nova Alt Condensed Semibold'}
                align={'center'}
                colors={focused ? color.green : color.oblack}
              />
            </Pressable>
          ) : (
            <></>
          );
        },
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveBackgroundColor: 'white',
        tabBarStyle: {backgroundColor: color.white},
        tabBarHideOnKeyboard: true,
        animation: 'fade',
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Shop" component={ShopScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrderScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabtext: {color: color.oblack, fontSize: 9, fontWeight: '400'},
  tab: {
    backgroundColor: color.white,
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
    paddingTop: 12,
    gap: 4,
  },
  n: {
    backgroundColor: color.green,
    width: 32,
    height: 32,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

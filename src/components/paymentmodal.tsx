/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import color from '../navigators/color';
import StyledText from './styledtext';
import { BottomSheetModal } from './bottomsheet';
import { usePaystack } from 'react-native-paystack-webview';
import walletService from '../services/application/wallet';
import { useApiClient } from '../hooks/useclienthook';
import {
  EmailOrders,
  OrderData,
  OrderInitialize,
  PaystackOrder,
} from '../interface/application/order';
import { useAddress, useCart, User, useUser } from '../hooks/useStateManagers';
import { Address, Locators } from '../interface/application/address';
import { CartItem } from '../interface/application/cart';
import { ProductOption } from '../interface/application/home';
import useNavigationUpdate from '../hooks/useupdatenavigation';
import orderService from '../services/application/order';
import LottieView from 'lottie-react-native';
import Button from './button';
import { useEffect, useState } from 'react';

export default function PaymentModal({
  action,
  selected,
  setSelected,
  amount,
  total,
}: {
  action: (val: boolean) => void;
  setSelected: (val: string) => void;
  selected: any;
  amount: string | number;
  total: number;
}) {
  const client = useApiClient();
  const { navigation } = useNavigationUpdate();
  const user: User = useUser((state: any) => state.user);
  const address: Address = useAddress((state: any) => state.addres);
  const carts: CartItem[] = useCart((state: any) => state.cart);
  const payment: { orderId: string; reference: string } = useCart(
    (state: any) => state.payment,
  );
  const getPayment = useCart((state: any) => state.updatePayment);
  const location: Locators = useAddress((state: any) => state.location);
  const [loading, setLoading] = useState(false);
  // const [orderId, setOrderId] = useState('');
  // const [ref, setRef] = useState('');
  const data = [
    { name: 'Paystack', img: require('../assets/images/paystack.png') },
    { name: 'Wallet', img: require('../assets/images/wallet.jpg') },
  ];
  const fulladdress =
    address.street +
    ' ' +
    address.city +
    ', ' +
    address.state +
    ' ' +
    address.country;
  const orderData: OrderData = {
    userId: user.user_id,
    cartItems: carts.map(it => ({
      productId: it.product_id,
      bundleId: it.bundle_id,
      quantity: it.quantity,
      price: it.price,
      option: it.option as ProductOption,
      offerId: it.offer_id,
    })),
    shippingAddress: {
      fullName: address.label,
      street: address.street,
      location: address.city,
      phone: address.phone,
    },
    totalAmount: +amount,
    totalAmountPaid: total,
    deliveryFee: +location.price,
    local_government: location.name,
    voucherId: null,
    paymentMethod: selected,
  };
  const email: EmailOrders = {
    adminEmail: 'orders.feedmeafrica@gmail.com',
    userEmail: user.email,
    adminOrderProps: {
      orderNumber: '',
      customerName: user.display_name,
      customerPhone: address.phone,
      itemsOrdered: carts.map(it => ({
        title:
          it.bundle_id !== null
            ? it.bundles?.name + ''
            : it.offer_id !== null
            ? it.offers?.title + ''
            : it.products?.name + '',
        price: it.price,
        quantity: it.quantity,
      })),
      deliveryAddress: fulladdress,
      localGovernment: location.name,
    },
    userOrderProps: {
      orderNumber: '',
      customerName: user.display_name,
      customerPhone: address.phone,
      itemsOrdered: carts.map(it => ({
        title:
          it.bundle_id !== null
            ? it.bundles?.name + ''
            : it.offer_id !== null
            ? it.offers?.title + ''
            : it.products?.name + '',
        price: it.price,
        quantity: it.quantity,
      })),
      deliveryAddress: fulladdress,
      deliveryFee: +location.price,
      serviceCharge: 0,
      totalAmount: +amount,
      totalAmountPaid: total,
      userid: user.user_id,
    },
  };
  const initialize: OrderInitialize = {
    email: user.email,
    amount: total,
    orderDetails: orderData,
  };

  const paystackData: PaystackOrder = {
    email: user.email,
    amount: +total,
    type: 'direct_payment',
    orderId: payment.orderId,
    autoAppliedReferralVoucher: false,
    customerName: user.display_name,
    customerPhone: address.phone,
    itemsOrdered: carts.map(it => ({
      title:
        it.bundle_id !== null
          ? it.bundles?.name + ''
          : it.offer_id !== null
          ? it.offers?.title + ''
          : it.products?.name + '',
      price: it.price,
      quantity: it.quantity,
    })),
    deliveryAddress: fulladdress,
    deliveryFee: +location.price,
    localGovernment: location.name,
    serviceCharge: 0,
    subtotal: +amount,
    user_id: user.user_id,
  };

  // useEffect(() => {
  //   const getOrderId = async () =>
  //     await orderService.initialize(client, initialize).then(res => {
  //       console.log('res is => ', {res});
  //       if (res.success === true) {
  //         setOrderId(res.id);
  //         setRef(res.ref);
  //       } else {
  //         console.log(res);
  //       }
  //     });
  //   getOrderId();
  // }, []);

  const { popup } = usePaystack();

  const payNow = () => {
    popup.newTransaction({
      email: user.email,
      amount: +total,
      metadata: paystackData,
      reference: payment.reference,
      onSuccess: res => {
        // await walletService.sendEmail(client, email);
        setLoading(false);
        navigation.navigate('success');
      },
      onCancel: () => console.log('User cancelled'),
    });
  };

  async function handlePayment(val: 'paystack' | 'wallet') {
    setLoading(true);
    try {
      switch (val.toLowerCase()) {
        case 'paystack':
          return await orderService
            .initializePaystack(client, paystackData)
            .then((res: any) => {
              console.log({ res });
              if (res.authorization_url) {
                payNow();
              }
            });

        default:
          return await walletService
            .payWithWallet(client, orderData, email)
            .then((res: any) => {
              console.log({ res });
              if (res.success) {
                setLoading(false);
                return navigation.navigate('success');
              } else {
                Alert.alert(
                  'Payment Failed',
                  res.error || 'An error occurred during payment',
                  [{ text: 'OK', onPress: () => console.log('OK Pressed') }],
                );
                setLoading(false);
                return action(false);
              }
            });
      }
    } catch (err: any) {
      Alert.alert(
        'Payment Error',
        err.message || 'An error occurred during payment',
        [{ text: 'OK', onPress: () => console.log('OK Pressed') }],
      );
    } finally {
      setLoading(false);
    }
  }

  const clicked = async (item: any) => {
    console.log(item.name);
    setSelected(item.name);
    if (item.name === 'Paystack') {
      setLoading(true);
      await orderService.initialize(client, initialize).then((res: any) => {
        console.log('res is => ', { res });
        if (res) {
          getPayment({ orderId: res, reference: '' });
          setLoading(false);
        }
      });
    } else {
      setSelected(item.name);
    }
  };

  return (
    <BottomSheetModal
      onExitComplete={() => console.log('Animation done')}
      style={styles.gaps}
    >
      <Pressable onPress={() => action(false)} style={{ flex: 1 }} />
      <View style={styles.sheet}>
        <FlatList
          data={data}
          keyExtractor={it => it.name}
          numColumns={2}
          renderItem={({ item }) => (
            <View style={{ flex: 1, paddingHorizontal: 6 }}>
              <Pressable
                onPress={() => clicked(item)}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 10,
                  flexDirection: 'column',
                  paddingVertical: 14,
                  flex: 1,
                  borderWidth: 1.5,
                  borderRadius: 16,
                  borderColor:
                    selected === item.name ? color.green : color.lightwhite,
                  backgroundColor:
                    selected === item.name
                      ? color.lightgreen
                      : color.lightwhite,
                }}
              >
                <Image
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 40,
                    backgroundColor: color.white,
                  }}
                  alt={'item pics'}
                  source={item.img}
                  resizeMode="contain"
                />
                <StyledText
                  text={item.name}
                  size={12}
                  family={'Proxima Nova Alt Bold'}
                  align={'center'}
                  colors={color.black}
                  clicked={() => clicked(item)}
                  lineHeight={22}
                />
                <StyledText
                  text={'Pay with ' + item.name}
                  size={12}
                  family={'Proxima Nova Alt Regular'}
                  align={'center'}
                  colors={color.black}
                  clicked={() => clicked(item)}
                  lineHeight={22}
                />
                <StyledText
                  text={'Amount : ' + amount}
                  size={10}
                  family={'Proxima Nova Alt Bold'}
                  align={'center'}
                  colors={color.green}
                  clicked={() => clicked(item)}
                  lineHeight={20}
                />
              </Pressable>
            </View>
          )}
          ListHeaderComponent={
            <StyledText
              text={'Payment Methods'}
              size={18}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              clicked={() => {}}
              lineHeight={24}
            />
          }
          ListHeaderComponentStyle={{
            paddingBottom: 20,
            paddingLeft: 14,
            paddingTop: 20,
          }}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListFooterComponent={
            <View style={{ marginTop: 24 }}>
              {loading ? (
                <View style={{ width: '100%', height: 80 }}>
                  <LottieView
                    source={require('../assets/animations/Loading.json')}
                    autoPlay
                    loop
                    style={{ flex: 1 }}
                  />
                </View>
              ) : (
                <Button
                  text={'Pay'}
                  action={() => handlePayment(selected)}
                  style={styles.started}
                  textStyle={styles.strtext}
                  loading={loading}
                />
              )}
            </View>
          }
          // style={{gap: 12}}
        />
      </View>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 10,
  },
  closeBtn: {
    position: 'absolute',
    right: 16,
    top: 10,
  },
  dragIndicator: {
    fontSize: 28,
    color: '#ccc',
  },
  sheet: {
    // position: 'absolute',
    // bottom: 0,
    maxHeight: '80%',
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    paddingBottom: 20,
    paddingHorizontal: 12,
  },
  gaps: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-end',
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  count: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  image: {
    width: 30,
    height: 30,
    borderRadius: 30,
    objectFit: 'cover',
    borderWidth: 0.5,
    borderColor: color.lightwhite,
  },
  contentcontainer: { gap: 16 },
  strtext: { fontSize: 16, fontFamily: 'Inter_18pt-Medium' },
  lgntext: {
    fontSize: 16,
    fontFamily: 'Inter_18pt-Medium',
    color: color.green,
  },
  started: { flex: 1, backgroundColor: color.green, borderRadius: 8 },
  container: {
    flex: 1,
    backgroundColor: color.white,
    justifyContent: 'space-between',
    flexDirection: 'column',
    padding: 16,
    paddingBottom: 32,
  },
  top: { gap: 12, flex: 1, paddingBottom: 32 },
  bottom: { flexDirection: 'row', gap: 16 },
  tracker: {
    flexDirection: 'row',
    gap: 6,
  },
  textspace: { gap: 12, alignItems: 'center' },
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

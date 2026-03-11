/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import {Dimensions, FlatList, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import {useCallback, useState} from 'react';
import StyledText from '../../../components/styledtext';
import {Spacer} from '../home/home';
import CartModal from '../../../components/cartmodal';
import SpacebetweenView from '../../../components/spacebetweencomponet';
// import ProductModal from '../../../components/productmodal';
import SwitchingButton from '../../../components/switichingbutton';
import OrderCard, {
  OrderCompletedCard,
  OrderSubscriptionCard,
} from './components/ordercard';
import AddSub from '../../../assets/svg/addsubscription';
import {useFocusEffect} from '@react-navigation/native';
import {useOrder} from '../../../hooks/useStateManagers';
import {useApiClient} from '../../../hooks/useclienthook';
import {Order} from '../../../interface/application/order';
import OrderModal from '../../../components/orderModal';
import LottieView from 'lottie-react-native';

const {width, height} = Dimensions.get('window');

export default function OrderScreen() {
  const client = useApiClient();
  const [show, setShow] = useState(false);
  const [shows, setShows] = useState(false);
  const data = ['Ongoing', 'Completed'];
  const [active, setActive] = useState(data[0]);
  const setOrders = useOrder((state: any) => state.getOrders);
  const orders: Order[] = useOrder((state: any) => state.orders);
  const [selected, setSelected] = useState<Order>({} as Order);

  function getRender({item}: {item: Order}) {
    switch (active) {
      case 'Ongoing':
        return (
          <OrderCard
            item={item}
            action={() => {
              setSelected(item);
              setShow(!show);
            }}
          />
        );
      case 'Completed':
        return (
          <OrderCompletedCard item={item} action={() => setShows(!shows)} />
        );
      case 'Subscription':
        return (
          <OrderSubscriptionCard
            item={item}
            action={() => {
              setSelected(item);
              setShow(!show);
            }}
          />
        );

      default:
        return <View />;
    }
  }
  // Memoize fetchData with useCallback
  const fetchData = useCallback(async () => {
    console.log('started');
    try {
      const requests = [setOrders(client)];
      const [] = await Promise.all(requests);
    } catch (err: any) {
      console.error('Error fetching data:', err);
    } finally {
    }
  }, []);

  // Use useFocusEffect to run fetchData when the screen is focused
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData]), // fetchData is a dependency
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.full, styles.b]}>
        <SpacebetweenView
          first={
            <StyledText
              text={'Orders'}
              size={20}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={30}
            />
          }
          second={<View />}
        />
        <Spacer />
        <SwitchingButton data={data} active={active} setter={setActive} />
        <FlatList
          style={styles.scroll}
          data={
            active === 'Ongoing'
              ? orders.filter(it => it.status === 'order confirmed')
              : active === 'Completed'
              ? orders.filter(it => it.status === 'order delivered')
              : []
          }
          renderItem={({item}) => getRender({item})}
          keyExtractor={it => it.id}
          ListFooterComponent={
            active === 'Subscription' ? (
              <AddSub width={115} height={32} />
            ) : (
              <View />
            )
          }
          ListFooterComponentStyle={{paddingVertical: 14}}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={{width: width - 62, height: height / 2}}>
              <LottieView
                source={require('../../../assets/animations/NoData.json')}
                autoPlay
                loop
                style={{flex: 1}}
              />
            </View>
          }
        />
      </View>

      {shows && <CartModal action={setShows} />}
      {show && <OrderModal action={setShow} product={selected} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  b: {justifyContent: 'space-between', padding: 14},
  container: {flex: 1, backgroundColor: color.white},
  scroll: {flex: 1, padding: 12, gap: 40, flexDirection: 'column'},
  full: {flex: 1},
});

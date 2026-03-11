/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import {useCallback, useState} from 'react';
import StyledText from '../../../components/styledtext';
import {Spacer} from '../home/home';
import ItemWrapper from '../home/components/itemwrapper';
import CartModal from '../../../components/cartmodal';
import Button from '../../../components/button';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import EmptyCheck from '../../../assets/svg/emptycircle';
import Checked from '../../../assets/svg/checkedcircle';
import {useAppDispatch} from '../../../hooks/useDispatchHook';
import {
  // cartState,
  decreaseCart,
  updateStatus,
} from '../../../store/features/application/cart';
import TransparentClose from '../../../assets/svg/transparentclosedbutton';
import SharedUpdateButton from '../../../components/shareupdatebutton';
import ProductModal from '../../../components/productmodal';
import {Product} from '../../../interface/application/home';
import {useFocusEffect} from '@react-navigation/native';
import homeService from '../../../services/application/home';
import {useApiClient} from '../../../hooks/useclienthook';
import {useCart} from '../../../hooks/useStateManagers';
import {CartItem} from '../../../interface/application/cart';
import ProgressBar from '../../../components/progressbar';

export function getRemainder(val: number) {
  return val > 0 ? val : 0;
}

export default function CartScreen() {
  const client = useApiClient();
  const carts: CartItem[] = useCart((state: any) => state.cart);
  const total = Math.ceil(
    carts
      .filter(it => it.cart_id)
      .reduce((a, b) => a + +b.price * b.quantity, 0),
  );

  const totalength = carts.filter(it => it.cart_id).length;
  const dispatch = useAppDispatch();
  const [show, setShow] = useState(false);
  const [shows, setShows] = useState(false);
  const [cartz, setCartz] = useState<{cartId: string; quantity: number}>({
    cartId: '',
    quantity: 0,
  });
  // const {navigation} = useNavigationUpdate();
  const [bestseller, setBestseller] = useState<Product[]>([]);
  const [selected, setSelected] = useState<Product>({} as Product);
  const getCartsItem = useCart((state: any) => state.getCartItems);
  const updateQuantity = useCart(
    (state: any) => state.updateSingleCartQuantity,
  );
  const clearCart = useCart((state: any) => state.clearCart);
  const remainder = 50000 - total;
  const progressValue = total > 49999 ? 100 : (total / 50000) * 100;

  console.log(progressValue);

  async function handleClearCart() {
    console.log('started clearing');
    return await clearCart(client, async () => {
      return await getCartsItem(client);
    });
  }

  async function handleUpdateQuantity(
    cartid: string,
    quantity: number,
    id: string,
  ) {
    console.log('started updating ', quantity);
    setCartz({cartId: id, quantity});
    return await updateQuantity(client, id, quantity, async () => {
      return await getCartsItem(client).then((res: any) => {
        console.log(res);
        setCartz({cartId: '', quantity: 0});
      });
    });
  }

  // Memoize fetchData with useCallback
  const fetchData = useCallback(async () => {
    console.log('started');
    const tags = ['best-seller'];
    try {
      const requests = [
        ...tags.map(tag => homeService.getProductByTag(client, tag)),
        getCartsItem(client),
      ];
      const [bestsellers] = await Promise.all(requests);
      setBestseller(bestsellers);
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
      <View
        style={[styles.full, {justifyContent: 'space-between', padding: 14}]}>
        <SpacebetweenView
          first={
            <StyledText
              text={`Shopping Cart (${carts.length})`}
              size={20}
              family={'Proxima Nova Alt Condensed Bold'}
              align={'left'}
              colors={color.black}
              lineHeight={30}
            />
          }
          second={
            <Pressable onPress={handleClearCart} style={styles.v}>
              <StyledText
                text={'Clear'}
                size={14}
                lineHeight={24}
                family={'Inter_18pt-SemiBold'}
                align={'right'}
                colors={color.golden}
              />
            </Pressable>
          }
        />
        <FlatList
          style={styles.scroll}
          data={carts}
          renderItem={({item}) => (
            <View
              style={{
                borderBottomColor: color.lightwhite,
                borderBottomWidth: 1,
                paddingVertical: 12,
              }}>
              <View style={{flexDirection: 'row', gap: 10}}>
                <Pressable
                  onPress={() => dispatch(updateStatus(item.id))}
                  style={{
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                  }}>
                  {item.bundle_id !== null ? (
                    <Checked />
                  ) : item.products?.in_season ? (
                    <Checked />
                  ) : item.offer_id !== null ? (
                    <Checked />
                  ) : (
                    <EmptyCheck />
                  )}
                  <View style={styles.inp}>
                    <Image
                      source={{
                        uri:
                          item.bundle_id !== null
                            ? item.bundles?.thumbnail_url
                            : item.offer_id !== null
                            ? item.offers?.image_url
                            : item.products?.images[0] + '',
                      }}
                      resizeMode="contain"
                      style={{width: 40, height: 40}}
                    />
                  </View>
                </Pressable>
                <View
                  style={{
                    flex: 1,
                    gap: 2,
                  }}>
                  <SpacebetweenView
                    first={
                      <StyledText
                        text={
                          item.bundle_id !== null
                            ? item.bundles?.name + ''
                            : item.offer_id !== null
                            ? item.offers?.title + ''
                            : item.products?.name + ''
                        }
                        size={12}
                        family={'Proxima Nova Alt Regular'}
                        align={'left'}
                        colors={color.gray}
                        lineHeight={18}
                      />
                    }
                    second={
                      <TransparentClose
                        onPress={() => dispatch(decreaseCart(item.id))}
                      />
                    }
                  />
                  <View style={{flexDirection: 'row'}}>
                    <View
                      style={{
                        backgroundColor: color.lightwhite,
                        paddingHorizontal: 6,
                        paddingVertical: 2,
                        borderRadius: 20,
                      }}>
                      <StyledText
                        text={item.quantity + ''}
                        size={10}
                        lineHeight={20}
                        family={'Proxima Nova Alt Semibold'}
                        align={'center'}
                        colors={color.black}
                      />
                    </View>
                  </View>
                  <SpacebetweenView
                    first={
                      <StyledText
                        text={'N ' + item.price}
                        size={12}
                        lineHeight={22}
                        family={'Proxima Nova Alt Semibold'}
                        align={'left'}
                        colors={color.black}
                      />
                    }
                    second={
                      item.bundle_id === null && (
                        <SharedUpdateButton
                          increase={() =>
                            handleUpdateQuantity(
                              item.cart_id,
                              +item.quantity + 1,
                              item.id,
                            )
                          }
                          decrease={() =>
                            handleUpdateQuantity(
                              item.cart_id,
                              +item.quantity - 1,
                              item.id,
                            )
                          }
                          count={
                            cartz.cartId !== ''
                              ? cartz.cartId === item.id
                                ? cartz.quantity
                                : item.quantity
                              : item.quantity
                          }
                          size={12}
                          wrap={{
                            width: 80,
                            height: 28,
                            paddingHorizontal: 8,
                          }}
                        />
                      )
                    }
                  />
                </View>
              </View>
            </View>
          )}
          keyExtractor={it => it.id}
          ListFooterComponent={
            <>
              <Spacer />
              <ItemWrapper
                tag="best-seller"
                title={'You may also like'}
                data={bestseller.map(it => ({
                  ...it,
                  action: () => {
                    setShow(!show);
                    setSelected(it);
                  },
                }))}
              />
              <Spacer />
              <Spacer />
              <Spacer />
            </>
          }
        />
        <View style={{gap: 10, width: '100%'}}>
          <View
            style={{
              padding: 12,
              borderWidth: 2,
              borderColor:
                getRemainder(remainder) === 0 ? color.green : color.golden,
              borderRadius: 10,
              marginTop: 10,
              width: '100%',
              height: 77,
            }}>
            <ProgressBar
              text={
                getRemainder(remainder) === 0
                  ? 'Congratulations, you are enjoying a free delivery on this delivery.'
                  : `You need to add a total of N${getRemainder(
                      remainder,
                    )} to get a free delivery on all your product`
              }
              percent={progressValue}
              colors={
                getRemainder(remainder) === 0 ? color.green : color.golden
              }
            />
          </View>
          <View style={styles.bottom}>
            <View style={styles.bet}>
              <StyledText
                text={'Total'}
                size={14}
                lineHeight={24}
                family={'Proxima Nova Alt Condensed Regular'}
                align={'left'}
                colors={color.black}
              />
              <StyledText
                text={'N ' + total}
                size={15}
                family={'Proxima Nova Alt Condensed Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={25}
              />
            </View>
            <Button
              text={`Checkout (${totalength})`}
              action={() => {
                setShows(!shows);
                setSelected({} as Product);
              }}
              style={styles.started}
              textStyle={styles.strtext}
            />
          </View>
        </View>
      </View>

      {shows && <CartModal action={setShows} />}
      {show && <ProductModal action={setShow} product={selected} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  inp: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    width: 50,
    height: 50,
    borderColor: color.lightwhite,
    borderWidth: 1,
  },
  full: {flex: 1},
  v: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#FFFAEB',
    borderRadius: 20,
  },
  bet: {justifyContent: 'flex-end'},
  strtext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium'},
  lgntext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium', color: color.green},
  started: {flex: 1, backgroundColor: color.green, borderRadius: 8},
  b: {
    flex: 1,
    height: 100,
    borderRadius: 8,
    // backgroundColor: color.black,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {flex: 1, backgroundColor: color.white},
  scroll: {flex: 1, padding: 12, gap: 40, flexDirection: 'column'},
  spacebetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  spacer: {
    height: 16,
  },
  bottom: {flexDirection: 'row', gap: 16, paddingHorizontal: 12},
});

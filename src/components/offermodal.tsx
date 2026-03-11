/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import color from '../navigators/color';
import StyledText from './styledtext';
// import {useAppDispatch} from '../hooks/useDispatchHook';
import {BottomSheetModal} from './bottomsheet';
import Button from './button';
import useNavigationUpdate from '../hooks/useupdatenavigation';
import {useState} from 'react';
import Plus from '../assets/svg/plus';
import Minus from '../assets/svg/minus';
import {ScrollView} from 'react-native-gesture-handler';
import CloseButton from '../assets/svg/closebutton';
import {Spacer} from '../screens/application/home/home';
import SpacebetweenView from './spacebetweencomponet';
import SharedUpdateButton from './shareupdatebutton';
import {Product, ProductOption} from '../interface/application/home';
import {SellerOption} from './subscriptionmodal';
import ActiveCart from '../assets/svg/cart';
import {useCart} from '../hooks/useStateManagers';
import {useApiClient} from '../hooks/useclienthook';
import {AddCartItem} from '../interface/application/cart';
import {Bundle} from '../interface/application/bundle';
import {Offers} from '../interface/application/order';
import ProgressBar from './progressbar';

export default function OfferModal({
  action,
  product,
}: {
  action: (val: boolean) => void;
  product: Offers;
}) {
  const client = useApiClient();
  //   const dispatch = useAppDispatch();
  const {navigation} = useNavigationUpdate();
  const [count, setCount] = useState(1);
  const [carts, setCarts] = useState<ProductOption[]>([]);
  const addToCart = useCart((state: any) => state.addToCart);
  const getCartsItem = useCart((state: any) => state.getCartItems);
  const setBundle = useCart((state: any) => state.updateOffer);
  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    setLoading(true);
    const item: AddCartItem = {
      productId: null,
      quantity: count,
      selectedOption: null,
      bundleId: null,
      offerId: product.id,
    };
    console.log('started updating ', item);
    setBundle(product.id);
    return await addToCart(client, item, async () => {
      action(false);
      setLoading(false);
      return await getCartsItem(client);
    });
  }

  async function buyNow() {
    setLoading(true);
    return await handleAddToCart().then(res => {
      setLoading(false);
      navigation.navigate('checkoutd', {});
    });
  }

  return (
    <BottomSheetModal
      onExitComplete={() => console.log('Animation done')}
      style={styles.gaps}>
      <Pressable onPress={() => action(false)} style={{flex: 1}} />
      <View style={styles.sheet}>
        <View
          style={[
            styles.banner,
            {
              backgroundColor:
                product.status === 'active' ? color.lightgreen : color.lightred,
            },
          ]}>
          <StyledText
            text={product.status}
            size={12}
            family={'Proxima Nova Alt Bold'}
            align={'center'}
            colors={product.status === 'active' ? color.green : color.red}
            lineHeight={14}
            clicked={() => {}}
          />
        </View>
        <CloseButton
          onPress={() => action(false)}
          width={24}
          height={24}
          style={{position: 'absolute', top: 10, right: 10, zIndex: 9999}}
        />
        <Image
          source={{uri: product.image_url + ''}}
          resizeMode="cover"
          style={{height: 200}}
        />
        <View style={{flex: 1, paddingHorizontal: 12}}>
          <ScrollView style={{flex: 1, paddingVertical: 12}}>
            <Spacer />
            <StyledText
              text={product.title + ''}
              size={20}
              family={'Proxima Nova Alt Bold'}
              align={'left'}
              colors={color.black}
              lineHeight={30}
            />
            <Spacer />
            <StyledText
              text={product.description}
              size={12}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.gray}
              lineHeight={14}
            />
            <Spacer />
            <StyledText
              text={'Weight : ' + product.weight_per_slot}
              size={12}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.gray}
              lineHeight={16}
            />
            <Spacer />
            <View>
              <ProgressBar
                text={
                  'In stock : ' +
                  product.available_slots +
                  '/' +
                  product.total_slots
                }
                percent={Math.round(
                  (+product.available_slots / +product.total_slots) * 100,
                )}
                colors={color.green}
              />
            </View>
          </ScrollView>
        </View>
        <View style={styles.bottom}>
          <SharedUpdateButton
            increase={() => setCount(prev => prev + 1)}
            decrease={() => setCount(prev => prev - 1)}
            count={count}
          />
          <Button
            text={'Buy now'}
            action={buyNow}
            style={styles.started}
            textStyle={styles.strtext}
            loading={loading}
          />
          <Pressable onPress={handleAddToCart} style={styles.cart}>
            <ActiveCart
              onPress={handleAddToCart}
              fill={'white'}
              width={30}
              height={30}
            />
          </Pressable>
        </View>
      </View>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  cart: {
    width: 50,
    height: '100%',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: color.textgray,
    backgroundColor: color.white,
  },
  inp: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    width: 40,
    height: 40,
    borderColor: color.lightwhite,
    borderWidth: 1,
  },
  small: {
    width: 64,
    height: 64,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: color.gold,
    backgroundColor: color.white,
    padding: 2,
    overflow: 'hidden',
  },
  banner: {
    position: 'absolute',
    top: 15,
    left: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 60,
    zIndex: 20,
  },
  bet: {
    width: 120,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: color.green,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 12,
  },
  bottom: {flexDirection: 'row', gap: 16, paddingHorizontal: 12},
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
    height: '90%',
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    paddingBottom: 20,
    justifyContent: 'space-between',
    flexDirection: 'column',
    position: 'relative',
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
  count: {flexDirection: 'row', gap: 10, alignItems: 'center'},
  image: {
    width: 30,
    height: 30,
    borderRadius: 30,
    objectFit: 'cover',
    borderWidth: 0.5,
    borderColor: color.lightwhite,
  },
  contentcontainer: {gap: 16},
  strtext: {fontSize: 18},
  lgntext: {fontSize: 16, color: color.green},
  started: {flex: 1, backgroundColor: color.green, borderRadius: 8},
  container: {
    flex: 1,
    backgroundColor: color.white,
    justifyContent: 'space-between',
    flexDirection: 'column',
    padding: 16,
    paddingBottom: 32,
  },
  top: {gap: 12, flex: 1, paddingBottom: 32},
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

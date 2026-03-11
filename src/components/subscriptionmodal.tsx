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
import {ScrollView} from 'react-native-gesture-handler';
import CloseButton from '../assets/svg/closebutton';
import {Spacer} from '../screens/application/home/home';
import SpacebetweenView from './spacebetweencomponet';
import {useAppSelector} from '../hooks/useDispatchHook';
import {CartState, cartState} from '../store/features/application/cart';
import {Product, ProductOption} from '../interface/application/home';

export default function SubProductModal({
  action,
  product,
}: {
  action: (val: boolean) => void;
  product: Product;
}) {
  const cart = useAppSelector(cartState);
  const [carts, setCarts] = useState<ProductOption[]>([]);
  const total = Math.ceil(
    carts.filter(it => it.name).reduce((a, b) => a + +b.price, 0),
  );
  const totalength = carts.filter(it => it.name).length;
  //   const dispatch = useAppDispatch();
  const {navigation} = useNavigationUpdate();
  const [count, setCount] = useState(1);
  return (
    <BottomSheetModal
      onExitComplete={() => console.log('Animation done')}
      style={styles.gaps}>
      <Pressable onPress={() => action(false)} style={{flex: 1}} />
      <View style={styles.sheet}>
        <CloseButton
          onPress={() => action(false)}
          width={24}
          height={24}
          style={{position: 'absolute', top: 10, right: 10, zIndex: 9999}}
        />
        <Image
          source={{uri: product.images[0]}}
          resizeMode="cover"
          style={{height: 180}}
        />
        <View style={{flex: 1, paddingHorizontal: 12}}>
          <ScrollView style={{flex: 1, paddingVertical: 12}}>
            <StyledText
              text={product.name}
              size={16}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={30}
            />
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
              text={'Select Item    '}
              size={16}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={24}
            />
            <Spacer />
            {product.options.map(it => (
              <SellerOption
                key={it.name}
                item={it}
                carts={carts}
                setCart={setCarts}
              />
            ))}
          </ScrollView>
        </View>
        <View style={styles.bottom}>
          <View style={styles.bet}>
            <StyledText
              text={'Total'}
              size={14}
              lineHeight={28}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.black}
            />
            <StyledText
              text={'N ' + total}
              size={16}
              lineHeight={28}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
            />
          </View>
          <Button
            text={`Place Order (${totalength})`}
            action={() => navigation.navigate('checkoutd')}
            style={styles.started}
            textStyle={styles.strtext}
          />
        </View>
      </View>
    </BottomSheetModal>
  );
}

export const SellerOption = ({
  item,
  carts,
  setCart,
}: {
  item: ProductOption;
  carts: ProductOption[];
  setCart: (val: ProductOption[]) => void;
}) => {
  const findCart = carts.find(it => it.name === item.name);
  return (
    <View
      style={{
        paddingVertical: 14,
        borderBottomColor: color.lightwhite,
        borderBottomWidth: 1,
      }}>
      <SpacebetweenView
        first={
          <View style={{flexDirection: 'row', gap: 10}}>
            <View style={styles.inp}>
              <Image
                source={{uri: item.image}}
                resizeMode="cover"
                style={{width: 30, height: 30}}
              />
            </View>
            <View style={{gap: 4}}>
              <StyledText
                text={item.name}
                size={12}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={20}
              />
              <StyledText
                text={'N ' + item.price}
                size={12}
                family={'Proxima Nova Alt Regular'}
                align={'left'}
                colors={color.gray}
                lineHeight={20}
              />
            </View>
          </View>
        }
        second={
          <Pressable
            onPress={
              findCart?.name
                ? () => setCart(carts.filter(it => it.name !== item.name))
                : () => setCart([...carts, item])
            }
            style={{
              width: 20,
              height: 20,
              padding: 3,
              borderRadius: 100,
              borderColor: color.gray,
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'row',
              borderWidth: 1,
            }}>
            {findCart?.name && (
              <Pressable
                onPress={
                  findCart?.name
                    ? () => setCart(carts.filter(it => it.name !== item.name))
                    : () => setCart([...carts, item])
                }
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 30,
                  backgroundColor: color.green,
                }}
              />
            )}
          </Pressable>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
  bet: {justifyContent: 'flex-end', paddingHorizontal: 6},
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

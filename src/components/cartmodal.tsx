/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import color from '../navigators/color';
import StyledText from './styledtext';
import {BottomSheetModal} from './bottomsheet';
import Button from './button';
import useNavigationUpdate from '../hooks/useupdatenavigation';
import CloseButton from '../assets/svg/closebutton';
import SpacebetweenView from './spacebetweencomponet';
import Tooltip from '../assets/svg/tooltip';
import {useAddress, useCart} from '../hooks/useStateManagers';
import {CartItem} from '../interface/application/cart';
import {Locators} from '../interface/application/address';
import ProgressBar from './progressbar';
import {getRemainder} from '../screens/application/cart/cart';

export default function CartModal({action}: {action: (val: boolean) => void}) {
  const carts: CartItem[] = useCart((state: any) => state.cart);
  const location: Locators = useAddress((state: any) => state.location);
  const total = Math.ceil(
    carts
      .filter(it => it.cart_id)
      .reduce((a, b) => a + +b.price * b.quantity, 0),
  );

  const totalength = carts.filter(it => it.cart_id).length;
  //   const dispatch = useAppDispatch();
  const remainder = 50000 - total;
  const tols = total + (remainder > 0 ? +location.price : 0);
  const progressValue = total > 49999 ? 100 : (total / 50000) * 100;
  console.log(progressValue);
  const {navigation} = useNavigationUpdate();
  return (
    <BottomSheetModal
      onExitComplete={() => console.log('Animation done')}
      style={styles.gaps}>
      <Pressable onPress={() => action(false)} style={{flex: 1}} />
      <View style={styles.sheet}>
        <View style={{paddingHorizontal: 16, gap: 14}}>
          <SpacebetweenView
            first={
              <StyledText
                text={'Summary'}
                size={16}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                lineHeight={30}
                colors={color.black}
              />
            }
            second={
              <CloseButton
                onPress={() => action(false)}
                width={34}
                height={34}
              />
            }
          />
          <Summary right={total + ''} left={'Subtotal'} />
          <Summary right={'0'} left={'Promotion'} colors={'green'} />
          <Summary
            right={getRemainder(remainder) === 0 ? '0' : location.price}
            left={'Delivery fee'}
            tip={true}
          />
          <Summary right={'0'} left={'Service fee'} tip={true} />
          <SpacebetweenView
            first={
              <StyledText
                text={'Total'}
                size={16}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                lineHeight={26}
                colors={color.black}
              />
            }
            second={
              <StyledText
                text={'N ' + tols + ''}
                size={16}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                lineHeight={26}
                colors={color.black}
              />
            }
          />
          <View
            style={{
              padding: 12,
              borderWidth: 2,
              borderColor:
                getRemainder(remainder) === 0 ? color.green : color.golden,
              borderRadius: 10,
              marginTop: 10,
              height: 80,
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
        </View>
        <View style={styles.bottom}>
          <View style={styles.bet}>
            <StyledText
              text={'Total'}
              size={14}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.black}
              lineHeight={24}
            />
            <StyledText
              text={'N ' + tols}
              size={14}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={24}
            />
          </View>
          <Button
            text={`Checkout (${totalength})`}
            action={() => navigation.navigate('checkoutd', {})}
            style={styles.started}
            textStyle={styles.strtext}
          />
        </View>
      </View>
    </BottomSheetModal>
  );
}

export const Summary = ({
  colors,
  right,
  left,
  tip = false,
}: {
  colors?: string;
  right: string;
  left: string;
  tip?: boolean;
}) => (
  <SpacebetweenView
    first={
      <StyledText
        text={left + ' '}
        size={12}
        lineHeight={20}
        family={'Proxima Nova Alt Regular'}
        align={'left'}
        colors={'#6b6b6b'}>
        {tip && <Tooltip width={12} height={12} />}
      </StyledText>
    }
    second={
      <StyledText
        text={'N ' + right}
        size={12}
        family={'Proxima Nova Alt Semibold'}
        align={'right'}
        lineHeight={20}
        colors={colors || '#101828'}
      />
    }
  />
);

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
  bet: {justifyContent: 'flex-end'},
  strtext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium'},
  lgntext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium', color: color.green},
  started: {flex: 1, backgroundColor: color.green, borderRadius: 8},
  bottom: {flexDirection: 'row', gap: 16, paddingHorizontal: 16},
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
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    paddingVertical: 20,
    justifyContent: 'space-between',
    flexDirection: 'column',
    position: 'relative',
    gap: 32,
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

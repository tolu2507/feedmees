/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import color from '../navigators/color';
import StyledText from './styledtext';
// import {useAppDispatch} from '../hooks/useDispatchHook';
import {BottomSheetModal} from './bottomsheet';
import Button from './button';
import useNavigationUpdate from '../hooks/useupdatenavigation';
import {ScrollView} from 'react-native-gesture-handler';
import CloseButton from '../assets/svg/closebutton';
import SpacebetweenView from './spacebetweencomponet';
import {Order} from '../interface/application/order';
import {Spacer} from '../screens/application/home/home';

export default function OrderModal({
  action,
  product,
}: {
  action: (val: boolean) => void;
  product: Order;
}) {
  const {navigation} = useNavigationUpdate();
  return (
    <BottomSheetModal
      onExitComplete={() => console.log('Animation done')}
      style={styles.gaps}>
      <Pressable onPress={() => action(false)} style={{flex: 1}} />
      <View style={styles.sheet}>
        <View style={{flex: 1, paddingHorizontal: 12, paddingVertical: 24}}>
          <StyledText
            text={'Order Summary'}
            size={20}
            family={'Proxima Nova Alt Semibold'}
            align={'left'}
            colors={color.black}
            lineHeight={24}
          />
          <ScrollView
            style={{flex: 1, paddingVertical: 20}}
            showsVerticalScrollIndicator={false}>
            <SellerOption
              item={{
                name: 'Full Name',
                value: product.shipping_address.fullName,
              }}
            />
            <SellerOption
              item={{
                name: 'Phone Number',
                value: product.shipping_address.phone || 'null',
              }}
            />
            <SellerOption
              item={{
                name: 'Order ID',
                value: product.order_id ? product.order_id : 'null',
              }}
            />
            <SellerOption item={{name: 'Status', value: product.status}} />
            <SellerOption
              item={{name: 'Amount', value: 'N ' + product.total_amount + ''}}
            />
            <SellerOption
              item={{
                name: 'Total Amount',
                value: 'N ' + product.total_amount_paid + '',
              }}
            />
            <SellerOption
              item={{
                name: 'Payment Status',
                value: product.payment_status,
              }}
            />
            <SellerOption
              item={{
                name: 'Payment Method',
                value: product.payment_method || 'null',
              }}
            />
            <SellerOption item={{name: 'Status', value: product.status}} />
            <SellerOption
              item={{
                name: 'Reference',
                value: product.reference ? product.reference : 'null',
              }}
            />
            <SellerOption
              item={{
                name: 'Admin Viewed',
                value: product.admin_viewed ? 'Yes' : 'No',
              }}
            />
            <SellerOption
              item={{
                name: 'Shipping Address',
                value: product.shipping_address.street,
              }}
            />
            <SellerOption
              item={{
                name: 'Location',
                value: product.shipping_address.location,
              }}
            />
          </ScrollView>
        </View>
        <Spacer />
        {product.status === 'order delivered' && (
          <View style={styles.bottom}>
            <View style={styles.bet}>
              <StyledText
                text={'Total'}
                size={16}
                family={'Proxima Nova Alt Regular'}
                align={'left'}
                colors={color.black}
              />
              <StyledText
                text={'N ' + product.total_amount_paid}
                size={18}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
              />
            </View>
            <Button
              text={'Place Order Again'}
              action={() => navigation.navigate('checkoutd')}
              style={styles.started}
              textStyle={styles.strtext}
            />
          </View>
        )}
      </View>
    </BottomSheetModal>
  );
}

export const SellerOption = ({item}: {item: {name: string; value: string}}) => {
  return (
    <View
      style={{
        paddingVertical: 8,
        borderBottomColor: color.lightwhite,
        borderBottomWidth: 1,
      }}>
      <SpacebetweenView
        first={
          <View
            style={{
              flexDirection: 'row',
              gap: 10,
              alignItems: 'center',
              marginVertical: 6,
            }}>
            <StyledText
              text={'   ' + item.name + ' :'}
              size={14}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.black}
              lineHeight={20}
            />
          </View>
        }
        second={
          <StyledText
            text={item.value}
            size={14}
            family={'Proxima Nova Alt Semibold'}
            align={'right'}
            colors={color.green}
            lineHeight={20}
          />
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

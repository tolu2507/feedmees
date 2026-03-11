import {Image, Pressable, View, StyleSheet, FlatList} from 'react-native';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import SpacebetweenView from '../../../../components/spacebetweencomponet';
import useNavigationUpdate from '../../../../hooks/useupdatenavigation';
import CaretLeft from '../../../../assets/svg/greencaretright';
import ProgressBar from '../../../../components/progressbar';
import Addresses from '../../../../assets/svg/addressicon';
import {AddItemButton} from '../../cart/checkout';
import {CartItem} from '../../../../interface/application/cart';
import {Order} from '../../../../interface/application/order';

export default function OrderCard({
  item,
  action,
}: {
  item: Order;
  action: () => void;
}) {
  const text =
    item.shipping_address.street + ' ' + item.shipping_address.location;
  return (
    <Pressable onPress={action} style={styles.card}>
      <View style={styles.container}>
        <View style={styles.b}>
          <Pressable onPress={action} style={styles.n}>
            <View style={styles.inp}>
              <Image
                source={{
                  uri: item?.order_items[0]?.products?.images[0] + '' || '',
                }}
                resizeMode="cover"
                style={styles.img}
              />
            </View>
          </Pressable>
          <View style={styles.body}>
            <SpacebetweenView
              first={
                <View style={styles.gap}>
                  <StyledText
                    text={item.order_id}
                    size={14}
                    family={'Proxima Nova Alt Semibold'}
                    align={'left'}
                    colors={color.black}
                    clicked={action}
                    lineHeight={20}
                    nol={1}
                  />
                  <StyledText
                    text={
                      item.order_items.length + ' items | N' + item.total_amount
                    }
                    size={12}
                    family={'Proxima Nova Alt Regular'}
                    align={'left'}
                    colors={color.gray}
                    lineHeight={18}
                    clicked={action}
                  />
                </View>
              }
              second={
                <StyledText
                  text={'View details '}
                  size={13}
                  family={'Proxima Nova Alt Regular'}
                  align={'right'}
                  colors={color.green}
                  lineHeight={18}
                  clicked={action}>
                  <CaretLeft />
                </StyledText>
              }
            />
          </View>
        </View>
      </View>
      <View style={styles.v}>
        <StyledText
          text={' ' + text}
          size={12}
          family={'Proxima Nova Alt Regular'}
          align={'left'}
          colors={color.black}
          position="left"
          lineHeight={16}>
          <Addresses />
        </StyledText>
        <View style={styles.m}>
          <ProgressBar
            text="Order received"
            percent={
              item.status === 'order confirmed' &&
              item.payment_status === 'Paid'
                ? 100
                : item.status === 'order confirmed' &&
                  item.payment_status === 'Pending'
                ? 50
                : 0
            }
          />
          <ProgressBar
            text="On the way"
            percent={item.admin_viewed ? 100 : 50}
          />
          <ProgressBar text="Delivered" percent={0} />
        </View>
      </View>
    </Pressable>
  );
}

export function OrderCompletedCard({
  item,
  action,
}: {
  item: any;
  action: () => void;
}) {
  return (
    <Pressable onPress={action} style={styles.container}>
      <View style={styles.b}>
        <Pressable onPress={action} style={styles.n}>
          <View style={styles.inp}>
            <Image
              source={require('../../../../assets/images/orange.png')}
              resizeMode="contain"
              style={styles.img}
            />
          </View>
        </Pressable>
        <View style={styles.body}>
          <SpacebetweenView
            first={
              <View style={styles.gap}>
                <StyledText
                  text={'Order ' + item.price}
                  size={16}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                />
                <StyledText
                  text={'1st May, 2024, 8:33am'}
                  size={12}
                  family={'Proxima Nova Alt Regular'}
                  align={'left'}
                  colors={color.gray}
                  lineHeight={18}
                />
              </View>
            }
            second={
              <View style={styles.gap}>
                <StyledText
                  text={'N ' + item.price}
                  size={15}
                  family={'Proxima Nova Alt Semibold'}
                  align={'right'}
                  colors={color.black}
                />
                <StyledText
                  text={'View details '}
                  size={13}
                  family={'Proxima Nova Alt Regular'}
                  align={'right'}
                  colors={color.green}
                  lineHeight={18}
                  clicked={action}>
                  <CaretLeft />
                </StyledText>
              </View>
            }
          />
        </View>
      </View>
    </Pressable>
  );
}

export function OrderSubscriptionCard({
  item,
  action,
}: {
  item: any;
  action: () => void;
}) {
  const {navigation} = useNavigationUpdate();
  return (
    <Pressable onPress={action} style={styles.container}>
      <View style={styles.b}>
        <Pressable onPress={() => {}} style={styles.n}>
          <View style={styles.inp}>
            <Image
              source={require('../../../../assets/images/orange.png')}
              resizeMode="contain"
              style={styles.img}
            />
          </View>
        </Pressable>
        <View style={styles.body}>
          <SpacebetweenView
            first={
              <View style={styles.gap}>
                <StyledText
                  text={'Fit fam Bundle'}
                  size={16}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                />
                <StyledText
                  text={'Weekly on wednesday'}
                  size={12}
                  family={'Proxima Nova Alt Regular'}
                  align={'left'}
                  colors={color.gray}
                  lineHeight={18}
                />
              </View>
            }
            second={
              <View style={styles.gap}>
                <StyledText
                  text={'N ' + item.price}
                  size={15}
                  family={'Proxima Nova Alt Semibold'}
                  align={'right'}
                  colors={color.black}
                />
                <StyledText
                  text={'View details '}
                  size={13}
                  family={'Proxima Nova Alt Regular'}
                  align={'right'}
                  colors={color.green}
                  lineHeight={18}
                  clicked={() => navigation.navigate('')}>
                  <CaretLeft />
                </StyledText>
              </View>
            }
          />
        </View>
      </View>
    </Pressable>
  );
}

export function OrderCheckoutCard({
  items,
  action,
}: {
  items: CartItem[];
  action: () => void;
  }) {
    const {navigation} = useNavigationUpdate();
  return (
    <FlatList
      data={items}
      renderItem={({item}) => (
        <Pressable onPress={action} style={styles.container}>
          <View style={styles.b}>
            <Pressable onPress={action} style={styles.n}>
              <View style={styles.inp}>
                <Image
                  source={{
                    uri:
                      item.bundle_id !== null
                        ? item?.bundles?.thumbnail_url
                        : item.offer_id !== null
                        ? item.offers?.image_url + ''
                        : item?.products?.images[0] + '',
                  }}
                  resizeMode="cover"
                  style={styles.img}
                />
              </View>
            </Pressable>
            <View style={styles.body}>
              <SpacebetweenView
                first={
                  <View style={styles.gap}>
                    <StyledText
                      text={
                        item.bundle_id !== null
                          ? item?.bundles?.name + ''
                          : item.offer_id !== null
                          ? item.offers?.title + ''
                          : item?.products?.name + ''
                      }
                      size={12}
                      family={'Proxima Nova Alt Semibold'}
                      align={'left'}
                      colors={color.black}
                      lineHeight={22}
                    />
                    <StyledText
                      text={'N ' + item.price}
                      size={10}
                      family={'Proxima Nova Alt Regular'}
                      align={'left'}
                      colors={color.gray}
                      lineHeight={14}
                    />
                  </View>
                }
                second={<View />}
              />
            </View>
          </View>
        </Pressable>
      )}
      keyExtractor={it => it.id}
      ListFooterComponent={
        <View>
          <AddItemButton action={() => navigation.navigate('home')} />
        </View>
      }
      ListFooterComponentStyle={styles.i}
    />
  );
}

const styles = StyleSheet.create({
  i: {paddingVertical: 12},
  v: {gap: 12, marginTop: 12},
  card: {
    borderWidth: 1,
    borderColor: color.lightwhite,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingBottom: 12,
    marginBottom: 12,
  },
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
  container: {
    borderBottomColor: color.lightwhite,
    borderBottomWidth: 1,
    paddingVertical: 12,
  },
  b: {flexDirection: 'row', gap: 10, alignItems: 'center'},
  gap: {gap: 6},
  body: {
    flex: 1,
    gap: 2,
  },
  img: {width: 40, height: 40},
  n: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  m: {
    flexDirection: 'row',
    gap: 6,
    width: '100%',
    alignItems: 'center',
  },
});

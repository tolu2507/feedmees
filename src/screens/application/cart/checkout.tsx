/* eslint-disable react-native/no-inline-styles */
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import {ScrollView} from 'react-native-gesture-handler';
import CaretLeft from '../../../assets/svg/caretleft';
import CaretRight from '../../../assets/svg/caretright';
import StyledText from '../../../components/styledtext';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import SharedUpdateButton from '../../../components/shareupdatebutton';
import {
  cartState,
  CartState,
  updateQuantity,
} from '../../../store/features/application/cart';
import {useAppDispatch, useAppSelector} from '../../../hooks/useDispatchHook';
import {Spacer} from '../home/home';
import {ReactNode, useState} from 'react';
import Button from '../../../components/button';
import {Summary} from '../../../components/cartmodal';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import AddressModal from '../../../components/addressmodal';
import ProgressBar from '../../../components/progressbar';

export default function Checkout() {
  const {navigation} = useNavigationUpdate();
  const dispatch = useAppDispatch();
  const carts = useAppSelector(cartState).filter(item => item.status);
  const [showAddress, setShowAddress] = useState(false);
  const [bundle, setBundle] = useState(false);
  const total = Math.ceil(
    carts
      .filter(it => it.status)
      .reduce((a, b) => a + +b.price * b.quantity, 0),
  );

  const remainder = 50000 - total;
  const progressValue = total > 49999 ? 100 : (total / 50000) * 100;
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Pressable onPress={() => navigation.goBack()} style={styles.top}>
            <CaretLeft />
            <StyledText
              text={'Checkout'}
              size={16}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={30}
            />
          </Pressable>
          <SpacebetweenView
            first={
              <StyledText
                text={'Order Summary'}
                size={18}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={30}
              />
            }
            second={
              <View style={[styles.top, {paddingBottom: 0, gap: 6}]}>
                <Pressable
                  onPress={() => setBundle(!bundle)}
                  style={{
                    borderRadius: 6,
                    borderWidth: 1,
                    borderColor: color.lightwhite,
                    width: 20,
                    height: 20,
                    backgroundColor: bundle ? color.black : 'transparent',
                  }}
                />
                <StyledText
                  text={'Create Bundle'}
                  size={14}
                  family={'Proxima Nova Alt Regular'}
                  align={'left'}
                  colors={color.black}
                  lineHeight={18}
                />
              </View>
            }
          />
          <Spacer />
          {carts.map(it => (
            <Orders key={it.id} item={it} dispatch={dispatch} />
          ))}
          <Spacer />
          <AddItemButton action={() => {}} />
          <Spacer />
          <View
            style={{
              borderBottomColor: color.lightwhite,
              borderBottomWidth: 1,
              gap: 24,
            }}>
            <Iconandtext icon={<View />} text={'Standard Delivery'} />
            <Iconandtext
              icon={<View />}
              text={'Priority Delivery'}
              sub={'+ N500'}
            />
            <Iconandtext icon={<View />} text={'Scheduled Delivery'} />
            <Iconandtext
              icon={<View />}
              text={'No 20, Amuwo Odofin Estate, Mile 2, Lagos '}
              sub={'Delivery Address'}
            />
          </View>
          <IconTextActionButton
            icon={<View />}
            text="Send as a gift"
            action={() => {}}
          />
          <IconTextActionButton
            icon={<View />}
            text="Leave a note"
            action={() => {}}
          />
          <Spacer />
          <View style={{gap: 14}}>
            <Summary right={total + ''} left={'Subtotal'} />
            <Summary right={'-1,000'} left={'Promotion'} colors={'green'} />
            <Summary right={'500'} left={'Delivery fee'} tip={true} />
            <Summary right={'450'} left={'Service fee'} tip={true} />
            <SpacebetweenView
              first={
                <StyledText
                  text={'Total'}
                  size={16}
                  family={'Proxima Nova Alt Bold'}
                  align={'left'}
                  lineHeight={20}
                  colors={color.black}
                />
              }
              second={
                <StyledText
                  text={'N ' + total + ''}
                  size={16}
                  family={'Proxima Nova Alt Bold'}
                  align={'left'}
                  lineHeight={20}
                  colors={color.black}
                />
              }
            />
            <View
              style={{
                padding: 12,
                borderWidth: 2,
                borderColor: color.golden,
                borderRadius: 10,
                marginTop: 10,
              }}>
              <ProgressBar
                text={`You need to add a total of N${remainder} to get a free delivery on all your product`}
                percent={progressValue}
                colors={color.golden}
              />
            </View>
          </View>
          <Spacer />
          <Button
            text={'Make Payment'}
            action={() => {}}
            style={styles.started}
            textStyle={styles.strtext}
          />
        </ScrollView>
      </View>

      {showAddress && <AddressModal action={setShowAddress} />}
    </SafeAreaView>
  );
}

export const AddItemButton = ({action}: {action: () => void}) => (
  <Pressable onPress={action} style={styles.tops}>
    <Pressable
      onPress={action}
      style={{
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 32,
        backgroundColor: color.lightwhite,
      }}>
      <StyledText
        text={'+ Add Items'}
        size={12}
        family={'Proxima Nova Alt Semibold'}
        align={'center'}
        colors={color.green}
        lineHeight={22}
        clicked={action}
      />
    </Pressable>
  </Pressable>
);

const Orders = ({
  item,
  dispatch,
}: {
  item: CartState;
  dispatch: (val: any) => void;
}) => (
  <View
    style={{
      paddingVertical: 12,
      borderBottomColor: color.lightwhite,
      borderBottomWidth: 1,
    }}>
    <SpacebetweenView
      first={
        <View style={styles.tops}>
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: color.lightwhite,
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'row',
            }}>
            <Image
              source={require('../../../assets/images/orange.png')}
              style={{width: 40, height: 40}}
              resizeMode="contain"
            />
          </View>
          <View style={{gap: 4}}>
            <StyledText
              text={item.title}
              size={14}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={24}
            />
            <StyledText
              text={'N ' + item.price}
              size={12}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.black}
              // lineHeight={20}
            />
          </View>
        </View>
      }
      second={
        <SharedUpdateButton
          increase={() =>
            dispatch(updateQuantity({id: item.id, act: 'increase'}))
          }
          decrease={() =>
            dispatch(updateQuantity({id: item.id, act: 'decrease'}))
          }
          count={item.quantity}
          size={16}
          wrap={{
            width: 80,
            height: 28,
            paddingHorizontal: 8,
          }}
        />
      }
    />
  </View>
);

export const Iconandtext = ({
  icon,
  text,
  sub,
  colors = color.black,
  action = () => {},
}: {
  icon: ReactNode;
  text: string;
  sub?: string;
  colors?: string;
  action?: () => void;
}) => (
  <Pressable onPress={action} style={styles.tops}>
    <Pressable onPress={action}>{icon}</Pressable>
    <Pressable onPress={action}>
      <StyledText
        text={text}
        size={12}
        family={'Proxima Nova Alt Semibold'}
        align={'left'}
        colors={colors}
        lineHeight={22}
        clicked={action}
      />
      {sub && (
        <StyledText
          text={sub}
          size={12}
          family={'Proxima Nova Alt Regular'}
          align={'left'}
          colors={color.black}
          lineHeight={18}
          clicked={action}
        />
      )}
    </Pressable>
  </Pressable>
);

export const IconTextActionButton = ({
  icon,
  text,
  action,
  show = true,
  colors = color.black,
}: {
  icon: ReactNode;
  text: string;
  action: () => void;
  show?: boolean;
  colors?: string;
}) => (
  <Pressable
    onPress={action}
    style={{
      borderBottomColor: show ? color.lightwhite : '',
      borderBottomWidth: show ? 1 : 0,
      paddingVertical: show ? 14 : 20,
    }}>
    <SpacebetweenView
      first={
        <Iconandtext action={action} icon={icon} text={text} colors={colors} />
      }
      second={<CaretRight onPress={action} />}
    />
  </Pressable>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: color.white},
  content: {flex: 1, padding: 16},
  top: {
    flexDirection: 'row',
    // gap: 20,
    alignItems: 'center',
    paddingBottom: 20,
  },
  tops: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
    alignItems: 'center',
  },
  strtext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium'},
  lgntext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium', color: color.green},
  started: {flex: 1, backgroundColor: color.green, borderRadius: 8},
});

/* eslint-disable react-native/no-inline-styles */
import { FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import { ScrollView } from 'react-native-gesture-handler';
import CaretLeft from '../../../assets/svg/caretwithbackground';
import CaretRight from '../../../assets/svg/caretright';
import StyledText from '../../../components/styledtext';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import { Spacer } from '../home/home';
import { ReactNode, useState } from 'react';
import Button from '../../../components/button';
import { Summary } from '../../../components/cartmodal';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import SwitchingButton from '../../../components/switichingbutton';
import { OrderCheckoutCard } from '../orders/components/ordercard';
import Legal from '../../../assets/svg/legal';
import Addresses from '../../../assets/svg/addressicon';
import Referral from '../../../assets/svg/referral';
import { Input } from '../../../components/input';
import { useAddress, useCart } from '../../../hooks/useStateManagers';
import { CartItem } from '../../../interface/application/cart';
import AddressModal from '../../../components/addressmodal';
import { Address, Locators } from '../../../interface/application/address';
import LocationModal from '../../../components/locationmodal';
import PaymentModal from '../../../components/paymentmodal';
import ProgressBar from '../../../components/progressbar';
import { getRemainder } from './cart';
import { View } from 'tamagui';

export default function SubCheckout() {
  const { navigation } = useNavigationUpdate();
  const station = useCart((state: any) => state.bundle);
  // const stationoffer = useCart((state: any) => state.offer);
  const sta = station === '' ? false : true;

  // const dispatch = useAppDispatch();
  const address: Address = useAddress((state: any) => state.addres);
  const carts: CartItem[] = useCart((state: any) => state.cart);
  const location: Locators = useAddress((state: any) => state.location);
  const [select, setSelect] = useState('Standard Delivery');
  const [selects, setSelects] = useState('');
  const [selectz, setSelectz] = useState<string[]>([]);
  const total = Math.ceil(carts.reduce((a, b) => a + +b.price * b.quantity, 0));
  const data = ['Delivery & Payments'];
  const [active, setActive] = useState(sta ? data[0] : data[0]);
  const [showAddress, setShowAddress] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentType, setPaymentType] = useState('');
  const remainder = 50000 - total;
  const progressValue = total > 49999 ? 100 : (total / 50000) * 100;
  console.log(progressValue);
  const tols = total + (remainder > 0 ? +location.price : 0);
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Pressable onPress={() => navigation.goBack()} style={styles.top}>
            <CaretLeft />
            <StyledText
              text={'  Checkout'}
              size={20}
              family={'Proxima Nova Condensed Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={30}
            />
          </Pressable>
          <SwitchingButton data={data} active={active} setter={setActive} />
          <Spacer />
          <SpacebetweenView
            first={
              <StyledText
                text={'Order Summary'}
                size={16}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={26}
              />
            }
            second={<View />}
          />
          <OrderCheckoutCard items={carts} action={() => {}} />
          <Spacer />
          {active !== 'Delivery & Payments' && (
            <View style={{ gap: 14 }}>
              <StyledText
                text={'How often do you want to receive this plan ? '}
                size={14}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={24}
              />
              <Iconandtext
                icon={
                  <Select
                    select={selects === 'One time purchase'}
                    setSelect={() => setSelects('One time purchase')}
                  />
                }
                text={'One time purchase'}
              />
              <Iconandtext
                icon={
                  <Select
                    select={selects === 'Daily'}
                    setSelect={() => setSelects('Daily')}
                  />
                }
                text={'Daily'}
              />
              <Iconandtext
                icon={
                  <Select
                    select={selects === 'Weekly'}
                    setSelect={() => setSelects('Weekly')}
                  />
                }
                text={'Weekly'}
              />
              <Iconandtext
                icon={
                  <Select
                    select={selects === 'Biweekly'}
                    setSelect={() => setSelects('Biweekly')}
                  />
                }
                text={'Biweekly'}
              />
              <Iconandtext
                icon={
                  <Select
                    select={selects === 'Monthly'}
                    setSelect={() => setSelects('Monthly')}
                  />
                }
                text={'Monthly'}
              />
              <Iconandtext
                icon={
                  <Select
                    select={selects === 'Custom'}
                    setSelect={() => setSelects('Custom')}
                  />
                }
                text={'Custom'}
              />
              {selects !== '' && selects !== 'One time purchase' && (
                <View style={{ width: '100%', gap: 14, marginTop: 20 }}>
                  <StyledText
                    text={'Days of the week '}
                    size={15}
                    family={'Proxima Nova Alt Semibold'}
                    align={'left'}
                    colors={color.black}
                    lineHeight={20}
                  />
                  <FlatList
                    contentContainerStyle={{ gap: 12, paddingBottom: 20 }}
                    data={[
                      'Monday',
                      'Tuseday',
                      'Wednesday',
                      'Thursday',
                      'Friday',
                      'Saturday',
                    ]}
                    numColumns={2}
                    keyExtractor={it => it}
                    renderItem={({ item }) => (
                      <View style={{ flex: 1 }}>
                        <Iconandtext
                          icon={
                            <SquareSelect
                              select={item}
                              setSelect={setSelectz}
                              arr={selectz}
                            />
                          }
                          text={item}
                        />
                      </View>
                    )}
                  />
                  <Input
                    item={{
                      isNumber: false,
                      value: '',
                      onChange: () => {},
                      error: false,
                      text: 'Preffered Delivery Time Range',
                      placeholder: '',
                    }}
                  />

                  <Input
                    item={{
                      isNumber: false,
                      value: '',
                      onChange: () => {},
                      error: false,
                      text: 'Subscription Time frame',
                      placeholder: '',
                    }}
                  />
                </View>
              )}
            </View>
          )}
          {active === 'Delivery & Payments' && (
            <View
              style={{
                borderBottomColor: color.lightwhite,
                borderBottomWidth: 1,
                gap: 14,
                paddingBottom: 12,
              }}
            >
              <Iconandtext
                icon={
                  <Select
                    select={select === 'Standard Delivery'}
                    setSelect={() => setSelect('Standard Delivery')}
                  />
                }
                text={'Standard Delivery'}
              />
              <Iconandtext
                icon={
                  <Select
                    select={select === 'Priority Delivery'}
                    setSelect={() => setSelect('Priority Delivery')}
                  />
                }
                text={'Priority Delivery'}
                sub={'+ N500'}
              />
              <Iconandtext
                icon={
                  <Select
                    select={select === 'Scheduled Delivery'}
                    setSelect={() => setSelect('Scheduled Delivery')}
                  />
                }
                text={'Scheduled Delivery'}
              />
              <IconTextActionButton
                show={false}
                icon={<Addresses />}
                text={
                  address?.id
                    ? `${address?.street} ${address?.city} ${address?.state}, ${address?.country}`
                    : 'No address selected'
                }
                sub={'Delivery Address'}
                action={() => setShowAddress(!showAddress)}
                secondicon={
                  <Pressable
                    style={{
                      backgroundColor: color.lightgreen,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 50,
                    }}
                    onPress={() => setShowAddress(!showAddress)}
                  >
                    <StyledText
                      text={'Change'}
                      size={10}
                      family={'Proxima Nova Alt Bold'}
                      align={'center'}
                      colors={color.green}
                      clicked={() => setShowAddress(!showAddress)}
                      lineHeight={16}
                    />
                  </Pressable>
                }
              />
              <IconTextActionButton
                show={false}
                icon={<Addresses />}
                text={`${location.name}`}
                sub={`${location.price}`}
                action={() => setShowLocation(!showLocation)}
                secondicon={
                  <Pressable
                    style={{
                      backgroundColor: color.lightgreen,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 50,
                    }}
                    onPress={() => setShowLocation(!showLocation)}
                  >
                    <StyledText
                      text={
                        !location.id
                          ? 'Select local government'
                          : 'Change L.G.A'
                      }
                      size={10}
                      family={'Proxima Nova Alt Bold'}
                      align={'center'}
                      colors={color.green}
                      clicked={() => setShowLocation(!showLocation)}
                      lineHeight={16}
                    />
                  </Pressable>
                }
              />
            </View>
          )}
          <Spacer />
          {active === 'Delivery & Payments' && (
            <View>
              {active !== 'Delivery & Payments' ? (
                <View
                  style={{
                    borderBottomColor: color.lightwhite,
                    borderBottomWidth: 1,
                    gap: 24,
                    paddingBottom: 12,
                  }}
                >
                  <IconTextActionButton
                    show={false}
                    icon={<Addresses />}
                    text={`${address.street} ${address.city} ${address.state}, ${address.country}`}
                    sub={'Delivery Address'}
                    action={() => setShowAddress(!showAddress)}
                    secondicon={
                      <Pressable
                        style={{
                          backgroundColor: color.lightgreen,
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 50,
                        }}
                        onPress={() => setShowAddress(!showAddress)}
                      >
                        <StyledText
                          text={'Change'}
                          size={10}
                          family={'Proxima Nova Alt Bold'}
                          align={'center'}
                          colors={color.green}
                          clicked={() => setShowAddress(!showAddress)}
                          lineHeight={16}
                        />
                      </Pressable>
                    }
                  />
                </View>
              ) : (
                <IconTextActionButton
                  icon={<Referral />}
                  text="Send as a gift"
                  action={() => {}}
                />
              )}
              <IconTextActionButton
                icon={<Legal />}
                text="Leave a note"
                action={() => {}}
              />
              <Spacer />
              <View style={{ gap: 14 }}>
                <Summary right={total + ''} left={'Subtotal'} />
                <Summary right={'0'} left={'Promotion'} colors={'green'} />
                <Summary
                  right={getRemainder(remainder) === 0 ? '0' : location.price}
                  left={'Delivery fee'}
                  tip={true}
                />
                <Summary right={'0'} left={'Service fee'} tip={true} />
                <View
                  style={{
                    padding: 12,
                    borderWidth: 2,
                    borderColor:
                      getRemainder(remainder) === 0
                        ? color.green
                        : color.golden,
                    borderRadius: 10,
                    marginTop: 10,
                  }}
                >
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
                <Spacer />
                <SpacebetweenView
                  first={
                    <StyledText
                      text={'Total'}
                      size={13}
                      family={'Proxima Nova Alt Bold'}
                      align={'left'}
                      lineHeight={20}
                      colors={color.black}
                    />
                  }
                  second={
                    <StyledText
                      text={'N ' + tols + ''}
                      size={13}
                      family={'Proxima Nova Alt Bold'}
                      align={'left'}
                      lineHeight={20}
                      colors={color.black}
                    />
                  }
                />
              </View>
            </View>
          )}
          <Spacer />
          <Button
            text={active === 'Delivery & Payments' ? 'Make Payment' : 'Next'}
            action={
              active === 'Delivery & Payments'
                ? address?.id
                  ? () => setShowPayment(!showPayment)
                  : () => setShowAddress(!showAddress)
                : () => setActive('Delivery & Payments')
            }
            style={styles.started}
            textStyle={styles.strtext}
          />
        </ScrollView>
      </View>
      {showAddress && <AddressModal action={setShowAddress} />}
      {showLocation && <LocationModal action={setShowLocation} />}
      {showPayment && (
        <PaymentModal
          amount={total}
          selected={paymentType}
          setSelected={setPaymentType}
          action={setShowPayment}
          total={tols}
          // total={100}
        />
      )}
    </SafeAreaView>
  );
}

export const Select = ({
  select,
  setSelect,
}: {
  select: boolean;
  setSelect: () => void;
}) => (
  <Pressable
    onPress={setSelect}
    style={{
      width: 20,
      height: 20,
      padding: 4,
      borderRadius: 100,
      borderColor: select ? color.green : color.gray,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      borderWidth: 1,
      backgroundColor: select ? color.lightgreen : color.white,
    }}
  >
    {select && (
      <Pressable
        onPress={setSelect}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 50,
          backgroundColor: color.green,
        }}
      />
    )}
  </Pressable>
);

export const SquareSelect = ({
  select,
  setSelect,
  arr,
}: {
  select: string;
  setSelect: (val: string[]) => void;
  arr: string[];
}) => (
  <Pressable
    onPress={() => {
      const newArr = arr.includes(select)
        ? arr.filter(it => it !== select)
        : [...arr, select];
      setSelect(newArr);
    }}
    style={{
      width: 20,
      height: 20,
      padding: 2,
      borderRadius: 5,
      borderColor: arr.includes(select) ? color.green : color.gray,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      borderWidth: 1,
      backgroundColor: arr.includes(select) ? color.lightgreen : color.white,
    }}
  >
    {arr.includes(select) && (
      <Pressable
        onPress={() => {
          const newArr = arr.includes(select)
            ? arr.filter(it => it !== select)
            : [...arr, select];
          setSelect(newArr);
        }}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 3,
          backgroundColor: color.green,
        }}
      />
    )}
  </Pressable>
);

export const Iconandtext = ({
  icon,
  text,
  sub,
}: {
  icon: ReactNode;
  text: string;
  sub?: string;
}) => (
  <View style={styles.tops}>
    <View>{icon}</View>
    <View>
      <StyledText
        text={text}
        size={12}
        family={'Proxima Nova Alt Regular'}
        align={'left'}
        colors={color.black}
        lineHeight={20}
      />
      {sub && (
        <StyledText
          text={sub}
          size={10}
          family={'Proxima Nova Alt Regular'}
          align={'left'}
          colors={color.black}
          lineHeight={20}
        />
      )}
    </View>
  </View>
);

export const IconTextActionButton = ({
  icon,
  text,
  action,
  show = true,
  sub,
  secondicon,
}: {
  icon: ReactNode;
  text: string;
  action: () => void;
  show?: boolean;
  sub?: string;
  secondicon?: ReactNode;
}) => (
  <Pressable
    onPress={action}
    style={{
      borderBottomColor: show ? color.lightwhite : '',
      borderBottomWidth: show ? 1 : 0,
      paddingVertical: show ? 14 : 0,
    }}
  >
    <SpacebetweenView
      first={<Iconandtext icon={icon} text={text} sub={sub} />}
      second={secondicon ? secondicon : <CaretRight onPress={action} />}
    />
  </Pressable>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: color.white },
  content: { flex: 1, padding: 16 },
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
    width: '100%',
  },
  strtext: { fontSize: 16, fontFamily: 'Inter_18pt-Medium' },
  lgntext: {
    fontSize: 16,
    fontFamily: 'Inter_18pt-Medium',
    color: color.green,
  },
  started: { flex: 1, backgroundColor: color.green, borderRadius: 8 },
});

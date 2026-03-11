/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import { FlatList, Image, KeyboardAvoidingView, Pressable, StyleSheet, View } from 'react-native';
import color from '../navigators/color';
import StyledText from './styledtext';
// import {useAppDispatch} from '../hooks/useDispatchHook';
import { BottomSheetModal } from './bottomsheet';
import Button from './button';
import useNavigationUpdate from '../hooks/useupdatenavigation';
import { useCallback, useEffect, useState } from 'react';
import Plus from '../assets/svg/plus';
import Minus from '../assets/svg/minus';
import { ScrollView } from 'react-native-gesture-handler';
import CloseButton from '../assets/svg/closebutton';
import { Spacer } from '../screens/application/home/home';
import SpacebetweenView from './spacebetweencomponet';
import { Product, ProductOption } from '../interface/application/home';
import Location from '../assets/svg/location';
import { useAddress, useCart, User, useUser } from '../hooks/useStateManagers';
import { useApiClient } from '../hooks/useclienthook';
import { AddCartItem } from '../interface/application/cart';
import { Address, Locators } from '../interface/application/address';
import { useAppSelector } from '../hooks/useDispatchHook';
import { appsettingState } from '../store/features/satest';
import CountryModal from './countrymodal';
import { render } from '../screens/onboarding/signup/components/renderItem';
import LocationModal from './locationmodal';
import { useFocusEffect } from '@react-navigation/native';

export default function AddressModal({
  action,
}: {
  action: (val: boolean) => void;
}) {
  const client = useApiClient();
  //   const dispatch = useAppDispatch();
  const user: User = useUser((state: any) => state.user);
  const [showLocation, setShowLocation] = useState(false);
  const location: Locators = useAddress((state: any) => state.location);
  const { navigation } = useNavigationUpdate();
  const [selected, setSelected] = useState<'edit' | 'create' | 'change'>(
    'change',
  );
  const [show, setShow] = useState<boolean>(false);
  const [add, setAdd] = useState<Address>({
    label: user?.display_name || '',
    street: '',
    city: location?.name || '',
    state: '',
    zip: '',
    country: '',
    phone: '',
    id: '',
  });
  const addresses: Address[] = useAddress((state: any) => state.addresses);
  const address: Address = useAddress((state: any) => state.addres);
  const setAddress = useAddress((state: any) => state.updateAdres);
  const createAddress = useAddress((state: any) => state.createAddress);
  const updateAddress = useAddress((state: any) => state.updateAddress);
  const getAddress = useAddress((state: any) => state.getAddresses);
  const { focus } = useAppSelector(appsettingState);

  const handleChange = (val: string) => {
    if (focus) {
      console.log(focus.toLowerCase());
      setAdd({
        ...add,
        [focus === 'Phone Number' ? 'phone' : focus.toLowerCase()]: val,
      });
    }
  };

  const data: {
    text: string;
    isNumber?: boolean;
    isButton?: boolean;
    value: string;
    onChange: (val: string) => void;
    error: boolean;
  }[] = [
    // {
    //   text: 'Label',
    //   value: add.label,
    //   onChange: handleChange,
    //   error: false,
    // },
    {
      text: 'Street',
      value: add.street,
      onChange: handleChange,
      error: false,
    },
    // {
    //   text: 'State',
    //   value: add.state,
    //   onChange: handleChange,
    //   error: false,
    // },
    {
      text: 'Phone Number',
      isNumber: true,
      value: add.phone,
      onChange: handleChange,
      error: false,
    },
    // {
    //   text: 'Country',
    //   value: add.country,
    //   onChange: handleChange,
    //   error: false,
    // },
    {
      text: 'City',
      isButton: true,
      value: add.city,
      onChange: handleChange,
      error: false,
    },
    // {
    //   text: 'Zip',
    //   value: add.zip,
    //   onChange: handleChange,
    //   error: false,
    // },
  ];

  async function buyNow(val: 'edit' | 'create' | 'change') {
    switch (val) {
      case 'edit':
        console.log('edit');
        return await updateAddress(client, add, async () => {
          action(false);
          return await getAddress(client);
        });
      case 'create':
        console.log('create');
        return await createAddress(client, add, async () => {
          action(false);
          return await getAddress(client);
        });
      default:
        return setSelected('create');
    }
  }

// ;  useFocusEffect(useCallback(() => {

//   }, []))

  return (
    <BottomSheetModal
      onExitComplete={() => console.log('Animation done')}
      style={styles.gaps}
    >
      <KeyboardAvoidingView behavior='height'>
        <Pressable onPress={() => action(false)} style={{ flex: 1 }} />
        <View style={styles.sheet}>
          <CloseButton
            onPress={() => action(false)}
            width={24}
            height={24}
            style={{ position: 'absolute', top: 10, right: 10, zIndex: 9999 }}
          />
          <View style={{ paddingHorizontal: 12 }}>
            <ScrollView style={{ paddingVertical: 12 }}>
              <Spacer />
              <StyledText
                text={
                  selected === 'change'
                    ? 'List of Addresses'
                    : selected === 'create'
                    ? 'Add new Addresses'
                    : 'Edit Address of ' + add.label
                }
                size={14}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={24}
              />
              <Spacer />
              {selected === 'change'
                ? addresses.map(it => (
                    <View
                      key={it.id}
                      style={{
                        paddingVertical: 14,
                        borderBottomColor: color.lightwhite,
                        borderBottomWidth: 1,
                      }}
                    >
                      <SpacebetweenView
                        first={
                          <View
                            style={{
                              flexDirection: 'row',
                              gap: 10,
                              width: '70%',
                            }}
                          >
                            <View style={[styles.inp, { borderWidth: 0 }]}>
                              <Location
                                width={30}
                                height={30}
                                onPress={() => {}}
                              />
                            </View>
                            <View style={{ gap: 4 }}>
                              <StyledText
                                text={it.label}
                                size={12}
                                family={'Proxima Nova Alt Semibold'}
                                align={'left'}
                                colors={color.black}
                                lineHeight={20}
                              />
                              <StyledText
                                text={`${it.street} ${it.city} ${it.state}, ${it.country}`}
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
                            onPress={() => setAddress(it)}
                            style={{
                              width: 20,
                              height: 20,
                              padding: 3,
                              borderRadius: 100,
                              borderColor:
                                address.id === it.id ? color.green : color.gray,
                              justifyContent: 'center',
                              alignItems: 'center',
                              flexDirection: 'row',
                              borderWidth: 1,
                              backgroundColor:
                                address.id === it.id
                                  ? color.lightgreen
                                  : color.white,
                            }}
                          >
                            {address.id === it.id && (
                              <Pressable
                                onPress={() => setAddress(it)}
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
                  ))
                : data.map((item, i) => (
                    <View key={i + ''} style={{ marginBottom: 10 }}>
                      {render({
                        item,
                        action: item.isNumber
                          ? () => setShow(!show)
                          : item.isButton
                          ? () => setShowLocation(!showLocation)
                          : () => {},
                      })}
                    </View>
                  ))}
              <Spacer />
              <View style={styles.bottom}>
                <Button
                  text={
                    selected === 'change'
                      ? 'Add new Address'
                      : selected === 'create'
                      ? 'Create Address'
                      : 'Save Address'
                  }
                  action={() => buyNow(selected)}
                  style={styles.started}
                  textStyle={styles.strtext}
                />
              </View>
              <Spacer />
              <Spacer />
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
      {show && <CountryModal action={setShow} />}
      {showLocation && <LocationModal action={setShowLocation} />}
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
  bottom: {
    flexDirection: 'row',
    gap: 16,
    // paddingHorizontal: 12,
  },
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
    maxHeight: '90%',
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    // paddingBottom: 20,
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
  strtext: { fontSize: 18 },
  lgntext: { fontSize: 16, color: color.green },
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

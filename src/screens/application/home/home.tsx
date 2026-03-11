/* eslint-disable react-hooks/exhaustive-deps */
import {StyleSheet, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import GreenCart from '../../../assets/svg/cartbag';
import Locator from './components/locator';
import Search from '../../../assets/svg/search';
// import Filter from '../../../assets/svg/filter';
import {Input} from '../../../components/input';
import ItemWrapper from './components/itemwrapper';
import ProductModal from '../../../components/productmodal';
import {useCallback, useEffect, useState} from 'react';
import SubProductModal from '../../../components/subscriptionmodal';
import {useApiClient} from '../../../hooks/useclienthook';
import homeService from '../../../services/application/home';
import {useFocusEffect} from '@react-navigation/native';
import {Banners, Category, Product} from '../../../interface/application/home';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import Banner from './components/banner';
import {
  useAddress,
  useBundle,
  useCart,
  useOffers,
  useOrder,
  User,
  useToken,
  useUser,
  useWallet,
} from '../../../hooks/useStateManagers';
import AddressModal from '../../../components/addressmodal';
import userAuth from '../../../services/onboardeing';
import {Bundle} from '../../../interface/application/bundle';
import BundleModal from '../../../components/bundlemodal';
import {Offers} from '../../../interface/application/order';
import OfferModal from '../../../components/offermodal';
import {PlatformPressable} from '@react-navigation/elements';
import {Message, useAi} from '../../../hooks/useAihook';
import {Address} from '../../../interface/application/address';

export const Spacer = () => <View style={styles.spacer} />;

export default function HomeScreen() {
  const client = useApiClient();
  const {navigation} = useNavigationUpdate();
  const [freshVegetables, setFreshVegetables] = useState<Product[]>([]);
  const [freshFruits, setFreshFruits] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [bestseller, setBestseller] = useState<Product[]>([]);
  const [todaysDeal, setTodaysDeal] = useState<Product[]>([]);
  const [newArrival, setNewArrival] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category[]>([]);
  const [banner, setBanner] = useState<Banners[]>([]);
  const [show, setShow] = useState(false);
  const [showd, setShowd] = useState(false);
  const [showAddress, setShowAddress] = useState(false);
  const [loading, setLoading] = useState(true);
  const [shows, setShows] = useState(false);
  const [selected, setSelected] = useState<Product>({} as Product);
  const [selecteds, setSelecteds] = useState<Bundle>({} as Bundle);
  const [selectx, setSelectx] = useState<Offers>({} as Offers);
  const [showa, setShowa] = useState(false);
  const setAddress = useAddress((state: any) => state.getAddresses);
  const addresses: Address[] = useAddress((state: any) => state.addresses);
  const setLocations = useAddress((state: any) => state.getLocations);
  const getCartsItem = useCart((state: any) => state.getCartItems);
  const setUsers = useUser((state: any) => state.updateUser);
  const setOrders = useOrder((state: any) => state.getOrders);
  const setBundles = useBundle((state: any) => state.getBundles);
  const bundles: Bundle[] = useBundle((state: any) => state.bundles);
  const setWalletTransaction = useWallet((state: any) => state.getTransactions);
  const setWallet = useWallet((state: any) => state.getWallet);
  const getOffers = useOffers((state: any) => state.getOffers);
  const offers: Offers[] = useOffers((state: any) => state.offers);
  const updateMessage = useAi((state: any) => state.updateMessage);
  const message: Message = useAi((state: any) => state.message);
  const tkn = useToken((state: any) => state.token);

  const users: User = useUser((state: any) => state.user);

  useEffect(() => {
    console.log('started', users, tkn.verifyType);
    if (!loading && users.user_id && addresses.length === 0) {
      setShowAddress(true);
    }
  }, [tkn]);
  // Fetch data function

  // Memoize fetchData with useCallback
  const fetchData = useCallback(async () => {
    console.log('started');
    setLoading(true);
    const tags = [
      'fresh-vegetables',
      'fresh-fruits',
      'trending',
      'best-seller',
      'todays-deal',
      'new-arrival',
    ];
    try {
      const requests = [
        ...tags.map(tag => homeService.getProductByTag(client, tag)),
        homeService.getCategory(client),
        homeService.getBanner(client),
        userAuth.getuser(client),
        setAddress(client),
        setLocations(client),
        getCartsItem(client),
        setOrders(client),
        setWalletTransaction(client),
        setWallet(client),
        setBundles(client),
        getOffers(client),
      ];
      const [
        freshvegetable,
        freshfruit,
        trendings,
        bestsellers,
        todaysdeals,
        newarrivals,
        cat,
        banners,
        user,
      ] = await Promise.all(requests);
      setBestseller(bestsellers);
      setFreshFruits(freshfruit);
      setFreshVegetables(freshvegetable);
      setNewArrival(newarrivals);
      setTodaysDeal(todaysdeals);
      setTrending(trendings);
      setCategory(cat);
      setBanner(banners);
      if (tkn.verifyType !== 'google') {
        setUsers(user.data);
      }
    } catch (err: any) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Use useFocusEffect to run fetchData when the screen is focused
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData]), // fetchData is a dependency
  );

  const sections = [
    {
      title: 'Todays Deal',
      data: todaysDeal.map(it => ({
        ...it,
        action: () => {
          setShow(!show);
          setSelected(it);
        },
      })),
      tag: 'todays-deal',
    },
    {
      title: 'New Arrival',
      data: newArrival.map(it => ({
        ...it,
        action: () => {
          setShow(!show);
          setSelected(it);
        },
      })),
      tag: 'new-arrival',
    },
    {
      title: 'Trending',
      data: trending.map(it => ({
        ...it,
        action: () => {
          setShow(!show);
          setSelected(it);
        },
      })),
      tag: 'trending',
    },
    {
      title: 'Best Selling 🔥',
      data: bestseller.map(it => ({
        ...it,
        action: () => {
          setShow(!show);
          setSelected(it);
        },
      })),
      tag: 'best-seller',
    },
    {
      title: 'Fresh Vegetables',
      data: freshVegetables.map(it => ({
        ...it,
        action: () => {
          setShow(!show);
          setSelected(it);
        },
      })),
      tag: 'fresh-vegetables',
    },
    {
      title: 'Fresh Fruits',
      data: freshFruits.map(it => ({
        ...it,
        action: () => {
          setShow(!show);
          setSelected(it);
        },
      })),
      tag: 'fresh-fruits',
    },
  ];

  // if (error) {
  //   return (
  //     <View style={styles.err}>
  //       <StyledText
  //         text={error + ''}
  //         align="center"
  //         family=""
  //         size={16}
  //         colors={color.black}
  //       />
  //     </View>
  //   );
  // }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scroll}>
        <SpacebetweenView
          first={<Locator action={() => setShowAddress(!showAddress)} />}
          second={
            <GreenCart onPress={() => navigation.navigate('notification')} />
          }
        />
        <Spacer />
        <PlatformPressable onPress={() => navigation.navigate('searchai')}>
          <Input
            item={{
              value: message.content,
              onChange: (val: string) =>
                updateMessage({role: 'user', content: val}),
              error: false,
              placeholder: 'I am your personal shopping AI, what can i help with today',
            }}
            right={<Search onPress={() => navigation.navigate('searchai')} />}
            // left={<Filter onPress={() => navigation.navigate('searchai')} />}
            inputstyle={{backgroundColor: color.lightwhite}}
          />
        </PlatformPressable>
        <Spacer />
        <Banner banner={banner} />
        <Spacer />
        <ItemWrapper
          title={'Categories'}
          data={[]}
          datas={category.map(it => ({
            ...it,
            action: () =>
              navigation.navigate('details', {
                title: 'Categories',
                tag: '',
                catid: it.id,
                productid: '',
                type: 'id',
              }),
          }))}
          tag=""
        />
        <Spacer />
        <ItemWrapper
          title={'Offers'}
          data={[]}
          offerData={offers.map(it => ({
            ...it,
            action: () => {
              setShowa(!showa);
              setSelectx(it);
            },
          }))}
          tag="offers"
        />
        <Spacer />
        <ItemWrapper
          title={'Bundles'}
          data={[]}
          bata={bundles.map(it => ({
            ...it,
            action: () => {
              setShowd(!showd);
              setSelecteds(it);
            },
          }))}
          tag="bundles"
        />
        <Spacer />
        {sections.map(item => (
          <View key={item.title}>
            <ItemWrapper tag={item.tag} title={item.title} data={item.data} />
            <Spacer />
          </View>
        ))}
        <Spacer />
        <Spacer />
        <Spacer />
      </ScrollView>
      {show && <ProductModal action={setShow} product={selected} />}
      {showd && <BundleModal action={setShowd} product={selecteds} />}
      {showa && <OfferModal action={setShowa} product={selectx} />}
      {shows && <SubProductModal action={setShows} product={selected} />}
      {showAddress && <AddressModal action={setShowAddress} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: color.white},
  scroll: {flex: 1, padding: 12, gap: 10, flexDirection: 'column'},
  spacebetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  spacer: {
    height: 16,
  },
  err: {flex: 1, justifyContent: 'center', alignItems: 'center'},
});

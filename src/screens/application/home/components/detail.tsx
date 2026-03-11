/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import {FlatList, Image, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CaretLeft from '../../../../assets/svg/caretwithbackground';
import useNavigationUpdate from '../../../../hooks/useupdatenavigation';
import SpacebetweenView from '../../../../components/spacebetweencomponet';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import {useCallback, useState} from 'react';
import {Product} from '../../../../interface/application/home';
import {useFocusEffect} from '@react-navigation/native';
import {useApiClient} from '../../../../hooks/useclienthook';
import homeService from '../../../../services/application/home';
import ProductModal from '../../../../components/productmodal';
import {useBundle, useOffers} from '../../../../hooks/useStateManagers';
import {Offers} from '../../../../interface/application/order';
import {Bundle} from '../../../../interface/application/bundle';
import BundleModal from '../../../../components/bundlemodal';
import OfferModal from '../../../../components/offermodal';

export default function DetailScreen({route}: {route: any}) {
  const client = useApiClient();
  const {navigation} = useNavigationUpdate();
  const title = route.params.title + '';
  const tag = route.params.tag + '';
  const productid = route.params.productid + '';
  const catid = route.params.catid + '';
  const type = route.params.type as 'id' | 'tag';
  const [data, setData] = useState<Product[]>([]);
  const bundles: Bundle[] = useBundle((state: any) => state.bundles);
  const offers: Offers[] = useOffers((state: any) => state.offers);
  // const [detailTagData, setDetailTagData] = useState<Product[]>([]);
  const [selected, setSelected] = useState<Product | Offers | Bundle>(
    {} as Product,
  );
  const [showa, setShowa] = useState(false);
  const [showd, setShowd] = useState(false);
  const [active, setActive] = useState(false);

  // Memoize fetchData with useCallback
  const fetchData = useCallback(async () => {
    console.log('started');
    try {
      const requests = [
        homeService.getProductByTag(client, tag),
        homeService.getCategoryByProduct(client, catid, productid),
      ];
      const [one, two] = await Promise.all(requests);
      const dat = type === 'id' ? two : one;
      setData(dat);
    } catch (err: any) {
      // setError('Failed to fetch products');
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
      {tag.toLowerCase() === 'offers' ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          numColumns={2}
          data={offers}
          renderItem={({item}) => (
            <View style={styles.k}>
              <Pressable
                onPress={() => {
                  setSelected(item);
                  setShowa(true);
                }}
                style={{width: '100%', gap: 8}}>
                <Pressable
                  onPress={() => {
                    setSelected(item);
                    setShowa(true);
                  }}
                  style={{height: 120, width: '100%'}}>
                  <Image
                    resizeMode="cover"
                    source={{uri: item.image_url}}
                    style={{height: '100%', width: '100%', borderRadius: 8}}
                  />
                </Pressable>
                <StyledText
                  text={item.title}
                  size={12}
                  lineHeight={22}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setShowa(true);
                  }}
                />
                <StyledText
                  text={`${item.available_slots}/${item.total_slots}`}
                  size={10}
                  family={'Proxima Nova Alt Regular'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setShowa(true);
                  }}
                  lineHeight={12}
                />
                <StyledText
                  text={'From  N ' + item.price_per_slot}
                  size={10}
                  lineHeight={12}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setShowa(true);
                  }}
                />
              </Pressable>
            </View>
          )}
          contentContainerStyle={{gap: 10}}
          keyExtractor={it => it.id + ''}
          ListHeaderComponent={
            <SpacebetweenView
              first={
                <Pressable
                  onPress={() => navigation.goBack()}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingBottom: 16,
                  }}>
                  <CaretLeft width={30} height={30} />
                  <StyledText
                    text={' ' + title}
                    size={16}
                    family={'Proxima Nova Alt Semibold'}
                    align={'left'}
                    colors={color.black}
                    lineHeight={24}
                  />
                </Pressable>
              }
              second={<View />}
            />
          }
        />
      ) : tag.toLowerCase() === 'bundles' ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{gap: 10}}
          numColumns={2}
          data={bundles}
          renderItem={({item}) => (
            <View style={styles.k}>
              <Pressable
                onPress={() => {
                  setSelected(item);
                  setShowd(true);
                }}
                style={{width: '100%', gap: 8}}>
                <Pressable
                  onPress={() => {
                    setSelected(item);
                    setShowd(true);
                  }}
                  style={{height: 120, width: '100%'}}>
                  <Image
                    resizeMode="cover"
                    source={{uri: item.thumbnail_url}}
                    style={{height: '100%', width: '100%', borderRadius: 8}}
                  />
                </Pressable>
                <StyledText
                  text={item.name}
                  size={12}
                  lineHeight={20}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setShowd(true);
                  }}
                />
                <StyledText
                  text={item.stock_status}
                  size={10}
                  family={'Proxima Nova Alt Regular'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setShowd(true);
                  }}
                  lineHeight={12}
                />
                <StyledText
                  text={'From  N ' + item.price}
                  size={10}
                  lineHeight={20}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setShowd(true);
                  }}
                />
              </Pressable>
            </View>
          )}
          keyExtractor={it => it.id + ''}
          ListHeaderComponent={
            <SpacebetweenView
              first={
                <Pressable
                  onPress={() => navigation.goBack()}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingBottom: 16,
                  }}>
                  <CaretLeft width={30} height={30} />
                  <StyledText
                    text={' ' + title}
                    size={16}
                    family={'Proxima Nova Alt Semibold'}
                    align={'left'}
                    colors={color.black}
                    lineHeight={24}
                  />
                </Pressable>
              }
              second={<View />}
            />
          }
        />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          numColumns={2}
          data={data}
          contentContainerStyle={{gap: 10}}
          renderItem={({item}) => (
            <View style={styles.k}>
              <Pressable
                onPress={() => {
                  setSelected(item);
                  setActive(true);
                }}
                style={{width: '100%', gap: 8}}>
                <Pressable
                  onPress={() => {
                    setSelected(item);
                    setActive(true);
                  }}
                  style={{height: 120, width: '100%'}}>
                  <Image
                    resizeMode="cover"
                    source={{uri: item.images[0]}}
                    style={{height: '100%', width: '100%', borderRadius: 8}}
                  />
                </Pressable>
                <StyledText
                  text={item.name}
                  size={12}
                  lineHeight={22}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setActive(true);
                  }}
                />
                <StyledText
                  text={'From  N ' + item.list_price}
                  size={10}
                  lineHeight={16}
                  family={'Proxima Nova Alt Semibold'}
                  align={'left'}
                  colors={color.black}
                  clicked={() => {
                    setSelected(item);
                    setActive(true);
                  }}
                />
              </Pressable>
            </View>
          )}
          keyExtractor={it => it.id + ''}
          ListHeaderComponent={
            <SpacebetweenView
              first={
                <Pressable
                  onPress={() => navigation.goBack()}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingBottom: 16,
                  }}>
                  <CaretLeft width={30} height={30} />
                  <StyledText
                    text={' ' + title}
                    size={16}
                    family={'Proxima Nova Alt Semibold'}
                    align={'left'}
                    colors={color.black}
                    lineHeight={24}
                  />
                </Pressable>
              }
              second={<View />}
            />
          }
        />
      )}
      {active && (
        <ProductModal action={setActive} product={selected as Product} />
      )}
      {showd && <BundleModal action={setShowd} product={selected as Bundle} />}
      {showa && <OfferModal action={setShowa} product={selected as Offers} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  k: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    backgroundColor: color.lightwhite,
    borderRadius: 10,
    marginRight: 10,
  },
  container: {flex: 1, backgroundColor: '#fefefe8d', padding: 16},
  img: {
    width: 80,
    height: 80,
    objectFit: 'cover',
    backgroundColor: color.white,
    borderRadius: 100,
    position: 'relative',
  },
});

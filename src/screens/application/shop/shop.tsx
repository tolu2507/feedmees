/* eslint-disable react-hooks/exhaustive-deps */
import {FlatList, StyleSheet, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import ProductModal from '../../../components/productmodal';
import {useCallback, useState} from 'react';
import StyledText from '../../../components/styledtext';
import {Spacer} from '../home/home';
import ItemWrapper from '../home/components/itemwrapper';
import {Categories} from '../home/components/renders';
import {useFocusEffect} from '@react-navigation/native';
import {useApiClient} from '../../../hooks/useclienthook';
import homeService from '../../../services/application/home';
import {Category, Product} from '../../../interface/application/home';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';

export default function ShopScreen() {
  const client = useApiClient();
  const [show, setShow] = useState(false);
  const {navigation} = useNavigationUpdate();
  const [selected, setSelected] = useState<Product>({} as Product);

  const [category, setCategory] = useState<Category[]>([]);
  const [bestseller, setBestseller] = useState<Product[]>([]);

  const fetchData = useCallback(async () => {
    console.log('started');

    try {
      const requests = [
        homeService.getCategory(client),
        homeService.getProductByTag(client, 'best-seller'),
      ];
      const [cat, bestsellers] = await Promise.all(requests);
      setBestseller(bestsellers);
      setCategory(cat);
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
      <ScrollView style={styles.scroll}>
        <StyledText
          text={'Categories'}
          size={20}
          family={'Proxima Nova Alt Condensed Semibold'}
          align={'left'}
          colors={color.black}
          lineHeight={30}
        />
        <Spacer />
        <FlatList
          numColumns={4}
          data={category.map(it => ({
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
          renderItem={({item}) => (
            <View style={styles.b}>
              <Categories {...item} />
            </View>
          )}
          keyExtractor={it => it.id}
        />
        <Spacer />
        <ItemWrapper
          title={'Best Selling 🔥'}
          data={bestseller.map(it => ({
            ...it,
            action: () => {
              setShow(!show);
              setSelected(it);
            },
          }))}
          tag="best-seller"
        />
        <Spacer /> <Spacer /> <Spacer /> <Spacer />
      </ScrollView>
      {show && <ProductModal action={setShow} product={selected} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  b: {
    flex: 1,
    height: 100,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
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
});

import { FlatList, StyleSheet, Dimensions } from 'react-native';
import SpacebetweenView from '../../../../components/spacebetweencomponet';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import {
  BestSelling,
  Bundles,
  BundlesItem,
  Categories,
  Classics,
  Offer,
  OfferItem,
} from './renders';
import useNavigationUpdate from '../../../../hooks/useupdatenavigation';
import { Category, Product } from '../../../../interface/application/home';
import { View } from 'tamagui';

export interface Products extends Product {
  action: () => void;
}
export interface Categories extends Category {
  action: () => void;
}
const { width } = Dimensions.get('window');

export function pickRender(val: string, items: Products) {
  switch (val) {
    case 'FeedMe Classics':
      return <Classics {...items} />;
    case 'Best Selling 🔥':
      return <BestSelling {...items} />;
    case 'You may also like':
      return <BestSelling {...items} />;

    default:
      return <BestSelling {...items} />;
  }
}

export default function ItemWrapper({
  title,
  data,
  tag,
  datas = [],
  bata = [],
  offerData = [],
}: {
  title: string;
  data: Products[];
  tag: string;
  datas?: Categories[];
  bata?: BundlesItem[];
  offerData?: OfferItem[];
}) {
  const { navigation } = useNavigationUpdate();
  return (
    <View style={styles.container}>
      <SpacebetweenView
        first={
          <StyledText
            text={title}
            size={14}
            family={'Proxima Nova Alt Semibold'}
            align={'left'}
            colors={color.black}
            lineHeight={24}
          />
        }
        second={
          <StyledText
            text={'View all'}
            size={12}
            family={'Proxima Nova Alt Semibold'}
            align={'right'}
            colors={color.gold}
            lineHeight={22}
            clicked={
              title === 'Categories'
                ? () => navigation.navigate('Shop')
                : () =>
                    navigation.navigate('details', {
                      title,
                      tag: tag,
                      catid: '',
                      productid: '',
                      type: 'tag',
                    })
            }
          />
        }
      />
      {title === 'Categories' ? (
        <FlatList
          data={datas}
          renderItem={({ item }) => <Categories {...item} />}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(it, i) => it + '' + i + ''}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3, 4, 5].map(it => (
                <View key={it} style={styles.circle} />
              ))}
            </View>
          }
        />
      ) : title === 'Offers' ? (
        <FlatList
          data={offerData}
          renderItem={({ item }) => <Offer {...item} />}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(it, i) => it + '' + i + ''}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3].map(it => (
                <View key={it} style={styles.emp} />
              ))}
            </View>
          }
        />
      ) : title === 'Bundles' ? (
        <FlatList
          data={bata}
          renderItem={({ item }) => <Bundles {...item} />}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(it, i) => it + '' + i + ''}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3, 4, 5].map(it => (
                <View key={it} style={styles.circle} />
              ))}
            </View>
          }
        />
      ) : (
        <FlatList
          data={data}
          renderItem={({ item }) => pickRender(title, item)}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(it, i) => it + '' + i + ''}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3].map(it => (
                <View key={it} style={styles.emp} />
              ))}
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    width: '100%',
    marginTop: 14,
  },
  flex: { gap: 14 },
  empty: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 12,
    width: width - 24,
    flexDirection: 'row',
    gap: 8,
  },
  emp: {
    flex: 1,
    backgroundColor: color.lightwhite,
    height: 110,
    borderRadius: 10,
  },
  circle: {
    width: 80,
    backgroundColor: color.lightwhite,
    height: 80,
    borderRadius: 100,
  },
});

import { Image, Pressable, StyleSheet, View, Dimensions } from 'react-native';
import color from '../../../../navigators/color';
import StyledText from '../../../../components/styledtext';
import SpacebetweenView from '../../../../components/spacebetweencomponet';
import GreenPlus from '../../../../assets/svg/greenplus';
import { Products } from './itemwrapper';
import { Category } from '../../../../interface/application/home';
import { Bundle } from '../../../../interface/application/bundle';
import { Offers } from '../../../../interface/application/order';
import { PlatformPressable } from '@react-navigation/elements';
import ProgressBar from '../../../../components/progressbar';
import Button from '../../../../components/button';

const { width } = Dimensions.get('window');

interface Cat extends Category {
  action: () => void;
}

export const Categories = (item: Cat) => (
  <Pressable onPress={item?.action ?? (() => {})} style={styles.categ}>
    <Pressable
      onPress={item?.action ?? (() => {})}
      style={[styles.container, styles.categorycontainer]}
    >
      <Image
        resizeMode="contain"
        source={{ uri: item?.thumbnail?.url }}
        style={styles.img}
      />
    </Pressable>
    <StyledText
      text={item.title}
      size={10}
      family={'Proxima Nova Alt Regular'}
      align={'center'}
      colors={color.black}
      lineHeight={20}
      clicked={item.action}
      nol={1}
    />
  </Pressable>
);

export const Classics = (item: Products) => (
  <Pressable onPress={item.action} style={styles.b}>
    <Pressable
      onPress={item.action}
      style={[styles.container, styles.classiccontainer]}
    >
      <Image
        resizeMode="cover"
        source={{ uri: item.images[0] }}
        style={styles.img}
      />
    </Pressable>
    <StyledText
      text={item.name}
      size={12}
      lineHeight={22}
      family={'Proxima Nova Alt Semibold'}
      align={'left'}
      colors={color.black}
      clicked={item.action}
    />
    <StyledText
      text={'From  N' + item.list_price}
      size={10}
      lineHeight={20}
      family={'Proxima Nova Alt Regular'}
      align={'left'}
      colors={color.black}
      clicked={item.action}
    />
  </Pressable>
);

export const BestSelling = (item: Products) => (
  <Pressable onPress={item.action} style={[styles.container, styles.bs]}>
    <View style={styles.bestcontainer}>
      <Image
        resizeMode="cover"
        source={{ uri: item?.images[0] + '' }}
        style={styles.img}
      />
    </View>
    <StyledText
      text={item.name}
      size={12}
      family={'Proxima Nova Alt Semibold'}
      align={'left'}
      colors={color.black}
      lineHeight={22}
    />
    <SpacebetweenView
      first={
        <StyledText
          text={'N ' + item.list_price + ''}
          size={10}
          lineHeight={20}
          family={'Proxima Nova Alt Regular'}
          align={'left'}
          colors={color.black}
        />
      }
      second={<GreenPlus width={16} height={16} />}
    />
  </Pressable>
);

export interface BundlesItem extends Bundle {
  action: () => void;
}

export interface OfferItem extends Offers {
  action: () => void;
}

export const Bundles = (item: BundlesItem) => (
  <Pressable onPress={item.action} style={[styles.container, styles.bs]}>
    <View style={styles.bestcontainer}>
      <Image
        resizeMode="cover"
        source={{ uri: item.thumbnail_url + '' }}
        style={styles.img}
      />
    </View>
    <StyledText
      text={item.name}
      size={12}
      family={'Proxima Nova Alt Semibold'}
      align={'left'}
      colors={color.black}
      lineHeight={22}
    />
    <SpacebetweenView
      first={
        <StyledText
          text={'N ' + item.price + ''}
          size={10}
          lineHeight={20}
          family={'Proxima Nova Alt Regular'}
          align={'left'}
          colors={color.black}
        />
      }
      second={<GreenPlus width={16} height={16} />}
    />
  </Pressable>
);

export const Offer = (item: OfferItem) => (
  <PlatformPressable onPress={item.action} style={[styles.container, styles.n]}>
    <View
      style={[
        styles.banner,
        {
          backgroundColor:
            item.status === 'active' ? color.lightgreen : color.lightred,
        },
      ]}
    >
      <StyledText
        text={item.status}
        size={12}
        family={'Proxima Nova Alt Bold'}
        align={'center'}
        colors={item.status === 'active' ? color.green : color.red}
        lineHeight={22}
        clicked={item.action}
      />
    </View>
    <View style={styles.bestcontainers}>
      <Image
        resizeMode="cover"
        source={{ uri: item.image_url + '' }}
        style={styles.img}
      />
    </View>
    <StyledText
      text={item.title}
      size={12}
      family={'Proxima Nova Alt Bold'}
      align={'left'}
      colors={color.green}
      lineHeight={22}
      clicked={item.action}
    />
    <StyledText
      text={item.description}
      size={10}
      family={'Proxima Nova Alt Regular'}
      align={'left'}
      colors={color.black}
      lineHeight={20}
      clicked={item.action}
      nol={5}
    />
    <View>
      <ProgressBar
        text={'In stock : ' + item.available_slots + '/' + item.total_slots}
        percent={Math.round((+item.available_slots / +item.total_slots) * 100)}
        colors={color.green}
      />
    </View>
    <Button
      text={'Buy now'}
      action={item.action}
      style={{ backgroundColor: color.green }}
    />
  </PlatformPressable>
);

const styles = StyleSheet.create({
  n: {
    padding: 8,
    width: width - 60,
    borderRadius: 14,
    gap: 20,
    paddingBottom: 20,
    backgroundColor: color.lightwhite,
  },
  banner: {
    position: 'absolute',
    top: 5,
    right: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 60,
    zIndex: 20,
  },
  container: {
    backgroundColor: color.lightgreen,
  },
  categorycontainer: {
    borderRadius: 200,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    width: 72,
    height: 72,
    padding: 10,
  },
  categ: {
    borderRadius: 200,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 6,
    flex: 1,
  },
  classiccontainer: {
    borderRadius: 8,
    width: 144,
    height: 125,
    overflow: 'hidden',
  },
  bestcontainer: {
    height: 125,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: 2,
  },
  bestcontainers: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: 2,
  },
  img: { width: '100%', height: '100%', borderRadius: 10 },
  b: {
    gap: 6,
    backgroundColor: color.lightgreen,
    padding: 10,
    borderRadius: 10,
  },
  bs: { gap: 1, overflow: 'hidden', borderRadius: 12, width: 144, padding: 6 },
});

/* eslint-disable react-native/no-inline-styles */
import {Dimensions, FlatList, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import CaretLeft from '../../../assets/svg/caretwithbackground';
import Addresses from '../../../assets/svg/addressicon';
import {useAddress} from '../../../hooks/useStateManagers';
import {useState} from 'react';
import AddressModal from '../../../components/addressmodal';
import {Address} from '../../../interface/application/address';
import { IconTextActionButton } from '../cart/checkout';
import LottieView from 'lottie-react-native';

const {width, height} = Dimensions.get('window');

export default function AddressScreen() {
  const {navigation} = useNavigationUpdate();
  const [showAddress, setShowAddress] = useState(false);
  const addresses: Address[] = useAddress((state: any) => state.addresses);
  return (
    <SafeAreaView style={styles.container}>
      <SpacebetweenView
        first={
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingBottom: 16,
            }}
          >
            <CaretLeft width={30} height={30} />
            <StyledText
              text={'  Addresses'}
              size={16}
              lineHeight={26}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
            />
          </Pressable>
        }
        second={<View />}
      />
      <FlatList
        data={addresses}
        renderItem={({ item }) => (
          <IconTextActionButton
            icon={<Addresses />}
            text={
              item.street + ', ' + item.city + item.state + ', ' + item.country
            }
            action={() => setShowAddress(true)}
            show={true}
          />
        )}
        style={{ gap: 20 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 16 }}
        keyExtractor={item => item.id + ''}
        ListEmptyComponent={
          <View style={{ width: width - 62, height: height / 2 }}>
            <LottieView
              source={require('../../../assets/animations/NoData.json')}
              autoPlay
              loop
              style={{ flex: 1 }}
            />
          </View>
        }
      />
      {showAddress && <AddressModal action={setShowAddress} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, gap: 2, backgroundColor: '#fefefe8d', padding: 16},
  img: {
    width: 80,
    height: 80,
    objectFit: 'cover',
    backgroundColor: color.white,
    borderRadius: 100,
    position: 'relative',
  },
});

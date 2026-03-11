/* eslint-disable react-native/no-inline-styles */
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import CaretLeft from '../../../assets/svg/caretwithbackground';
// import Edit from '../../../assets/svg/edit';
// import Verified from '../../../assets/svg/verified';
// import Camera from '../../../assets/svg/camera';
import { useWallet} from '../../../hooks/useStateManagers';
import {Transaction} from '../../../interface/application/order';

const DetailedSpaced = ({item}: {item: Transaction}) => {
  // const icons = icon === 'verified' ? <Verified /> : <Edit />;
  return (
    <View style={{backgroundColor: color.white, padding: 16, borderRadius: 8}}>
      <SpacebetweenView
        second={
          <StyledText
            text={item.currency + ' ' + item.amount}
            size={12}
            family={'Proxima Nova Alt Semibold'}
            align={'right'}
            colors={color.green}
            lineHeight={22}
          />
        }
        first={
          <View>
            <StyledText
              text={`Order ID : ${item.order_id}`}
              size={12}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={22}
              position="left"
            />
            <StyledText
              text={`Gateway : ${item.payment_gateway}`}
              size={10}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.black}
              lineHeight={20}
              position="left"
            />
            <StyledText
              text={`Status : ${item.payment_status}`}
              size={10}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={
                item.payment_status === 'successful' ? color.green : color.black
              }
              lineHeight={22}
              position="left"
            />
            <StyledText
              text={`Currency : ${item.currency}`}
              size={10}
              family={'Proxima Nova Alt Regular'}
              align={'left'}
              colors={color.black}
              lineHeight={20}
              position="left"
            />
          </View>
        }
      />
    </View>
  );
};

export default function WalletScreen() {
  const {navigation} = useNavigationUpdate();
  const wallet: {
    balance: '';
    currency: '';
  } = useWallet((state: any) => state.wallet);
  const transaction: Transaction[] = useWallet(
    (state: any) => state.walletTransaction,
  );
  // const user: User = useUser((state: any) => state.user);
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
            }}>
            <CaretLeft width={30} height={30} />
            <StyledText
              text={'  Wallet'}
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
        data={transaction}
        renderItem={({item}) => <DetailedSpaced item={item} />}
        ListHeaderComponent={
          <Pressable
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
              width: '100%',
              gap: 30,
            }}>
            <View
              style={{
                height: 200,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: color.white,
                overflow: 'hidden',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 20,
                width: '100%',
                backgroundColor: color.white,
              }}>
              <StyledText
                text={'Wallet Balance'}
                size={16}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.green}
                lineHeight={24}
              />
              <StyledText
                text={`${wallet.currency} ${wallet.balance}`}
                size={20}
                family={'Proxima Nova Alt Bold'}
                align={'left'}
                colors={color.green}
                lineHeight={30}
              />
            </View>
            <View
              style={{
                borderRadius: 20,
                borderWidth: 1,
                borderColor: color.white,
                overflow: 'hidden',
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: 10,
                width: '100%',
                backgroundColor: color.white,
              }}>
              <StyledText
                text={'Transactions'}
                size={13}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={20}
              />
              <StyledText
                text={'Amount'}
                size={13}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={20}
              />
            </View>
          </Pressable>
        }
        contentContainerStyle={{
          gap: 6,
          backgroundColor: color.lightwhite,
          padding: 10,
          borderRadius: 20,
        }}
        keyExtractor={item => item.reference + ''}
        showsVerticalScrollIndicator={false}
      />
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

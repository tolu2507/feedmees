/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import {Alert, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import {ScrollView} from 'react-native-gesture-handler';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import {IconTextActionButton} from '../cart/checkout';
import Account from '../../../assets/svg/profiledetailicon';
import Wallet from '../../../assets/svg/wallet';
import Addresses from '../../../assets/svg/addressicon';
import Referral from '../../../assets/svg/referral';
// import Myplans from '../../../assets/svg/myplan';
import Support from '../../../assets/svg/support';
import Settings from '../../../assets/svg/settings';
import Legal from '../../../assets/svg/legal';
import Faqs from '../../../assets/svg/faq';
import ContactSupport from '../../../assets/svg/contactsupport';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import {useFocusEffect} from '@react-navigation/native';
import {useCallback} from 'react';
import userAuth from '../../../services/onboardeing';
import {useApiClient} from '../../../hooks/useclienthook';
import {
  User,
  useToken,
  useUser,
  useWallet,
} from '../../../hooks/useStateManagers';
import {clearAll} from '../../../utils/storage';

export default function AccountScreen() {
  const {navigation} = useNavigationUpdate();
  const client = useApiClient();
  const setUsers = useUser((state: any) => state.updateUser);
  const setWalletTransaction = useWallet((state: any) => state.getTransactions);
  const setWallet = useWallet((state: any) => state.getWallet);
  const setToken = useToken((state: any) => state.updateToken);
  const {verifyType} = useToken((state: any) => state.token);

  const users: User = useUser((state: any) => state.user);
  // Memoize fetchData with useCallback
  const fetchData = useCallback(async () => {
    console.log('started', verifyType, users);
    if (verifyType === 'google') {
      console.log('Google user, skipping fetchData');
      return;
    }
    try {
      const requests = [
        userAuth.getuser(client),
        setWalletTransaction(client),
        setWallet(client),
      ];
      const [user] = await Promise.all(requests);
      setUsers(user.data);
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
      <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1}}>
        <SpacebetweenView
          first={
            <StyledText
              text={'Account'}
              size={16}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={26}
            />
          }
          second={
            <ContactSupport
              onPress={() => navigation.navigate('support')}
              height={26}
              width={107}
            />
          }
        />
        <View style={{height: 20}} />
        <IconTextActionButton
          icon={<Account />}
          text={'Profile Details'}
          action={() => navigation.navigate('profiledetail')}
          show={true}
        />
        <IconTextActionButton
          icon={<Wallet />}
          text={'Wallet'}
          action={() => navigation.navigate('wallet')}
          show={true}
        />
        <IconTextActionButton
          icon={<Addresses />}
          text={'Addresses'}
          action={() => navigation.navigate('address')}
          show={true}
        />
        <IconTextActionButton
          icon={<Referral />}
          text={'Referrals'}
          action={() => navigation.navigate('referral')}
          show={true}
        />
        {/* <IconTextActionButton
          icon={<Myplans />}
          text={'My Plans'}
          action={() => navigation.navigate('myplan')}
          show={true}
        /> */}
        <IconTextActionButton
          icon={<Support />}
          text={'Support'}
          action={() => navigation.navigate('support')}
          show={true}
        />
        <IconTextActionButton
          icon={<Settings />}
          text={'Settings'}
          action={() => navigation.navigate('settings')}
          show={true}
        />
        <IconTextActionButton
          icon={<Legal />}
          text={'Legal'}
          action={() => navigation.navigate('legal')}
          show={true}
        />
        <IconTextActionButton
          icon={<Faqs />}
          text={'FAQs'}
          action={() => navigation.navigate('faq')}
        />
        <Pressable
          onPress={() =>
            setToken({
              access_token: '',
              expires_in: 0,
              expires_at: 0,
              refresh_token: '',
            })
          }>
          <IconTextActionButton
            icon={<Faqs />}
            text={'Logout'}
            action={() => {
              return Alert.alert(
                'Are you sure you want to Logout?',
                'Click Continue to proceed, click Cancel to terminate.',
                [
                  {
                    text: 'Cancel',
                    style: 'cancel',
                  },
                  {
                    text: 'Continue',
                    onPress: async () => {
                      await clearAll();
                      setToken({
                        access_token: '',
                        expires_in: 0,
                        expires_at: 0,
                        refresh_token: '',
                        verifyType: '',
                      });
                    },
                    style: 'default',
                  },
                ],
                {cancelable: true}, // Optional: allows dismissing by tapping outside (on Android)
              );
            }}
            colors={color.red}
          />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: color.white, padding: 16},
});

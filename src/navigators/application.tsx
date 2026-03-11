import {createStackNavigator} from '@react-navigation/stack';
import TabApplication from './tab';
import Checkout from '../screens/application/cart/checkout';
import ProfileDetailScreen from '../screens/application/account/profiledetail';
import DetailScreen from '../screens/application/home/components/detail';
import SubCheckout from '../screens/application/cart/subcheckout';
import Success from '../components/success';
import WalletScreen from '../screens/application/account/wallet';
import AddressScreen from '../screens/application/account/addresses';
import MyPlanScreen from '../screens/application/account/myplan';
import SettingsScreen from '../screens/application/account/settings';
import LegalScreen from '../screens/application/account/legal';
import FAQScreen from '../screens/application/account/faq';
import ReferralScreen from '../screens/application/account/referral';
import SupportScreen from '../screens/application/account/support';
import NotificationScreen from '../screens/application/notifications';
import SearchScreen from '../screens/application/searchai';

const Stack = createStackNavigator();

export default function Application() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="home" component={TabApplication} />
      <Stack.Screen name="checkout" component={Checkout} />
      <Stack.Screen name="checkoutd" component={SubCheckout} />
      <Stack.Screen name="profiledetail" component={ProfileDetailScreen} />
      <Stack.Screen name="details" component={DetailScreen} />
      <Stack.Screen name="wallet" component={WalletScreen} />
      <Stack.Screen name="address" component={AddressScreen} />
      <Stack.Screen name="referral" component={ReferralScreen} />
      <Stack.Screen name="myplan" component={MyPlanScreen} />
      <Stack.Screen name="settings" component={SettingsScreen} />
      <Stack.Screen name="legal" component={LegalScreen} />
      <Stack.Screen name="support" component={SupportScreen} />
      <Stack.Screen
        name="searchai"
        component={SearchScreen}
        options={{presentation: 'modal'}}
      />
      <Stack.Screen
        name="notification"
        component={NotificationScreen}
        options={{presentation: 'modal'}}
      />
      <Stack.Screen name="faq" component={FAQScreen} />
      <Stack.Screen name="success" component={Success} />
    </Stack.Navigator>
  );
}

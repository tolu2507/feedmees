import {createStackNavigator} from '@react-navigation/stack';
import LandingScreen from '../screens/onboarding/onboard/landing';
import Signup from '../screens/onboarding/signup/signup';
import Otp from '../screens/onboarding/otp/otp';
import Success from '../screens/onboarding/success/success';
import Signin from '../screens/onboarding/signin';
const Stack = createStackNavigator();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Onboard" component={LandingScreen} />
      <Stack.Screen name="signup" component={Signup} />
      <Stack.Screen name="signin" component={Signin} />
      <Stack.Screen name="otp" component={Otp} />
      <Stack.Screen name="success" component={Success} />
    </Stack.Navigator>
  );
}

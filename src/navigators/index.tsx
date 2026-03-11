import OnboardingNavigator from './onboarding';
import ApplicationNavigator from './application';
import {useToken} from '../hooks/useStateManagers';
import InternetConnectivityWrapper from '../screens/netinfo';

export default function Navigator() {
  const token = useToken((state: any) => state.token);
  let view =
    token.access_token === '' ? (
      <OnboardingNavigator />
    ) : (
      <ApplicationNavigator />
    );
  return <InternetConnectivityWrapper>{view}</InternetConnectivityWrapper>;
}

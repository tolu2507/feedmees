/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { createTamagui, TamaguiProvider } from 'tamagui';
import { defaultConfig } from '@tamagui/config/v4'; // for quick config install this
import { themes } from './themes';

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import Navigator from './src/navigators';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toasts from './src/hooks/usetoast';
import { StatusBar, useColorScheme } from 'react-native';
import ModalComponent from './src/components/modal';
import LoadingComponent from './src/components/loading';
import { PaystackProvider } from 'react-native-paystack-webview';
import { useNotification } from './src/hooks/useNotifications';
import { getData } from './src/utils/storage';
import { useToken, useUser } from './src/hooks/useStateManagers';

const config = createTamagui({ ...defaultConfig, themes });

export default function App() {
  const setToken = useToken((state: any) => state.updateToken);
  const setUsers = useUser((state: any) => state.updateUser);
  const isDarkMode = useColorScheme() !== 'dark';
  useNotification();

  React.useEffect(() => {
    const getUser = async () => {
      const response = await getData('user');
      console.log('revived user => ', response);
      setToken(response);
      if (response.verifyType === 'google') {
        const { user } = response;
        setUsers({
          user_id: user.id,
          display_name: user.user_metadata.name,
          avatar_url: user.user_metadata.avatar_url,
          role: user.role,
          status: 'Active',
          birthday: null,
          favorite_fruit: null,
          created_at: user.created_at,
          is_staff: false,
          email: user.email,
        });
      }
    };
    getUser();
  }, [setToken, setUsers]);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar
          backgroundColor={'white'}
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        />
        <TamaguiProvider config={config}>
          <PaystackProvider
            publicKey={'pk_live_1cd0553f04a4b18621e064be5b0d3f67d51dfca6'}
          >
            <GestureHandlerRootView>
              <ModalComponent>
                <LoadingComponent>
                  <Toasts>
                    <NavigationContainer>
                      <Navigator />
                    </NavigationContainer>
                  </Toasts>
                </LoadingComponent>
              </ModalComponent>
            </GestureHandlerRootView>
          </PaystackProvider>
        </TamaguiProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

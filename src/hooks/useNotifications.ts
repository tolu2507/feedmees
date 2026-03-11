import { useEffect } from 'react';
import { PermissionsAndroid } from 'react-native';
// import messaging from '@react-native-firebase/messaging';
import orderService from '../services/application/order';
import { AxiosInstance } from 'axios';
import { useApiClient } from './useclienthook';
import { User, useUser } from './useStateManagers';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';

const requestPermission = async () => {
  const response = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
  );
  if (response === PermissionsAndroid.RESULTS.GRANTED) {
    console.log('granted');
  } else {
    console.log('denied');
  }
};

const getToken = async (client: AxiosInstance, userid: string) => {
  const token = '';
  const user = await orderService.checkToken(client, {
    userId: userid,
    type: 'mobile',
  });
  if (token && user) {
    console.log({ token, userid, user });
    await orderService
      .postToken(client, { token, userid, type: 'mobile' })
      .then(() => console.log('token sent'));
  } else {
    console.log('no token', token);
  }
};

export const useNotification = () => {
  const client = useApiClient();
  const user: User = useUser((state: any) => state.user);
  const id = user?.user_id || '';
  useEffect(() => {
    if (id !== '') {
      requestPermission();
      getToken(client, id);
    }
  }, [client, id]);
};

// export const useGoogle = () => {
//   GoogleSignin.configure({
//     webClientId:
//       '599508151611-ua0nsj9g2g654a5h3e7kehij426hcb37.apps.googleusercontent.com', // From Google Cloud Console
//   });
// };

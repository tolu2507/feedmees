/* eslint-disable @typescript-eslint/no-unused-vars */
import axios, {AxiosInstance} from 'axios';
import {useToken} from './useStateManagers';
// import {useAppSelector} from './useDispatchHook';

export const useApiClient = (): AxiosInstance => {
  const token = useToken((state: any) => state.token);
  console.log({token});
  const localurl = 'https://communal-seagull-deadly.ngrok-free.app';
  const globalurl = 'https://shopfeedme.com';
  const BASE_URL = globalurl;
  const client: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
      'Content-type': 'application/json',
      Authorization: `Bearer ${token.access_token}`,
    },
  });
  client.interceptors.request.use(
    config => {
      return config;
    },
    error => {
      // Handle the request error here
      return Promise.reject(error);
    },
  );

  //   apiClient.interceptors.response.use(
  //     response => response,

  //     error => {
  //       if (error.response.status === 401) {
  //         return logout();

  //         // Handle navigation to the login screen here
  //       }

  //       if (error.response) {
  //         let screen = getScreen(error.response.statusText);

  //         const customError: ApiError = {
  //           success: false,

  //           message:
  //             error.response.data?.message || 'An error occurred try again.',

  //           errors: error.response.data?.errors.map(
  //             (item: ApiError['errors'][0]) => ({
  //               ...item,

  //               screen: getScreen(item.code),
  //             }),
  //           ) || [
  //             {
  //               code: error.response.statusText,

  //               description: error.response.data?.error || 'Unknown error',

  //               screen: screen,
  //             },
  //           ],
  //         };

  //         return Promise.reject(customError);
  //       }

  //       // Handle other types of errors (e.g., network errors)

  //       return Promise.reject({
  //         success: false,

  //         message: 'Network error',

  //         errors: [
  //           {
  //             code: 'Network.Error',

  //             description: 'Please check your internet connection and try again.',
  //           },
  //         ],
  //       });
  //     },
  //   );

  return client;
};

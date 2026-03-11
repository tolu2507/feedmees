import {AxiosInstance} from 'axios';

class Authenthecation {
  constructor() {}
  async signup(
    client: AxiosInstance,
    data: {
      email: string;
      password: string;
      name: string;
    },
  ) {
    try {
      const url = '/api/auth/signup';
      const response = await client.post(url, data);
      console.log({signupres: response.data});
      if (response.data.data.session.access_token) {
        return response.data.data.session;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async signin(
    client: AxiosInstance,
    data: {
      email: string;
      password: string;
    },
  ) {
    try {
      const url = '/api/auth/signin';
      const response = await client.post(url, data);
      console.log('login=> ', {response: response.data});
      if (response.data) {
        return response.data
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async signinwithauth(
    client: AxiosInstance,
    data: {provider: 'google' | 'apple'; id: string},
  ) {
    try {
      const url = '/api/auth/signin/google';
      const response = await client.post(url, data);
      console.log('loginwithauth=> ', {response: response.data});
      if (response.status === 200) {
        return response.data.data.session;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async signout(client: AxiosInstance) {
    try {
      const url = '/api/auth/signout';
      const response = await client.post(url);
      console.log({response: response.data});
      if (response.status === 200) {
        return response.data.data.session;
      }
    } catch (error: any) {
      console.log(error);
      return {};
    }
  }

  async forgotpassword(client: AxiosInstance, data: {newPassword: string}) {
    try {
      const url = '/api/auth/forgotpassword';
      const response = await client.put(url, data);
      console.log({response: response.data});
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return {};
    }
  }

  async getuser(client: AxiosInstance) {
    try {
      const url = '/api/user';
      const response = await client.get(url);
      console.log({response: response.data});
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }
}

const userAuth = new Authenthecation();
export default userAuth;

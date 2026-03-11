import {create} from 'zustand';
import {AddCartItem, CartItem} from '../interface/application/cart';
import cartService from '../services/application/cart';
import {AxiosInstance} from 'axios';
import {Address, Locators} from '../interface/application/address';
import addressService from '../services/application/address';
import orderService from '../services/application/order';
import {Order, Transaction} from '../interface/application/order';
import walletService from '../services/application/wallet';
import {Bundle} from '../interface/application/bundle';
import homeService from '../services/application/home';

export interface Token {
  access_token: string;
  expires_in: number;
  expires_at: number;
  refresh_token: string;
  verifyType: string;
}

export interface User {
  user_id: string;
  display_name: string;
  avatar_url: string | null;
  role: string;
  status: string;
  birthday: string | null;
  favorite_fruit: string | null;
  created_at: string;
  is_staff: boolean;
  email: string;
}

let token: Token = {
  access_token: '',
  expires_in: 0,
  expires_at: 0,
  refresh_token: '',
  verifyType: '',
};

export const useToken = create(set => ({
  token,
  updateToken: (newToken: Token) => set({token: newToken}),
}));

const isConnected = true;
export const useConnection = create(set => ({
  isConnected,
  setConnected: (val: any) => set({isConnected: val}),
}));

let user: User = {
  user_id: '',
  display_name: '',
  avatar_url: null,
  role: '',
  status: '',
  birthday: null,
  favorite_fruit: null,
  created_at: '',
  is_staff: false,
  email: '',
};

export const useUser = create(set => ({
  user,
  updateUser: (newUser: User) => set({user: newUser}),
}));

const cart: CartItem[] = [];
const payment: {orderId: string; reference: string} = {
  orderId: '',
  reference: '',
};
const bundle = '';
const offer = '';

export const useCart = create(set => ({
  cart,
  payment,
  bundle,
  offer,
  updateBundle: (newBundle: string) => set({bundle: newBundle}),
  updateOffer: (newBundle: string) => set({offer: newBundle}),
  updatePayment: (newPayment: {orderId: string; reference: string}) =>
    set({payment: newPayment}),
  getCartItems: async (client: AxiosInstance) => {
    let carts = await cartService.getCart(client);
    return set({cart: carts});
  },
  updateCart: (newCart: CartItem) => set({cart: newCart}),
  addToCart: async (
    client: AxiosInstance,
    items: AddCartItem,
    callback: () => Promise<void>,
  ) => {
    let carts = await cartService.addToCart(client, items);
    if (carts) {
      return await callback();
    }
  },
  updateSingleCartQuantity: async (
    client: AxiosInstance,
    cartid: string,
    quantity: number,
    callback: () => Promise<void>,
  ) => {
    let carts = await cartService.updateCartQuantity(client, cartid, quantity);
    if (carts) {
      return await callback();
    }
  },
  clearCart: async (client: AxiosInstance, callback: () => Promise<void>) => {
    set({cart: []});
    let carts = await cartService.clearCart(client);
    if (carts) {
      return await callback();
    }
  },
  removeFromCart: async (
    client: AxiosInstance,
    cartid: string,
    callback: () => Promise<void>,
  ) => {
    let carts = await cartService.removeCartItem(client, cartid);
    if (carts) {
      return await callback();
    }
  },
}));

const addresses: Address[] = [];
const locations: Locators[] = [];
const addres: Address = {} as Address;
const location: Locators = {} as Locators;

export const useAddress = create(set => ({
  addresses,
  locations,
  addres,
  location,
  updateLocation: (loc: Locators) => set({location: loc}),
  updateAdres: (adr: Address) => set({addres: adr}),
  getAddresses: async (client: AxiosInstance) => {
    let carts = await addressService.getAddresses(client);
    console.log({address: carts});
    return set({addresses: carts, addres: carts[0]});
  },
  getLocations: async (client: AxiosInstance) => {
    let carts = await addressService.getDeliverLocations(client);
    return set({locations: carts, location: carts[0]});
  },
  createAddress: async (
    client: AxiosInstance,
    address: Address,
    callback: () => Promise<void>,
  ) => {
    let carts = await addressService.createAddress(client, address);
    if (carts) {
      return await callback();
    }
  },
  updateAddress: async (
    client: AxiosInstance,
    cartid: string,
    address: Partial<Address>,
    callback: () => Promise<void>,
  ) => {
    let carts = await addressService.updateAddress(client, cartid, address);
    if (carts) {
      return await callback();
    }
  },
  removeAddress: async (
    client: AxiosInstance,
    cartid: string,
    callback: () => Promise<void>,
  ) => {
    let carts = await addressService.removeAddress(client, cartid);
    if (carts) {
      return await callback();
    }
  },
}));

const orders: Order[] = [];

export const useOrder = create(set => ({
  orders,
  getOrders: async (client: AxiosInstance) => {
    await orderService
      .getOrders(client)
      .then(res => {
        if (res.success) {
          console.log(res.data);
          set({orders: res.data.data});
        }
      })
      .catch(err => console.log(err));
  },
}));

const walletTransaction: Transaction[] = [];
const wallet: {balance: string; currency: string} = {
  balance: '',
  currency: '',
};

export const useWallet = create(set => ({
  walletTransaction,
  wallet,
  getTransactions: async (client: AxiosInstance) => {
    let transactions = await walletService.getTransactions(client);
    return set({walletTransaction: transactions});
  },
  getWallet: async (client: AxiosInstance) => {
    let walletData = await walletService.getWallet(client);
    return set({wallet: walletData});
  },
  updateWallet: (newWallet: {balance: string; currency: string}) =>
    set({wallet: newWallet}),
}));

const bundles: Bundle[] = [];
export const useBundle = create(set => ({
  bundles,
  getBundles: async (client: AxiosInstance) => {
    try {
      const response = await homeService.getBundle(client);
      set({bundles: response});
    } catch (error) {
      console.error('Error fetching bundles:', error);
    }
  },
  updateBundles: (newBundles: Bundle[]) => set({bundles: newBundles}),
}));

const offers: any[] = [];

export const useOffers = create(set => ({
  offers,
  getOffers: async (client: AxiosInstance) => {
    try {
      const response = await orderService.getOffers(client);
      set({offers: response.offers});
    } catch (error: any) {
      console.log(error);
      set({offers: []});
    }
  },
}));

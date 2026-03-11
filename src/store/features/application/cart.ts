import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../../store';

// Define a type for the slice state
export interface CartState {
  status: boolean;
  image: string;
  title: string;
  weight: string;
  price: string;
  quantity: number;
  id: string;
}

// Define the initial state using that type
const initialState: CartState[] = [
  {
    status: true,
    image: 'https://example.com/image1.jpg',
    title: 'Organic Apples',
    weight: '1kg',
    price: '3.99',
    quantity: 2,
    id: 'item-001',
  },
  {
    status: false,
    image: 'https://example.com/image2.jpg',
    title: 'Bananas',
    weight: '1.5kg',
    price: '2.49',
    quantity: 1,
    id: 'item-002',
  },
  {
    status: true,
    image: 'https://example.com/image3.jpg',
    title: 'Almond Milk',
    weight: '1L',
    price: '4.20',
    quantity: 3,
    id: 'item-003',
  },
  {
    status: true,
    image: 'https://example.com/image4.jpg',
    title: 'Brown Bread',
    weight: '400g',
    price: '2.10',
    quantity: 1,
    id: 'item-004',
  },
  {
    status: false,
    image: 'https://example.com/image5.jpg',
    title: 'Peanut Butter',
    weight: '500g',
    price: '5.99',
    quantity: 1,
    id: 'item-005',
  },
  {
    status: true,
    image: 'https://example.com/image6.jpg',
    title: 'Cheddar Cheese',
    weight: '250g',
    price: '3.50',
    quantity: 2,
    id: 'item-006',
  },
  {
    status: true,
    image: 'https://example.com/image7.jpg',
    title: 'Greek Yogurt',
    weight: '500g',
    price: '4.80',
    quantity: 1,
    id: 'item-007',
  },
  {
    status: false,
    image: 'https://example.com/image8.jpg',
    title: 'Tomato Ketchup',
    weight: '1L',
    price: '2.75',
    quantity: 2,
    id: 'item-008',
  },
  {
    status: true,
    image: 'https://example.com/image9.jpg',
    title: 'Frozen Peas',
    weight: '1kg',
    price: '2.99',
    quantity: 1,
    id: 'item-009',
  },
  {
    status: true,
    image: 'https://example.com/image10.jpg',
    title: 'Instant Noodles',
    weight: '5x60g',
    price: '3.25',
    quantity: 4,
    id: 'item-010',
  },
];
export const cartSlice = createSlice({
  name: 'cart',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    increaseCart: (state, action: PayloadAction<CartState>) => {
      const newCart = [action.payload, ...state];
      state = newCart;
      return state;
    },
    decreaseCart: (state, action: PayloadAction<string>) => {
      return state.filter(it => it.id !== action.payload);
    },
    updateStatus: (state, action: PayloadAction<string>) => {
      return state.map(it => {
        if (it.id === action.payload) {
          return {...it, status: !it.status};
        } else {
          return it;
        }
      });
    },
    updateQuantity: (
      state,
      action: PayloadAction<{id: string; act: 'increase' | 'decrease'}>,
    ) => {
      return state.map(it => {
        if (it.id === action.payload.id) {
          return {
            ...it,
            quantity:
              action.payload.act === 'increase'
                ? it.quantity + 1
                : it.quantity - 1,
          };
        } else {
          return it;
        }
      });
    },
  },
});

export const {increaseCart, decreaseCart, updateStatus, updateQuantity} =
  cartSlice.actions;

export const cartState = (state: RootState) => state.carts;

export default cartSlice.reducer;

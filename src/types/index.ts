// TypeScript Types - Centralized type definitions
export interface User {
  id: string;
  name: string;
  email: string;
  isAuthenticated: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  subtotal: number;
}

// Redux State Types
export interface RootState {
  user: User;
  cart: Cart;
}

// Remote Component Props
export interface RemoteButtonProps {
  title?: string;
  onPress?: () => void;
  disabled?: boolean;
}

export interface RemoteCardProps {
  title: string;
  description?: string;
  imageUrl?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Profile: { userId: string };
};

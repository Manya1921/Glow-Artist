
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ARTIST = 'ARTIST',
  ADMIN = 'ADMIN'
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled'
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  date: string;
  time: string;
  status: BookingStatus;
  totalAmount: number;
  paymentStatus: 'paid' | 'unpaid';
}

export interface AvailabilitySlot {
  time: string;
  available: boolean;
}

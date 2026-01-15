
export enum UserRole {
  GUEST = 'GUEST',
  MEMBER = 'MEMBER',
  STAFF = 'STAFF',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
}

export enum EventStatus {
  PENDING = 'PENDING',
  PUBLISHED = 'PUBLISHED',
  FULL = 'FULL'
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string;
  tickets: TicketType[];
  capacity: number;
  currentBookings: number;
  organizerId: string;
  status: EventStatus;
}

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  ticketSelection: { [ticketId: string]: number };
  qrCode: string;
  isUsed: boolean;
  registrationDate: string;
}

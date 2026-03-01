
export interface DatabaseResponse<T> {
  data: T | null;
  error: Error | null;
}

export interface GenericTable {
  [key: string]: any;
}

export type UserRole = 'professional' | 'client';

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  cashback_balance?: number;
  last_visit?: string;
  total_spent?: number;
  vip_plan?: 'none' | 'gold' | 'black';
  specialty?: string;
  occupancy_rate?: number;
  rating?: number;
}

// --- SaaS Metrics Types ---
export interface SaaSMetrics {
  mrr: number;
  churnRate: number;
  cashForecast30d: number;
  activeCount: number;
  usageComparison: {
    subscriberVisits: number;
    regularVisits: number;
  };
  delinquencyCount: number;
  avgVisitsPerSubscriber?: number;
}

export interface DelinquencyRecord {
  id: string;
  clientName: string;
  planName: string;
  lastAttempt: string;
  amount: number;
  status: 'failed' | 'past_due' | 'overdue';
}

// --- Theme & Settings Types ---

export interface OperatingHours {
  dayIndex: number; // 0 = Sunday, 1 = Monday...
  dayName: string;
  isOpen: boolean;
  start: string; // "09:00"
  end: string; // "18:00"
}

export interface ShopProfile {
  name: string;
  slogan: string;
  logoUrl: string | null;
  news?: string; // New field for client announcements
  burnCoinValue?: number;
}

export interface ThemeConfig {
  mode: 'light' | 'dark';
  brandColor: string;
  agendaInterval?: 5 | 10 | 30 | 60; // New dynamic interval
}

// --- Marketing & Cashback Types ---

export interface MarketingConfig {
  currencyName: string; // e.g. "BurnCoins"
  exchangeRate: number; // Value in currency (R$) for 1 unit of coin. e.g. 1 Coin = R$ 1.00
  referralBonus: number; // Coins given to the referrer
  registerBonus: number; // Coins given on registration
}

// --- New Types for Smart Agenda ---

export type AppointmentStatus = 'SCHEDULED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELED' | 'BLOCKED' | 'PENDING';

export interface WorkSchedule {
  start: string; // "09:00"
  end: string; // "20:00"
  lunchStart?: string; // "12:00"
  lunchEnd?: string; // "13:00"
}

export interface Professional {
  id: string;
  establishment_id?: string;
  name: string;
  avatarUrl?: string;
  specialties: string[];
  workSchedule?: WorkSchedule; // Individual Schedule
  role: string;
  commissionRate?: number;
  status?: 'ACTIVE' | 'VACATION';
  role_level?: 'ADMIN' | 'BARBER';
}

export type ServiceCategory = 'Cabelo' | 'Barba' | 'Estética' | 'Química' | 'Outros';

export interface Service {
  id: string;
  establishment_id?: string;
  name: string;
  price: number;
  durationMinutes: number;
  description?: string;
  category?: ServiceCategory;
  commissionType?: 'default' | 'custom';
  customCommissionRate?: number; 
  cashbackReward?: number;
  // Fix: Added burn_coins_reward to match component usage
  burn_coins_reward?: number;
}

// Fix: Added ProductCategory and Product types for component imports
export type ProductCategory = 'hair' | 'beard' | 'beverage' | 'food' | 'other';

export interface Product {
  id: string;
  name: string;
  description?: string;
  category: ProductCategory;
  stock: number;
  min_stock: number;
  price: number;
  cost: number;
  commission_rate?: number;
  status: string;
  imageUrl?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  category: 'product';
}

export interface AppointmentItem {
  id: string; // Service ID or Product ID
  name: string;
  price: number;
  type: 'service' | 'product';
  durationMinutes?: number;
}

// Fix: Added PaymentMethodType and PaymentMethod types for checkout components
export type PaymentMethodType = 'credit' | 'debit' | 'pix' | 'cash' | 'cashback' | 'store_credit' | 'discount';

export interface PaymentMethod {
  id: string;
  name: string;
  type: PaymentMethodType;
  feePercentage: number;
  receiveDays: number;
  isActive: boolean;
}

export interface Appointment {
  id: string;
  barberId: string;
  clientId: string;
  clientName: string;
  clientVip?: boolean;
  items: AppointmentItem[]; // Services + Products
  startTime: string; // ISO String
  durationMinutes: number;
  status: AppointmentStatus;
  totalValue: number;
  notes?: string;
  subscription_id?: string; // Vínculo com assinatura
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar_url?: string;
  total_spent: number;
  visits_count: number;
  last_visit?: string; // ISO Date
  notes?: string;
  birth_date?: string;
  how_did_you_know?: string; 
  created_at?: string;
  subscriptionStatus?: 'ACTIVE' | 'PAUSED' | 'PENDING_PAYMENT' | 'OVERDUE' | 'NONE';
  subscription_id?: string;
  cashback_balance?: number;
  credit_balance?: number;
  // Fix: Added burn_coins to match component usage
  burn_coins?: number;
}

// --- Subscription Specific Types ---

export interface SubscriptionPlan {
  id: string;
  establishment_id: string;
  name: string;
  price: number;
  cycle: 'MONTHLY';
  validity_days: number[]; // [0,1,2,3,4,5,6]
  status: 'active' | 'inactive';
  benefits: string;
  max_usage: number; // 9999 for unlimited
  services: {
    service_id: string;
    discount_percentage: number;
  }[];
}

export interface Subscriber {
  id: string;
  client_id: string;
  plan_id: string;
  establishment_id: string;
  status: 'active' | 'past_due' | 'overdue' | 'canceled';
  next_due_date: string;
  amount: number;
  asaas_subscription_id?: string;
  asaas_customer_id?: string;
  visits_this_month: number;
  total_visits: number;
  avg_ticket: number;
}

export interface FinancialTransaction {
  id: string;
  description: string;
  amount: number; 
  fee_amount?: number;
  type: 'IN' | 'OUT';
  category: 'SERVICE_SALE' | 'PRODUCT_SALE' | 'SUBSCRIPTION_SALE' | 'COMMISSION' | 'EXPENSE' | 'ADVANCE' | 'LOYALTY_REDEMPTION' | 'OTHER';
  date: string;
  payment_method?: string;
  status: 'PAID' | 'PENDING';
  due_date?: string;
  customer_name?: string;
  appointment_id?: string;
  professional_id?: string;
}

// Fix: Added CashTransaction type to resolve error in DailyCash interface
export interface CashTransaction {
  id: string;
  timestamp: string;
  description: string;
  amount: number;
  type: 'IN' | 'OUT';
  method: PaymentMethodType;
  feeAmount?: number;
  appointmentId?: string;
}

export interface DailyCash {
  isOpen: boolean;
  openedAt: string | null;
  closedAt: string | null;
  openingBalance: number;
  closingBalance: number | null;
  transactions: CashTransaction[];
  responsibleName?: string;
  observations?: string;
}

export interface Goal {
  id: string;
  type: 'SHOP_REVENUE' | 'PRO_REVENUE' | 'PRO_SECONDARY';
  professionalId?: string;
  targetValue: number;
  period: 'monthly';
}

export interface ServiceTransaction {
  id: string;
  professionalId: string;
  appointmentId?: string;
  payoutId?: string;
  type: 'SERVICE' | 'BONUS' | 'PRODUCT_SALE' | 'EMPLOYEE_PURCHASE';
  serviceName: string; 
  clientName: string;
  date: string;
  price: number;
  commissionRateSnapshot: number;
  commissionAmountSnapshot: number;
  status: 'PENDING' | 'PAID';
  category?: 'beverage' | 'food' | 'hair' | 'beard' | 'other';
  metadata?: any;
}

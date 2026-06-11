// ============================================
// WeddingStory — TypeScript Type Definitions
// ============================================

// ---- Database Row Types ----

export type UserRole = 'user' | 'admin';
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing' | 'inactive';
export type SubscriptionPlan = 'free' | 'premium';
export type WeddingSiteStatus = 'draft' | 'published' | 'archived';
export type RSVPStatus = 'attending' | 'not_attending' | 'maybe';
export type TemplateCategory = 'luxury' | 'modern' | 'traditional' | 'floral' | 'elegant' | 'premium' | 'minimal';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  plan: SubscriptionPlan;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Template {
  id: string;
  name: string;
  description: string | null;
  thumbnail_url: string | null;
  category: TemplateCategory;
  is_premium: boolean;
  is_published: boolean;
  config: TemplateConfig;
  created_at: string;
  updated_at: string;
}

export interface TemplateConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  sections: string[];
  layout: string;
  animations: boolean;
}

export interface TemplateCategoryRecord {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface WeddingSite {
  id: string;
  user_id: string;
  template_id: string | null;
  slug: string;
  status: WeddingSiteStatus;
  bride_name: string;
  groom_name: string;
  wedding_date: string | null;
  venue_name: string | null;
  venue_address: string | null;
  venue_map_url: string | null;
  story: string | null;
  story_sections: StorySection[];
  cover_image_url: string | null;
  video_url: string | null;
  theme_colors: ThemeColors;
  theme_fonts: ThemeFonts;
  social_links: SocialLinks;
  rsvp_enabled: boolean;
  wishes_enabled: boolean;
  music_enabled: boolean;
  music_autoplay: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  // Relations
  template?: Template;
  gallery?: SiteGallery[];
  events?: SiteEvent[];
  music?: SiteMusic[];
  qr_codes?: SiteQRCode[];
  rsvp_responses?: SiteRSVP[];
  guest_messages?: GuestMessage[];
}

export interface StorySection {
  id: string;
  title: string;
  content: string;
  image_url?: string;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface ThemeFonts {
  heading: string;
  body: string;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  tiktok?: string;
  youtube?: string;
  website?: string;
}

export interface SiteGallery {
  id: string;
  site_id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
  created_at: string;
}

export interface SiteEvent {
  id: string;
  site_id: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  location: string | null;
  icon: string | null;
  sort_order: number;
  created_at: string;
}

export interface SiteMusic {
  id: string;
  site_id: string;
  title: string;
  file_url: string;
  is_active: boolean;
  created_at: string;
}

export interface SiteQRCode {
  id: string;
  site_id: string;
  bank_name: string;
  account_name: string | null;
  account_number: string | null;
  qr_image_url: string;
  sort_order: number;
  created_at: string;
}

export interface SiteRSVP {
  id: string;
  site_id: string;
  guest_name: string;
  guest_email: string | null;
  guest_phone: string | null;
  status: RSVPStatus;
  number_of_guests: number;
  dietary_requirements: string | null;
  message: string | null;
  created_at: string;
}

export interface GuestMessage {
  id: string;
  site_id: string;
  guest_name: string;
  message: string;
  avatar_url: string | null;
  is_approved: boolean;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  stripe_subscription_id: string | null;
  stripe_customer_id: string | null;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at: string | null;
  canceled_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  subscription_id: string | null;
  stripe_payment_intent_id: string | null;
  amount: number;
  currency: string;
  status: string;
  description: string | null;
  created_at: string;
}

export interface AnalyticsRecord {
  id: string;
  site_id: string;
  page_path: string;
  visitor_id: string | null;
  referrer: string | null;
  user_agent: string | null;
  country: string | null;
  created_at: string;
}

export interface AnalyticsDaily {
  id: string;
  site_id: string;
  date: string;
  views: number;
  unique_visitors: number;
  rsvp_count: number;
}

// ---- API / Form Types ----

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface CreateWeddingSiteData {
  template_id: string;
  bride_name: string;
  groom_name: string;
  slug?: string;
}

export interface UpdateWeddingSiteData extends Partial<Omit<WeddingSite, 'id' | 'user_id' | 'created_at' | 'updated_at'>> {}

export interface RSVPFormData {
  guest_name: string;
  guest_email?: string;
  guest_phone?: string;
  status: RSVPStatus;
  number_of_guests: number;
  dietary_requirements?: string;
  message?: string;
}

export interface GuestMessageFormData {
  guest_name: string;
  message: string;
}

export interface AdminStats {
  total_users: number;
  total_sites: number;
  published_sites: number;
  total_revenue: number;
  active_subscriptions: number;
  total_rsvps: number;
}

export interface DashboardStats {
  total_websites: number;
  total_visitors: number;
  rsvp_count: number;
  published_websites: number;
}

// ---- Builder State ----

export type BuilderSection = 
  | 'couple'
  | 'date-location'
  | 'story'
  | 'gallery'
  | 'events'
  | 'gifts'
  | 'music'
  | 'theme'
  | 'rsvp'
  | 'social'
  | 'settings';

export type DevicePreview = 'desktop' | 'tablet' | 'mobile';

export interface BuilderState {
  siteData: WeddingSite | null;
  activeSection: BuilderSection;
  devicePreview: DevicePreview;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  isPublishing: boolean;
}

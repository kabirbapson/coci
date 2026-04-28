
export interface SiteDetails {
  id: number;
  site_name: string;
  site_title: string;
  site_tagline: string;
  site_url: string;
  site_description: string;
  email: string;
  email2: string;
  phone: string;
  phone2: string;
  phone3: string;
  address: string;
  facebook: string;
  twitter: string;
  instagram: string;
  system_primary_color: string;
  system_secondary_color: string;
  dark_logo: string;
  light_logo: string;
  favicon: string;
  mission: string;
  vision: string;
}

export interface SliderItem {
  id: number;
  toptext: string;
  heading: string;
  description: string;
  left_button_text: string;
  left_button_dest: string;
  right_button_text: string;
  right_button_dest: string;
  image: string;
  position: number;
  created_at: string;
  updated_at: string;
}

export interface NewsItem {
  id: number;
  title: string;
  slug: string;
  category_id: number;
  category_name: string;
  description: string;
  main_image: string;
  created_at: string;
}

export interface Campaign {
  id: number;
  title: string;
  description: string;
  main_image: string;
  target_amount: string;
  reached_amount: string;
  category_id: number;
  category_name: string;
  location: string;
  periority: number;
  status: string;
  created_at: string;
  updated_at: string;
  periority_label: string;
}

export interface CampaignDetail extends Campaign {
  body: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  created_at: string;
}

export interface TeamMember {
  id: number;
  fullname: string;
  role: string;
  description: string;
  email: string;
  phone: string;
  picture: string;
  twitter: string;
  linkdin: string;
  status: string;
  position_id: string;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: number;
  image: string;
  category_id: number;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface FAQItem {
  id: number;
  questions: string;
  answers: string;
}

export interface AboutData {
  id: number;
  about_heading: string;
  about_description: string;
  about_image: string;
  about_video_thumbnail: string;
  about_video_link: string;
  mission_image: string;
  mission_image_text: string;
  video_section_thumbnail: string;
  video_section_heading: string;
  video_section_description: string;
  video_section_video_link: string;
  founder_name: string;
  founder_image: string;
  founder_description: string;
  founder_email: string;
  founder_phone: string;
  founder_linkedin: string;
  founder_twitter: string;
  founded_year: string;
  about_second_image: string;
  created_at: string;
  updated_at: string;
}

export interface PostDetail extends NewsItem {
  body: string;
  status: string;
  view_count: number;
  comment_count: number;
  type: string;
  event_host?: string;
  event_guest?: string;
  event_address?: string;
  event_phone?: string;
  event_date?: string;
  event_theme?: string;
  event_email?: string;
  future?: string;
  recommended?: string;
  author_id: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  status: string;
  count: number;
  data: T;
}

export interface NavItem {
  name: string;
  path: string;
}

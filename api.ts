
import { ApiResponse, SiteDetails, SliderItem, NewsItem, PostDetail, Category, TeamMember, GalleryItem, FAQItem, AboutData, Campaign, CampaignDetail } from './types';

// Provided Base URL
export const BASE_URL = 'https://calloffcancer.org';

export async function fetchSiteDetails(): Promise<SiteDetails | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/details/`);
    if (!response.ok) throw new Error('Failed to fetch site details');
    const result: ApiResponse<SiteDetails[]> = await response.json();
    return result.data[0] || null;
  } catch (error) {
    console.error('Error fetching site details:', error);
    return null;
  }
}

export async function fetchSliders(): Promise<SliderItem[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=slider`);
    if (!response.ok) throw new Error('Failed to fetch sliders');
    const result: ApiResponse<SliderItem[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching sliders:', error);
    return [];
  }
}

export async function fetchCampaigns(): Promise<Campaign[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=campainhome`);
    if (!response.ok) throw new Error('Failed to fetch campaigns');
    const result: ApiResponse<Campaign[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    return [];
  }
}

export async function fetchCampaignDetail(id: string | number): Promise<CampaignDetail | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=campain&id=${id}`);
    if (!response.ok) throw new Error('Failed to fetch campaign detail');
    const result: ApiResponse<CampaignDetail> = await response.json();
    return result.data || null;
  } catch (error) {
    console.error('Error fetching campaign detail:', error);
    return null;
  }
}

export async function fetchNewsHome(): Promise<NewsItem[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=newshome`);
    if (!response.ok) throw new Error('Failed to fetch news');
    const result: ApiResponse<NewsItem[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching news:', error);
    return [];
  }
}

/**
 * Fetches news items based on a specific section.
 * Supported sections: news, events, news-future, news-recommended
 */
export async function fetchNewsBySection(section: string): Promise<NewsItem[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=${section}`);
    if (!response.ok) throw new Error(`Failed to fetch ${section}`);
    const result: ApiResponse<NewsItem[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error(`Error fetching ${section}:`, error);
    return [];
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=category`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    const result: ApiResponse<Category[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export async function fetchTeam(): Promise<TeamMember[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=team`);
    if (!response.ok) throw new Error('Failed to fetch team');
    const result: ApiResponse<TeamMember[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching team:', error);
    return [];
  }
}

export async function fetchGallery(): Promise<GalleryItem[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=gallery`);
    if (!response.ok) throw new Error('Failed to fetch gallery');
    const result: ApiResponse<GalleryItem[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return [];
  }
}

export async function fetchFAQs(): Promise<FAQItem[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=faqs`);
    if (!response.ok) throw new Error('Failed to fetch FAQs');
    const result: ApiResponse<FAQItem[]> = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    return [];
  }
}

export async function fetchAboutData(): Promise<AboutData | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?section=about`);
    if (!response.ok) throw new Error('Failed to fetch about data');
    const result: ApiResponse<AboutData> = await response.json();
    return result.data || null;
  } catch (error) {
    console.error('Error fetching about data:', error);
    return null;
  }
}

export async function fetchPostBySlug(slug: string): Promise<PostDetail | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/kaliget/?slug=${slug}`);
    if (!response.ok) throw new Error('Failed to fetch post details');
    const result: ApiResponse<PostDetail> = await response.json();
    return result.data || null;
  } catch (error) {
    console.error('Error fetching post by slug:', error);
    return null;
  }
}

export const getMediaUrl = (path: string) => {
    if (path.startsWith('http')) return path;
    return `${BASE_URL}/${path}`;
};

import axios, { AxiosInstance } from 'axios';

/**
 * WordPress REST API Service
 * 
 * LEARNING NOTE: WordPress provides a comprehensive REST API for
 * interacting with content. This service demonstrates how to
 * integrate with WordPress as a headless CMS.
 */

// WordPress API client configuration
const wpClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_WORDPRESS_API_URL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
});

// Add authentication if credentials are provided
if (import.meta.env.VITE_WORDPRESS_USERNAME && import.meta.env.VITE_WORDPRESS_APP_PASSWORD) {
  wpClient.defaults.auth = {
    username: import.meta.env.VITE_WORDPRESS_USERNAME,
    password: import.meta.env.VITE_WORDPRESS_APP_PASSWORD,
  };
}

// Type definitions for WordPress entities
interface WPPost {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  date: string;
  featured_media: number;
}

export const wpService = {
  /**
   * Fetch posts from WordPress
   * BEST PRACTICE: Use query parameters for pagination and filtering
   */
  async getPosts(params?: { per_page?: number; page?: number }): Promise<WPPost[]> {
    try {
      const response = await wpClient.get<WPPost[]>('/posts', { params });
      return response.data;
    } catch (error) {
      console.error('[WordPress] Failed to fetch posts:', error);
      throw error;
    }
  },
  
  /**
   * Create a new post (requires authentication)
   * TODO(TRAINING): Implement proper error handling for 401 errors
   */
  async createPost(postData: {
    title: string;
    content: string;
    status: 'publish' | 'draft';
  }): Promise<WPPost> {
    try {
      const response = await wpClient.post<WPPost>('/posts', postData);
      return response.data;
    } catch (error) {
      console.error('[WordPress] Failed to create post:', error);
      throw error;
    }
  },
};
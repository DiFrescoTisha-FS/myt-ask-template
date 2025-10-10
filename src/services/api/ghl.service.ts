import axios, { AxiosInstance, AxiosError } from 'axios';

/**
 * GoHighLevel API Service
 * 
 * LEARNING NOTE: This service demonstrates the "Singleton Pattern" - we create
 * a single, reusable instance of our API client that's configured once and
 * used throughout the application. This prevents us from repeating configuration
 * logic and ensures consistency.
 * 
 * @see https://docs.gohighlevel.com/api for API documentation
 */

// NOTE: This Axios instance is created to centralize all GHL API communication.
// It automatically includes the base URL and authorization headers,
// preventing us from repeating this logic in every API call.
// The timeout ensures our app doesn't hang indefinitely if the API is slow.
const ghlClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_GHL_API_URL,
  headers: {
    'Authorization': `Bearer ${import.meta.env.VITE_GHL_API_KEY}`,
    'Content-Type': 'application/json',
  },
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
});

// LEARNING NOTE: Request interceptor allows us to modify requests before they're sent.
// This is useful for adding timestamps, logging, or dynamic headers.
ghlClient.interceptors.request.use(
  (config) => {
    // TODO(TRAINING): Add request logging for debugging in development mode
    if (import.meta.env.DEV) {
      console.log(`[GHL API] ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    // Handle request errors before they're sent
    return Promise.reject(error);
  }
);

// LEARNING NOTE: Response interceptor allows us to handle all API responses
// in one place, perfect for error handling and data transformation.
ghlClient.interceptors.response.use(
  (response) => {
    // Successful responses pass through unchanged
    return response;
  },
  (error: AxiosError) => {
    // BEST PRACTICE: Centralized error handling prevents duplicate error logic
    // across your application and ensures consistent user experience.
    
    if (error.response) {
      // The server responded with an error status
      switch (error.response.status) {
        case 401:
          // TODO(TRAINING): Implement token refresh logic here
          console.error('[GHL API] Unauthorized - check your API key');
          break;
        case 429:
          // Rate limiting - important for API compliance
          console.error('[GHL API] Rate limit exceeded - implement backoff strategy');
          break;
        case 500:
          console.error('[GHL API] Server error - contact support if persists');
          break;
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('[GHL API] Network error - check internet connection');
    }
    
    return Promise.reject(error);
  }
);

/**
 * Type definitions for GHL API responses
 * LEARNING NOTE: TypeScript interfaces ensure type safety and provide
 * excellent IDE autocomplete support. Always define your API response types!
 */
interface GHLContact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  tags?: string[];
  customFields?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

interface GHLPipeline {
  id: string;
  name: string;
  stages: Array<{
    id: string;
    name: string;
    order: number;
  }>;
}

/**
 * GoHighLevel Service Object
 * PATTERN: We use an object with methods rather than individual functions
 * to group related functionality and make imports cleaner.
 */
export const ghlService = {
  /**
   * Fetches a list of contacts from GHL.
   * 
   * LEARNING NOTE: Notice the async/await pattern and proper error handling.
   * We're also using TypeScript generics (<GHLContact[]>) to ensure type safety.
   * 
   * TODO(ENHANCEMENT): Implement pagination for large contact lists
   * TODO(ENHANCEMENT): Add filtering and search parameters
   * 
   * @param {number} limit - Maximum number of contacts to fetch
   * @returns {Promise<GHLContact[]>} Array of contact objects
   * @throws {AxiosError} When the API request fails
   * 
   * @example
   * try {
   *   const contacts = await ghlService.getContacts(50);
   *   console.log(`Fetched ${contacts.length} contacts`);
   * } catch (error) {
   *   console.error('Failed to fetch contacts:', error);
   * }
   */
  async getContacts(limit: number = 100): Promise<GHLContact[]> {
    try {
      // BEST PRACTICE: Always use query parameters for filtering/pagination
      const response = await ghlClient.get<{ contacts: GHLContact[] }>('/contacts', {
        params: {
          limit,
          locationId: import.meta.env.VITE_GHL_LOCATION_ID,
        },
      });
      
      // DEFENSIVE PROGRAMMING: Always validate API responses
      return response.data.contacts || [];
    } catch (error) {
      // LEARNING NOTE: Re-throwing with context helps debugging
      console.error('[ghlService.getContacts] Failed:', error);
      throw error;
    }
  },
  
  /**
   * Creates a new contact in GHL.
   * 
   * VALIDATION NOTE: In production, always validate data before sending to APIs.
   * Consider using libraries like Zod or Yup for runtime validation.
   * 
   * @param {Partial<GHLContact>} contactData - Contact information to create
   * @returns {Promise<GHLContact>} The created contact object
   */
  async createContact(contactData: Partial<GHLContact>): Promise<GHLContact> {
    // VALIDATION: Ensure required fields are present
    if (!contactData.email && !contactData.phone) {
      throw new Error('Contact must have either email or phone');
    }
    
    try {
      const response = await ghlClient.post<GHLContact>('/contacts', {
        ...contactData,
        locationId: import.meta.env.VITE_GHL_LOCATION_ID,
      });
      
      return response.data;
    } catch (error) {
      console.error('[ghlService.createContact] Failed:', error);
      throw error;
    }
  },
  
  /**
   * Updates an existing contact.
   * 
   * PATTERN: Partial updates using PATCH instead of PUT
   * This allows updating only specific fields without sending the entire object.
   * 
   * @param {string} contactId - The ID of the contact to update
   * @param {Partial<GHLContact>} updates - Fields to update
   * @returns {Promise<GHLContact>} The updated contact
   */
  async updateContact(contactId: string, updates: Partial<GHLContact>): Promise<GHLContact> {
    try {
      const response = await ghlClient.patch<GHLContact>(`/contacts/${contactId}`, updates);
      return response.data;
    } catch (error) {
      console.error(`[ghlService.updateContact] Failed for contact ${contactId}:`, error);
      throw error;
    }
  },
  
  /**
   * Fetches pipelines and their stages.
   * 
   * BUSINESS LOGIC: Pipelines in GHL represent your sales/service processes.
   * Each pipeline has stages that contacts move through.
   * 
   * @returns {Promise<GHLPipeline[]>} Array of pipeline objects with stages
   */
  async getPipelines(): Promise<GHLPipeline[]> {
    try {
      const response = await ghlClient.get<{ pipelines: GHLPipeline[] }>('/pipelines', {
        params: {
          locationId: import.meta.env.VITE_GHL_LOCATION_ID,
        },
      });
      
      return response.data.pipelines || [];
    } catch (error) {
      console.error('[ghlService.getPipelines] Failed:', error);
      throw error;
    }
  },
  
  // TODO(TRAINING): Add more methods as needed:
  // - getOpportunities() - for sales opportunities
  // - createAppointment() - for scheduling
  // - sendSMS() - for communication
  // - getCustomFields() - for dynamic form building
};

/**
 * EXPORT NOTE: We export the service as a singleton object.
 * This ensures all components use the same instance and configuration.
 * 
 * In your components, import and use like:
 * import { ghlService } from '@/services/api/ghl.service';
 * 
 * const contacts = await ghlService.getContacts();
 */
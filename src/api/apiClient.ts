import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { test } from '@playwright/test';

/**
 * API Client for making HTTP requests
 * Supports GET, POST, PUT, DELETE, PATCH methods
 * Includes automatic retry logic and request/response logging
 */
export class APIClient {
  private client: AxiosInstance;
  private baseURL: string;
  private defaultTimeout: number;
  private requestHeaders: Record<string, string>;

  constructor(baseURL: string = process.env.BASE_URL || 'http://localhost:3000') {
    this.baseURL = baseURL;
    this.defaultTimeout = parseInt(process.env.API_TIMEOUT || '30000');
    this.requestHeaders = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: this.defaultTimeout,
      headers: this.requestHeaders,
    });

    this.setupInterceptors();
  }

  /**
   * Setup axios interceptors for logging and error handling
   */
  private setupInterceptors(): void {
    this.client.interceptors.request.use((config) => {
      console.log(`📤 [API REQUEST] ${config.method?.toUpperCase()} ${config.url}`);
      if (config.data) {
        console.log('Request Body:', JSON.stringify(config.data, null, 2));
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => {
        console.log(`📥 [API RESPONSE] Status: ${response.status} ${response.statusText}`);
        console.log('Response Body:', JSON.stringify(response.data, null, 2));
        return response;
      },
      (error) => {
        if (error.response) {
          console.error(`❌ [API ERROR] Status: ${error.response.status}`);
          console.error('Error Details:', error.response.data);
        } else if (error.request) {
          console.error('❌ [API ERROR] No response received:', error.request);
        } else {
          console.error('❌ [API ERROR]', error.message);
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Set authorization header
   */
  setAuthToken(token: string, type: string = 'Bearer'): void {
    this.requestHeaders['Authorization'] = `${type} ${token}`;
    this.client.defaults.headers.common['Authorization'] = `${type} ${token}`;
  }

  /**
   * Set custom headers
   */
  setHeaders(headers: Record<string, string>): void {
    Object.assign(this.requestHeaders, headers);
    Object.assign(this.client.defaults.headers.common, headers);
  }

  /**
   * GET request
   */
  async get<T>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    try {
      const response = await this.client.get<T>(endpoint, config);
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * POST request
   */
  async post<T>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    try {
      const response = await this.client.post<T>(endpoint, data, config);
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * PUT request
   */
  async put<T>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    try {
      const response = await this.client.put<T>(endpoint, data, config);
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    try {
      const response = await this.client.delete<T>(endpoint, config);
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * PATCH request
   */
  async patch<T>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    try {
      const response = await this.client.patch<T>(endpoint, data, config);
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * HEAD request
   */
  async head(endpoint: string, config?: AxiosRequestConfig): Promise<AxiosResponse> {
    try {
      const response = await this.client.head(endpoint, config);
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Attach step to Allure report
   */
  private attachStepToAllure(method: string, endpoint: string, status?: number): void {
    if (test && test.step) {
      const statusText = status ? ` - ${status}` : '';
      test.step(`API: ${method} ${endpoint}${statusText}`, async () => {
        // Step is already executed, this is just for reporting
      });
    }
  }

  /**
   * Handle errors
   */
  private handleError(error: any): Error {
    if (axios.isAxiosError(error)) {
      const message = `API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url} - Status: ${error.response?.status} - ${error.message}`;
      return new Error(message);
    }
    return error;
  }

  /**
   * Get the axios instance for custom requests
   */
  getClient(): AxiosInstance {
    return this.client;
  }

  /**
   * Update base URL
   */
  setBaseURL(url: string): void {
    this.baseURL = url;
    this.client.defaults.baseURL = url;
  }

  /**
   * Get current base URL
   */
  getBaseURL(): string {
    return this.baseURL;
  }
}

export default APIClient;

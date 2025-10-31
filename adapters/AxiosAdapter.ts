import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export interface ApiResponse {
  [x: string]: any;
  message: string;
  status?: number;
  details?: any;
  statusError: boolean;
  data: {
    [key: string]: any;
  };
}



export class AxiosAdapter {

  private client: AxiosInstance;

  constructor(apiKey: string | undefined, baseUrl: string | undefined) {
    this.client = axios.create({
      baseURL: baseUrl,
      timeout: 12000,
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { 'x-api-key': apiKey } : {}), // evita header vacío
      },

      validateStatus: (status) => status >= 200 && status < 300,
    });

    this.client.interceptors.response.use(

      (response: AxiosResponse) => response,

      (error: AxiosError) => {
        const status = error.response?.status;
        let message = "Ocurrió un error de Conexion con la API";
        let details: any = null;

        if (error.response?.data) {
          details = error.response.data;

          if ((details as any)?.message && typeof (details as any).message === 'string') {
            message = (details as any).message;
          }
        } else if (error.message) {
          message = error.message;
        }


        const apiError: ApiResponse = {
          message,
          status,
          details,
          statusError: true,
          data: {},
        };

        return Promise.reject(apiError);
      }
    );
  }


  async get<T>(url: string, params?: Record<string, any>, config?: AxiosRequestConfig): Promise<T | null> {
    try {
      const cfg: AxiosRequestConfig = { ...(config || {}), ...(params ? { params } : {}) };
      const response: AxiosResponse<T> = await this.client.get(url, cfg);
      return response.data;
    } catch (error) {
      return Promise.reject(error as ApiResponse);
    }
  }


  async post<T>(url: string, body?: object, config?: AxiosRequestConfig): Promise<T | null> {
    try {
      const response: AxiosResponse<T> = await this.client.post(url, body, config);
      return response.data;
    } catch (error) {
      return Promise.reject(error as ApiResponse);
    }
  }


  async put<T>(url: string, body?: object, config?: AxiosRequestConfig): Promise<T | null> {
    try {
      const response: AxiosResponse<T> = await this.client.put(url, body, config);
      return response.data;
    } catch (error) {
      return Promise.reject(error as ApiResponse);
    }
  }


  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T | null> {
    try {
      const response: AxiosResponse<T> = await this.client.delete(url, config);
      return response.data;
    } catch (error) {
      return Promise.reject(error as ApiResponse);
    }
  }
}

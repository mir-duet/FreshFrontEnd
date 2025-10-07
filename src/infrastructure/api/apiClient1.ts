// src/infrastructure/api/apiClient.ts
import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

export class ApiClient {
  private axiosInstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({
      baseURL,
      headers: { "Content-Type": "application/json" },
    });
  }

  private async request<T>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.axiosInstance.request<T>(config);
      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new Error(
          `API Error: ${error.response.status} ${error.response.statusText} - ${JSON.stringify(
            error.response.data
          )}`
        );
      }
      throw error;
    }
  }

  getAll<T>(endpoint: string) {
    return this.request<T[]>({ url: endpoint, method: "GET" });
  }

  getById<T>(endpoint: string, id: string) {
    return this.request<T>({ url: `${endpoint}/${id}`, method: "GET" });
  }

  create<T, B>(endpoint: string, body: B) {
    return this.request<T>({ url: endpoint, method: "POST", data: body });
  }

  update<T, B>(endpoint: string, id: string, body: B) {
    return this.request<T>({ url: `${endpoint}/${id}`, method: "PUT", data: body });
  }

  delete(endpoint: string, id: string) {
    return this.request<void>({ url: `${endpoint}/${id}`, method: "DELETE" });
  }
}

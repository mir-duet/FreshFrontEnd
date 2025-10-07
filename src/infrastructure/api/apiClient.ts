// src/infrastructure/api/apiClient.ts
import axios, { AxiosInstance, AxiosResponse } from "axios";

class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({
      baseURL,
      headers: { "Content-Type": "application/json" },
    });
  }

  async get<T>(url: string): Promise<T> {
    const res: AxiosResponse<T> = await this.client.get(url);
    return res.data;
  }

  async post<T>(url: string, data: any): Promise<T> {
    const res: AxiosResponse<T> = await this.client.post(url, data);
    return res.data;
  }

  async put<T>(url: string, data: any): Promise<T> {
    const res: AxiosResponse<T> = await this.client.put(url, data);
    return res.data;
  }

  async delete<T>(url: string): Promise<T> {
    //console.log(url);
    const res: AxiosResponse<T> = await this.client.delete(url);
    return res.data;
  }
}

export const apiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://10.41.240.95:5104"
);

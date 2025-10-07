// src/infrastructure/repositories/BaseRepository.ts
import { apiClient } from "@/infrastructure/api/apiClient";

// Generic repository interface (optional, can help with typing)
export interface IRepository<TGet, TPost, TPut> {
  getAll(): Promise<TGet[]>;
  getById(id: string): Promise<TGet>;
  create(data: TPost): Promise<TGet>;
  update(id: string, data: TPut): Promise<TGet>;
  delete(id: string): Promise<void>;
}

// BaseRepository class
export class BaseRepository<TGet, TPost, TPut> implements IRepository<TGet, TPost, TPut> {
  constructor(protected endpoint: string) {}

  async getAll(): Promise<TGet[]> {
    return apiClient.get<TGet[]>(this.endpoint);
  }

  async getById(id: string): Promise<TGet> {
    return apiClient.get<TGet>(`${this.endpoint}/${id}`);
  }

  async create(data: TPost): Promise<TGet> {
    return apiClient.post<TGet>(this.endpoint, data);
  }

  async update(id: string, data: TPut): Promise<TGet> {
    return apiClient.put<TGet>(`${this.endpoint}/${id}`, data);
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete<void>(`${this.endpoint}/${id}`);
  }
}

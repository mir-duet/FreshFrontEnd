// src/infrastructure/api/apiClientInstance.ts
import { ApiClient } from "./apiClient1";
import { API_BASE_URL } from "./config";

export const apiClient = new ApiClient(API_BASE_URL);

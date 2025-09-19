import type { AxiosResponse } from "axios";
import apiService from "./apiService";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fetcher = async <T = any,>(url: string): Promise<T> => {
  const response: AxiosResponse<T> = await apiService.get<T>(url);
  return response.data;
};

export default fetcher;

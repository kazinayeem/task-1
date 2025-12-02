import axios from "axios";
import type { SalesResponse, AuthTokenResponse, FilterParams } from "../types";

const API_BASE = "https://autobizz-425913.uc.r.appspot.com";


export const fetchAuthToken = async (): Promise<string> => {
  try {
    const response = await axios.post<AuthTokenResponse>(
      `${API_BASE}/getAuthorize`,
      { tokenType: "frontEndTest" },
      { headers: { "Content-Type": "application/json" } }
    );

    if (!response.data.token) {
      throw new Error("No token in response");
    }

    return response.data.token;
  } catch (error) {
    throw new Error("Failed to fetch authentication token");
  }
};


export const fetchSalesData = async (
  token: string,
  filters: FilterParams
): Promise<SalesResponse> => {
  if (!token) {
    throw new Error("Authorization token is required");
  }

  try {
    const queryParams: Record<string, string> = {
      startDate: filters.startDate,
      endDate: filters.endDate,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
    };

   
    if (filters.priceMin?.trim()) {
      queryParams.priceMin = filters.priceMin;
    }
    if (filters.email?.trim()) {
      queryParams.email = filters.email;
    }
    if (filters.phone?.trim()) {
      queryParams.phone = filters.phone;
    }
    if (filters.after?.trim()) {
      queryParams.after = filters.after;
    }
    if (filters.before?.trim()) {
      queryParams.before = filters.before;
    }

    const response = await axios.get<SalesResponse>(`${API_BASE}/sales`, {
      headers: {
        "X-AUTOBIZZ-TOKEN": token,
      },
      params: queryParams,
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch sales data";

      throw new Error(errorMessage);
    }
    throw error;
  }
};

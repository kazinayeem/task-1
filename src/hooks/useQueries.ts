import { useQuery } from "@tanstack/react-query";
import type { UseQueryResult } from "@tanstack/react-query";
import type { SalesResponse, FilterParams } from "../types";
import { fetchSalesData, fetchAuthToken } from "../services/apiService";

export const useAuthToken = (): UseQueryResult<string, Error> => {
  return useQuery<string, Error>({
    queryKey: ["authToken"],
    queryFn: fetchAuthToken,
    staleTime: 2 * 60 * 60 * 1000, 
    gcTime: 2 * 60 * 60 * 1000, 
    retry: 2, 
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};


export const useSalesData = (
  token: string,
  filters: FilterParams
): UseQueryResult<SalesResponse, Error> => {
  return useQuery<SalesResponse, Error>({
    queryKey: ["sales", filters],
    queryFn: () => fetchSalesData(token, filters),
    enabled: !!token, 
    staleTime: 5 * 60 * 1000, 
    gcTime: 10 * 60 * 1000, 
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

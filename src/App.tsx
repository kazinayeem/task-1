import { useState, useEffect } from "react";
import { fetchSales, getAuthorize } from "./api";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Filters from "./components/Filters";
import SalesChart from "./components/SalesChart";
import SalesTable from "./components/SalesTable";
import Navbar from "./components/Navbar";
import QueryProvider from "./QueryProvider";

function AppContent() {
  const queryClient = useQueryClient();
  const [token, setToken] = useState("");

  // filters
  const [startDate, setStartDate] = useState("2025-01-01");
  const [endDate, setEndDate] = useState("2025-01-31");
  const [priceMin, setPriceMin] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // sorting
  const [sortBy, setSortBy] = useState<"date" | "price">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // pagination
  const [after, setAfter] = useState("");
  const [before, setBefore] = useState("");

  const {
    isLoading: tokenLoading,
    error: tokenError,
    data: tokenData,
  } = useQuery<string, Error>({
    queryKey: ["token"],
    queryFn: getAuthorize,
    staleTime: 2 * 60 * 60 * 1000,
    gcTime: 2 * 60 * 60 * 1000,
    retry: 2,
  });

  // Set token
  useEffect(() => {
    if (tokenData && !token) {
      setToken(tokenData);
    }
  }, [tokenData, token]);

  const currentQueryKey = [
    "sales",
    {
      startDate,
      endDate,
      priceMin,
      email,
      phone,
      sortBy,
      sortOrder,
      after,
      before,
    },
  ];

  const {
    data,
    isLoading: salesLoading,
    error: salesError,
  } = useQuery({
    queryKey: currentQueryKey,
    queryFn: () =>
      fetchSales({
        token,
        startDate,
        endDate,
        priceMin,
        email,
        phone,
        sortBy,
        sortOrder,
        after,
        before,
      }),
    enabled: !!token,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  useEffect(() => {
    if (data?.pagination.after && token) {
      const nextQueryKey = [
        "sales",
        {
          startDate,
          endDate,
          priceMin,
          email,
          phone,
          sortBy,
          sortOrder,
          after: data.pagination.after,
          before: "",
        },
      ];

      queryClient.prefetchQuery({
        queryKey: nextQueryKey,
        queryFn: () =>
          fetchSales({
            token,
            startDate,
            endDate,
            priceMin,
            email,
            phone,
            sortBy,
            sortOrder,
            after: data.pagination.after,
            before: "",
          }),
        staleTime: 5 * 60 * 1000,
      });
    }
  }, [
    data?.pagination.after,
    token,
    startDate,
    endDate,
    priceMin,
    email,
    phone,
    sortBy,
    sortOrder,
    queryClient,
  ]);

  useEffect(() => {
    if (data?.pagination.before && token) {
      const prevQueryKey = [
        "sales",
        {
          startDate,
          endDate,
          priceMin,
          email,
          phone,
          sortBy,
          sortOrder,
          after: "",
          before: data.pagination.before,
        },
      ];

      queryClient.prefetchQuery({
        queryKey: prevQueryKey,
        queryFn: () =>
          fetchSales({
            token,
            startDate,
            endDate,
            priceMin,
            email,
            phone,
            sortBy,
            sortOrder,
            after: "",
            before: data.pagination.before,
          }),
        staleTime: 5 * 60 * 1000,
      });
    }
  }, [
    data?.pagination.before,
    token,
    startDate,
    endDate,
    priceMin,
    email,
    phone,
    sortBy,
    sortOrder,
    queryClient,
  ]);

  const resetPagination = () => {
    setAfter("");
    setBefore("");
  };

  const handleFilterChange = (callback: () => void) => {
    resetPagination();
    callback();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      <Navbar
        tokenLoading={tokenLoading}
        token={token}
        tokenError={Boolean(tokenError)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Filters
          startDate={startDate}
          endDate={endDate}
          setStartDate={(v) => handleFilterChange(() => setStartDate(v))}
          setEndDate={(v) => handleFilterChange(() => setEndDate(v))}
          priceMin={priceMin}
          setPriceMin={(v) => handleFilterChange(() => setPriceMin(v))}
          email={email}
          setEmail={(v) => handleFilterChange(() => setEmail(v))}
          phone={phone}
          setPhone={(v) => handleFilterChange(() => setPhone(v))}
        />

        <div
          className={`transition-all duration-300 ${
            salesLoading ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          <SalesChart totalSales={data?.results.TotalSales || []} />
        </div>

        <div className="space-y-4">
          <div
            className={`transition-all duration-300 ${
              salesLoading ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            <SalesTable
              sales={data?.results.Sales || []}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={(col, order) => {
                setSortBy(col);
                setSortOrder(order);
              }}
              onNextPage={() => {
                if (data?.pagination.after) {
                  setAfter(data.pagination.after);
                  setBefore("");
                }
              }}
              onPrevPage={() => {
                if (data?.pagination.before) {
                  setBefore(data.pagination.before);
                  setAfter("");
                }
              }}
              hasNext={Boolean(data?.pagination.after)}
              hasPrev={Boolean(data?.pagination.before)}
            />
          </div>
        </div>

        {salesError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 font-medium">Error loading sales data</p>
            <p className="text-red-600 text-sm">
              {salesError instanceof Error
                ? salesError.message
                : "Unknown error occurred"}
            </p>
          </div>
        )}
      </div>

      {(tokenLoading || salesLoading) && (
        <div className="fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg p-3 shadow-lg flex items-center space-x-2 animate-pulse">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">Fetching data...</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <QueryProvider>
      <AppContent />
    </QueryProvider>
  );
}

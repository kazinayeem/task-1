import axios from "axios";

const API_BASE = "https://autobizz-425913.uc.r.appspot.com";


export const getAuthorize = async () => {
  const res = await axios.post(
    `${API_BASE}/getAuthorize`,
    { tokenType: "frontEndTest" },
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data.token as string;
};

export type SalesResponse = {
  results: {
    TotalSales: { day: string; totalSale: number }[];
    Sales: {
      _id: string;
      date: string;
      price: number;
      customerEmail: string;
      customerPhone: string;
    }[];
  };
  pagination: { before: string; after: string };
};

export const fetchSales = async (params: {
  token: string;
  startDate: string;
  endDate: string;
  priceMin: string;
  email: string;
  phone: string;
  sortBy: string;
  sortOrder: string;
  after: string;
  before: string;
}): Promise<SalesResponse> => {
  const {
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
  } = params;

  if (!token) throw new Error("No authorization token");
  const queryParams = {
    startDate,
    endDate,
    priceMin: priceMin || "",
    email: email || "",
    phone: phone || "",
    sortBy,
    sortOrder,
    after: after || "",
    before: before || "",
  };

  try {
    const res = await axios.get(`${API_BASE}/sales`, {
      headers: { "X-AUTOBIZZ-TOKEN": token },
      params: queryParams,
    });

    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch sales data"
      );
    }
    throw error;
  }
};


export type Sale = {
  _id: string;
  date: string;
  price: number;
  customerEmail: string;
  customerPhone: string;
};

export type DailySales = {
  day: string;
  totalSale: number;
};

export type SalesResponse = {
  results: {
    TotalSales: DailySales[];
    Sales: Sale[];
  };
  pagination: {
    before: string;
    after: string;
  };
};


export type FilterParams = {
  startDate: string;
  endDate: string;
  priceMin: string;
  email: string;
  phone: string;
  sortBy: "date" | "price";
  sortOrder: "asc" | "desc";
  after: string;
  before: string;
};

export type AuthTokenResponse = {
  token: string;
  expire: number;
};

export type SortColumn = "date" | "price";
export type SortDirection = "asc" | "desc";

export type LoadingState = {
  token: boolean;
  sales: boolean;
};

export type ErrorState = {
  token: string | null;
  sales: string | null;
};

export type PaginationState = {
  after: string;
  before: string;
};

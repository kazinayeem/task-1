import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry } from "ag-grid-community";
import type { ColDef } from "ag-grid-community";
import {
  ClientSideRowModelModule,
  RowStyleModule,
  PaginationModule,
} from "ag-grid-community";
import { format } from "date-fns";

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  RowStyleModule,
  PaginationModule,
]);
import { themeQuartz } from "ag-grid-community";

const myTheme = themeQuartz.withParams({
  browserColorScheme: "light",
  headerFontSize: 16,
});

export default function SalesTable({
  sales,
  sortBy,
  sortOrder,
  onSort,
  onNextPage,
  onPrevPage,
  hasNext,
  hasPrev,
}: {
  sales: {
    _id: string;
    date: string;
    price: number;
    customerEmail: string;
    customerPhone: string;
  }[];
  sortBy?: "date" | "price";
  sortOrder?: "asc" | "desc";
  onSort: (col: "date" | "price", order: "asc" | "desc") => void;
  onNextPage: () => void;
  onPrevPage: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}) {
  const theme = useMemo(() => {
    return myTheme;
  }, []);
  const columnDefs: ColDef[] = useMemo(
    () => [
      {
        headerName: "ID",
        field: "_id",
        minWidth: 110,
        valueGetter: (p) => p.data._id.slice(-8),
        sortable: false,
        cellClass: "font-mono text-gray-700 font-semibold",
        headerClass: "ag-header-cell-text font-bold",
      },
      {
        headerName: "Date",
        field: "date",
        minWidth: 200,
        sortable: true,
        sort: sortBy === "date" ? sortOrder : undefined,
        valueFormatter: (p) =>
          format(new Date(p.value), "MMM dd, yyyy • HH:mm"),
        cellClass: "text-gray-900 font-semibold",
        headerClass: "ag-header-cell-text font-bold text-blue-600",
      },
      {
        headerName: "Price",
        field: "price",
        minWidth: 140,
        sortable: true,
        sort: sortBy === "price" ? sortOrder : undefined,
        valueFormatter: (p) => `Tk ${p.value.toLocaleString()}`,
        cellClass: "font-bold text-green-600 text-lg",
        headerClass: "ag-header-cell-text font-bold text-green-600",
      },
      {
        headerName: "Email",
        field: "customerEmail",
        flex: 1,
        minWidth: 220,
        cellStyle: { color: "#2563eb", fontSize: "13px", fontWeight: "500" },
        headerClass: "ag-header-cell-text font-bold",
      },
      {
        headerName: "Phone",
        field: "customerPhone",
        minWidth: 160,
        cellClass: "text-gray-800 font-medium",
        headerClass: "ag-header-cell-text font-bold",
      },
    ],
    [sortBy, sortOrder]
  );

  const onSortChanged = (event: any) => {
    const sorted = event.columnApi.getColumnState().find((c: any) => c.sort);
    if (!sorted) return;
    onSort(sorted.colId, sorted.sort);
  };

  return (
    <div className="w-full space-y-4">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-gray-300">
        <div className="bg-linear-to-r from-blue-50 via-purple-50 to-blue-50 px-6 md:px-8 py-5 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                <span className="text-3xl">📊</span>
                Sales Records
              </h2>
              <p className="text-sm md:text-base text-gray-600 mt-2">
                Total:
                <span className="font-bold text-blue-600">
                  {sales.length}
                </span>{" "}
                transactions
                <span className="mx-2 text-gray-400">•</span>
                <span className="text-green-600 font-semibold">
                  TK{" "}
                  {sales.reduce((sum, s) => sum + s.price, 0).toLocaleString()}
                </span>
              </p>
            </div>

           
            <div className="flex items-center space-x-3 bg-white px-4 py-3 rounded-xl border border-gray-200">
              <div className="flex flex-col items-end">
                <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                  Records
                </span>
                <span className="text-2xl font-bold text-blue-600">
                  {sales.length}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="p-2 md:p-4 bg-white">
          <div
            className="ag-theme-alpine rounded-xl overflow-hidden"
            style={
              {
                width: "100%",
                height: "520px",
                borderRadius: "10px",
                overflow: "hidden",
                "--ag-header-background-color": "#f3f4f6",
                "--ag-header-cell-hover-background-color": "#e5e7eb",
                "--ag-header-foreground-color": "#1f2937",
                "--ag-row-hover-background-color": "#eff6ff",
                "--ag-row-border-color": "#e5e7eb",
                "--ag-cell-border-color": "#f3f4f6",
              } as any
            }
          >
            <AgGridReact
              rowData={sales}
              columnDefs={columnDefs}
              animateRows={true}
              theme={theme}
              defaultColDef={{
                resizable: true,

                sortable: true,
                suppressMovable: true,
                cellStyle: {
                  fontSize: "15px",
                  paddingLeft: "20px",
                  paddingRight: "20px",
                },
              }}
              suppressMultiSort={true}
              pagination={false}
              onSortChanged={onSortChanged}
              rowHeight={48}
              headerHeight={45}
            />
          </div>
        </div>
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          {/* Page Info */}
          <div className="text-sm text-gray-600 flex items-center gap-2">
            <span className="font-semibold text-gray-900">{sales.length}</span>
            <span>rows</span>
          </div>

       
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-center gap-4">
            <button
              onClick={onPrevPage}
              disabled={!hasPrev}
              className={`px-6 py-2 rounded-md border text-sm font-medium transition
              ${
                hasPrev
                  ? "bg-white border-gray-300 hover:bg-blue-50 text-gray-700"
                  : "bg-white border-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              ← Prev
            </button>

            <button
              onClick={onNextPage}
              disabled={!hasNext}
              className={`px-6 py-2 rounded-md border text-sm font-medium transition
              ${
                hasNext
                  ? "bg-blue-600 border-blue-700 text-white hover:bg-blue-700"
                  : "bg-blue-600 text-white opacity-50 cursor-not-allowed"
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

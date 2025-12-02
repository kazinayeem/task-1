import React from "react";
import { COLORS } from "../constants/theme";

type Props = {
  startDate: string;
  endDate: string;
  setStartDate: (v: string) => void;
  setEndDate: (v: string) => void;
  priceMin: string;
  setPriceMin: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
};

const FilterIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg
    className="w-4 h-4 text-gray-400"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

const DollarIcon = () => (
  <svg
    className="w-4 h-4 text-gray-400"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const MailIcon = () => (
  <svg
    className="w-4 h-4 text-gray-400"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    className="w-4 h-4 text-gray-400"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
);

export default function Filters({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  priceMin,
  setPriceMin,
  email,
  setEmail,
  phone,
  setPhone,
}: Props) {
  const hasActiveFilters = priceMin || email || phone || startDate || endDate;

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div
            className="p-2 rounded-lg text-white shadow-sm"
            style={{ backgroundColor: COLORS.primary }}
          >
            <FilterIcon />
          </div>
          <h2 className="text-lg font-bold text-gray-800 tracking-tight">
            Refine Search
          </h2>
        </div>
        {hasActiveFilters && (
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            Filters Active
          </span>
        )}
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Start Date */}
          <div className="space-y-1.5 group">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide ml-1">
              Start Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarIcon />
              </div>
              <input
                type="date"
                className="block w-full pl-10 pr-3 py-2.5 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:bg-white focus:border-transparent transition-all duration-200 outline-none"
                style={
                  { "--tw-ring-color": COLORS.primary } as React.CSSProperties
                }
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
          </div>

          {/* End Date */}
          <div className="space-y-1.5 group">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide ml-1">
              End Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarIcon />
              </div>
              <input
                type="date"
                className="block w-full pl-10 pr-3 py-2.5 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:bg-white focus:border-transparent transition-all duration-200 outline-none"
                style={
                  { "--tw-ring-color": COLORS.primary } as React.CSSProperties
                }
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          {/* Min Price */}
          <div className="space-y-1.5 group">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide ml-1">
              Min Price
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarIcon />
              </div>
              <input
                type="number"
                min="0"
                placeholder="0.00"
                className="block w-full pl-10 pr-3 py-2.5 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:bg-white focus:border-transparent transition-all duration-200 outline-none"
                style={
                  { "--tw-ring-color": COLORS.primary } as React.CSSProperties
                }
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5 group">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide ml-1">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MailIcon />
              </div>
              <input
                type="email"
                placeholder="john@example.com"
                className="block w-full pl-10 pr-3 py-2.5 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:bg-white focus:border-transparent transition-all duration-200 outline-none"
                style={
                  { "--tw-ring-color": COLORS.primary } as React.CSSProperties
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-1.5 group">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide ml-1">
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <PhoneIcon />
              </div>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="block w-full pl-10 pr-3 py-2.5 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:bg-white focus:border-transparent transition-all duration-200 outline-none"
                style={
                  { "--tw-ring-color": COLORS.primary } as React.CSSProperties
                }
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Active Filter Tags */}
        {(priceMin || email || phone) && (
          <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-400 mr-2">
              Active:
            </span>

            {priceMin && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                Min: ${priceMin}
              </span>
            )}

            {email && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-100">
                {email}
              </span>
            )}

            {phone && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                {phone}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

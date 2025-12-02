import { useState } from "react";

interface NavbarProps {
  tokenLoading: boolean;
  token: string;
  tokenError: boolean;
}

export default function Navbar({
  tokenLoading,
  token,
  tokenError,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Task</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <h1 className="text-lg font-bold text-gray-900">
                Products Dashboard
              </h1>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {tokenLoading ? (
              <span className="inline-block bg-amber-100 text-amber-800 px-3 py-1.5 rounded-lg text-xs font-medium">
                 Connecting...
              </span>
            ) : token ? (
              <span className="inline-block bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-lg text-xs font-medium">
                 Connected
              </span>
            ) : null}
            {tokenError && (
              <span className="inline-block bg-red-100 text-red-800 px-3 py-1.5 rounded-lg text-xs font-medium">
                 Error
              </span>
            )}
          </div>
          <div className="md:hidden flex items-center gap-2">
            {token && !tokenLoading && (
              <span className="inline-block bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-xs font-medium">
                ✓
              </span>
            )}
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

      
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-3 space-y-2">
            {tokenLoading ? (
              <div className="px-3 py-2 text-sm font-medium bg-amber-50 text-amber-800 rounded-lg">
                 Connecting to API...
              </div>
            ) : token ? (
              <div className="px-3 py-2 text-sm font-medium bg-emerald-50 text-emerald-800 rounded-lg">
                 API Connected
              </div>
            ) : null}
            {tokenError && (
              <div className="px-3 py-2 text-sm font-medium bg-red-50 text-red-800 rounded-lg">
                 Connection Error
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

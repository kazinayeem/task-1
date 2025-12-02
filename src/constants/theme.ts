
export const COLORS = {
  primary: "#2563eb", 
  primaryLight: "#3b82f6",
  primaryDark: "#1e40af",


  secondary: "#8b5cf6", 
  secondaryLight: "#a78bfa",
  secondaryDark: "#6d28d9",


  accent: "#06b6d4", 
  accentLight: "#22d3ee",
  accentDark: "#0891b2",


  success: "#10b981", 
  successLight: "#34d399",
  successDark: "#059669",


  warning: "#f59e0b", 
  warningLight: "#fbbf24",
  warningDark: "#d97706",

  
  error: "#ef4444", 
  errorLight: "#f87171",
  errorDark: "#dc2626",


  gray50: "#f9fafb",
  gray100: "#f3f4f6",
  gray200: "#e5e7eb",
  gray300: "#d1d5db",
  gray400: "#9ca3af",
  gray500: "#6b7280",
  gray600: "#4b5563",
  gray700: "#374151",
  gray800: "#1f2937",
  gray900: "#111827",
} as const;


export const THEME = {
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    textColor: "white",
  },
  card: {
    background: "bg-white",
    border: "border-gray-200",
    shadow: "shadow-lg hover:shadow-xl",
  },
  button: {
    primary: "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800",
    secondary: "bg-gray-200 hover:bg-gray-300",
    danger: "bg-red-600 hover:bg-red-700",
    success: "bg-green-600 hover:bg-green-700",
  },
} as const;

// ==================== BREAKPOINTS ====================
export const BREAKPOINTS = {
  mobile: "sm",
  tablet: "md",
  desktop: "lg",
  wide: "xl",
} as const;

// ==================== CHART COLORS ====================
export const CHART_COLORS = {
  line: COLORS.primary,
  lineLight: COLORS.primaryLight,
  fill: "rgba(59, 130, 246, 0.1)",
  grid: "rgba(0, 0, 0, 0.05)",
  text: COLORS.gray700,
  point: COLORS.primary,
  pointBorder: "white",
} as const;

// ==================== SPACING ====================
export const SPACING = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "48px",
} as const;

// ==================== ANIMATION ====================
export const ANIMATION = {
  fast: "150ms",
  normal: "300ms",
  slow: "500ms",
  duration: "transition-all",
} as const;

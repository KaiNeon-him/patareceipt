// PataReceipt Design System Tokens
// Kenya-first, KES pricing, informal economy focus

export const colors = {
  // Primary brand - deep teal inspired by Kenyan flag + trust
  primary: '#004A40',
  primaryDark: '#00332B',
  primaryLight: '#E3F2EF',
  
  // Secondary - warm accent
  secondary: '#D4A373',
  secondaryDark: '#B8860B',
  secondaryLight: '#FDF3E7',
  
  // Semantic
  success: '#2E7D32',
  successLight: '#E8F5E9',
  warning: '#F57C00',
  warningLight: '#FFF3E0',
  error: '#C62828',
  errorLight: '#FFEBEE',
  info: '#1565C0',
  infoLight: '#E3F2FD',
  
  // Neutral
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceVariant: '#F5F5F5',
  onBackground: '#1A1A1E',
  onSurface: '#212121',
  onSurfaceVariant: '#666666',
  outline: '#E0E0E0',
  
  // Text
  textPrimary: '#1A1A1E',
  textSecondary: '#666666',
  textDisabled: '#9E9E9E',
  
  // Kenyan flag inspired
  kenyaBlack: '#000000',
  kenyaRed: '#CE1126',
  kenyaGreen: '#00843D',
  kenyaWhite: '#FFFFFF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: '800', lineHeight: 40 },
  h2: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
  h3: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
  body1: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  body2: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  button: { fontSize: 16, fontWeight: '600', lineHeight: 24 },
  overline: { fontSize: 10, fontWeight: '700', lineHeight: 16, letterSpacing: 1 },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const theme = {
  light: {
    colors: {
      background: colors.background,
      surface: colors.surface,
      surfaceVariant: colors.surfaceVariant,
      primary: colors.primary,
      primaryDark: colors.primaryDark,
      primaryLight: colors.primaryLight,
      secondary: colors.secondary,
      onBackground: colors.onBackground,
      onSurface: colors.onSurface,
      onSurfaceVariant: colors.onSurfaceVariant,
      outline: colors.outline,
      textPrimary: colors.textPrimary,
      textSecondary: colors.textSecondary,
      textDisabled: colors.textDisabled,
      success: colors.success,
      successLight: colors.successLight,
      warning: colors.warning,
      warningLight: colors.warningLight,
      error: colors.error,
      errorLight: colors.errorLight,
      info: colors.info,
      infoLight: colors.infoLight,
    },
    spacing,
    borderRadius,
    typography,
    shadows,
  },
  dark: {
    colors: {
      background: '#121212',
      surface: '#1E1E1E',
      surfaceVariant: '#2A2A2A',
      primary: colors.primaryLight,
      primaryDark: colors.primary,
      primaryLight: colors.primary,
      secondary: colors.secondary,
      onBackground: '#FFFFFF',
      onSurface: '#FFFFFF',
      onSurfaceVariant: '#B0B0B0',
      outline: '#3A3A3A',
      textPrimary: '#FFFFFF',
      textSecondary: '#B0B0B0',
      textDisabled: '#666666',
      success: '#4CAF50',
      successLight: '#1B5E20',
      warning: '#FFB74D',
      warningLight: '#E65100',
      error: '#EF5350',
      errorLight: '#B71C1C',
      info: '#64B5F6',
      infoLight: '#0D47A1',
    },
    spacing,
    borderRadius,
    typography,
    shadows,
  },
};

export default theme;
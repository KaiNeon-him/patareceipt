import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../design/ThemeContext';

export const CurrencyDisplay = ({ amount, currency = 'KES', size = 'regular' }) => {
  const { theme } = useTheme();

  const symbol = currency === 'KES' ? 'KSh' : currency === 'USD' ? '$' : currency;
  const sizeStyles = {
    small: { fontSize: 12, fontWeight: '600' },
    regular: { fontSize: 16, fontWeight: '700' },
    large: { fontSize: 24, fontWeight: '800' },
  };

  return (
    <Text style={[styles.base, sizeStyles[size], { color: theme.colors.primary }]}>
      {symbol} {amount.toFixed(2)}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {},
});
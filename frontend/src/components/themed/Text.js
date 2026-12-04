import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../../design/ThemeContext';

export const ThemedText = ({ style, children, ...props }) => {
  const { theme } = useTheme();
  return (
    <Text style={[styles.base, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    color: '#1A1A1E',
    fontFamily: 'System',
  },
});
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../design/ThemeContext';

export const ThemedButton = ({ 
  onPress, 
  title, 
  variant = 'primary', 
  disabled = false,
  style,
  ...props 
}) => {
  const { theme } = useTheme();
  
  const variants = {
    primary: {
      backgroundColor: theme.colors.primary,
      textColor: '#FFFFFF',
      disabledBackground: theme.colors.textDisabled,
    },
    secondary: {
      backgroundColor: theme.colors.secondary,
      textColor: '#FFFFFF',
      disabledBackground: theme.colors.textDisabled,
    },
    outline: {
      backgroundColor: 'transparent',
      textColor: theme.colors.primary,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      disabledBackground: 'transparent',
    },
    ghost: {
      backgroundColor: 'transparent',
      textColor: theme.colors.textSecondary,
      disabledBackground: 'transparent',
    },
  };

  const variantStyle = variants[variant];
  const isDisabled = disabled || variantStyle.disabledBackground === undefined && disabled;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.container,
        {
          backgroundColor: disabled ? variantStyle.disabledBackground : variantStyle.backgroundColor,
          borderWidth: variantStyle.borderWidth,
          borderColor: variantStyle.borderColor,
        },
        style,
      ]}
      {...props}
    >
      <Text style={[
        styles.text,
        { color: disabled ? theme.colors.textDisabled : variantStyle.textColor },
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
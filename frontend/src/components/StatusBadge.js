import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../design/ThemeContext';

export const StatusBadge = ({ status }) => {
  const { theme } = useTheme();

  const configs = {
    SENT: { label: 'Sent', color: theme.colors.warning, bg: theme.colors.warningLight },
    VIEWED: { label: 'Viewed', color: theme.colors.success, bg: theme.colors.successLight },
    PENDING: { label: 'Pending', color: theme.colors.info, bg: theme.colors.infoLight },
    FAILED: { label: 'Failed', color: theme.colors.error, bg: theme.colors.errorLight },
  };

  const config = configs[status] || configs.SENT;

  return (
    <View style={styles.container}>
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../design/ThemeContext';

export const ReceiptCard = ({ receipt, onPress }) => {
  const { theme } = useTheme();
  const isViewed = receipt.status === 'VIEWED';

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        { backgroundColor: theme.colors.surface },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.receiptIdContainer}>
          <Text style={styles.receiptId}>{receipt.receipt_id}</Text>
        </View>
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: isViewed ? theme.colors.success : theme.colors.warning }]} />
          <Text style={styles.statusText}>{receipt.status}</Text>
        </View>
      </View>
      <View style={styles.clientInfo}>
        <Text style={styles.clientName}>{receipt.client_name}</Text>
        <Text style={styles.clientPhone}>{receipt.client_phone}</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={styles.amountLabel}>Total</Text>
        <Text style={styles.amount}>KSh {receipt.total_amount.toFixed(2)}</Text>
      </View>
      <View style={styles.itemsPreview}>
        {receipt.items?.slice(0, 2).map((item) => (
          <Text key={item.item_id} style={styles.itemPreview}>
            • {item.description}
          </Text>
        ))}
        {receipt.items?.length > 2 && (
          <Text style={styles.itemPreview}>
            + {receipt.items.length - 2} more items
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  receiptIdContainer: {
    flex: 1,
  },
  receiptId: {
    fontSize: 14,
    fontWeight: '700',
    color: theme => theme.colors.textPrimary,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  clientInfo: {
    marginBottom: 12,
  },
  clientName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme => theme.colors.textPrimary,
    marginBottom: 4,
  },
  clientPhone: {
    fontSize: 13,
    color: theme => theme.colors.textSecondary,
  },
  amountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  amountLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme => theme.colors.textSecondary,
    textTransform: 'uppercase',
  },
  amount: {
    fontSize: 18,
    fontWeight: '800',
    color: theme => theme.colors.primary,
  },
  itemsPreview: {
    gap: 4,
  },
  itemPreview: {
    fontSize: 12,
    color: theme => theme.colors.textSecondary,
  },
});
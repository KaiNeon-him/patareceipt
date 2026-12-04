import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ActivityIndicator, Linking, Share } from 'react-native';
import { receipts } from '../services/api';
import { useTheme } from '../design/ThemeContext';
import { ThemedButton, ThemedCard } from '../components/themed';
import { StatusBadge } from '../components/StatusBadge';
import { CurrencyDisplay } from '../components/CurrencyDisplay';

export default function ReceiptDetailScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { id } = route.params;
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReceipt();
  }, [id]);

  const loadReceipt = async () => {
    try {
      const res = await receipts.get(id);
      setReceipt(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <StatusBar barStyle={theme.themeMode === 'dark' ? 'light-content' : 'dark-content'} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </View>
    );
  }
  if (!receipt) return null;

  const sharePdf = async () => {
    try {
      const res = await receipts.pdf(id);
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      await Share.share({ url, title: `Receipt ${receipt.receipt_id}` });
      Linking.openURL(url);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Text style={[styles.backText, { color: theme.colors.primary }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Receipt {receipt.receipt_id}</Text>
      </View>

      <ThemedCard style={styles.card}>
        <View style={styles.receiptHeader}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Receipt ID</Text>
          <Text style={[styles.receiptId, { color: theme.colors.textPrimary }]}>{receipt.receipt_id}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.clientInfo}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Client</Text>
          <Text style={[styles.value, { color: theme.colors.textPrimary }]}>{receipt.client_name}</Text>
        </View>
        <View style={styles.clientInfo}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Phone</Text>
          <Text style={[styles.value, { color: theme.colors.textPrimary }]}>{receipt.client_phone}</Text>
        </View>
        <View style={styles.statusRow}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Status</Text>
          <StatusBadge status={receipt.status} />
        </View>
        <View style={styles.totalRow}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Total</Text>
          <CurrencyDisplay amount={receipt.total_amount} size="large" />
        </View>
        <View style={styles.itemsSection}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Items</View>
          {receipt.items?.map((item) => (
            <View key={item.item_id} style={styles.itemRow}>
              <Text style={[styles.itemDesc, { color: theme.colors.textPrimary }]}>{item.description}</Text>
              <Text style={[styles.itemAmt, { color: theme.colors.textSecondary }]}>
                {item.quantity} × KSh {item.price.toFixed(2)} = KSh {(item.quantity * item.price).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
        {receipt.terms_and_notes && (
          <>
            <View style={styles.termsContainer}>
              <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Terms & Notes</Text>
              <Text style={[styles.notes, { color: theme.colors.textPrimary }]}>{receipt.terms_and_notes}</Text>
            </View>
          </>
        )}
      </ThemedCard>

      <View style={styles.actions}>
        <ThemedButton
          title="Share PDF"
          variant="outline"
          onPress={sharePdf}
          style={styles.actionButton}
        />
        <ThemedButton
          title="Verify Receipt"
          onPress={() => navigation.navigate('Verify', { receiptId: receipt.receipt_id })}
          style={styles.actionButton}
        />
        {receipt.status === 'SENT' && (
          <ThemedButton
            title="Mark as Viewed"
            onPress={() => receipts.markViewed(id)}
            style={styles.actionButton}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  back: {
    padding: 8,
  },
  backText: {
    fontSize: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    flex: 1,
  },
  card: {
    marginBottom: 16,
    padding: 16,
  },
  receiptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  receiptId: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 12,
  },
  clientInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  itemsSection: {
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemDesc: {
    fontSize: 14,
  },
  itemAmt: {
    fontSize: 14,
  },
  termsContainer: {
    marginTop: 16,
  },
  notes: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  actions: {
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
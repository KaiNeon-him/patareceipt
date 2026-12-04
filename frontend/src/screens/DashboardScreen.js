import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, StatusBar, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../design/ThemeContext';
import { receipts } from '../services/api';
import { ReceiptCard } from '../components/ReceiptCard';
import { ThemedButton } from '../components/themed';

export default function DashboardScreen({ navigation }) {
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const [receiptsList, setReceipts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadReceipts();
  }, []);

  const loadReceipts = async () => {
    try {
      const res = await receipts.list();
      setReceipts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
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

  const totalAmount = receiptsList.reduce((sum, r) => sum + r.total_amount, 0);
  const viewedCount = receiptsList.filter((r) => r.status === 'VIEWED').length;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.greetingContainer}>
          <Text style={[styles.greeting, { color: theme.colors.textPrimary }]}>
            Hello, {user?.businessName || 'there'}!
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            Your receipts
          </Text>
        </View>
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.colors.primaryLight }]}>
            <Text style={[styles.statLabel, { color: theme.colors.primary }]}>Total</Text>
            <Text style={[styles.statValue, { color: theme.colors.primaryDark }]}>
              KSh {totalAmount.toFixed(2)}
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.colors.successLight }]}>
            <Text style={[styles.statLabel, { color: theme.colors.success }]}>Viewed</Text>
            <Text style={[styles.statValue, { color: '#2E7D32' }]}>
              {viewedCount}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.listContainer}>
        <FlatList
          data={receiptsList}
          keyExtractor={(item) => item.receipt_id}
          refreshControl={
            <React.RefreshControl refreshing={refreshing} onRefresh={loadReceipts} />
          }
          renderItem={({ item }) => (
            <ReceiptCard receipt={item} onPress={() => navigation.navigate('ReceiptDetail', { id: item.receipt_id })} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <Text style={styles.emptyIconText}>📄</Text>
              </View>
              <Text style={[styles.emptyTitle, { color: theme.colors.textPrimary }]}>
                No receipts yet
              </Text>
              <Text style={[styles.emptySubtitle, { color: theme.colors.textSecondary }]}>
                Create your first receipt to get started
              </Text>
              <ThemedButton
                title="Create Receipt"
                onPress={() => navigation.navigate('CreateReceipt')}
                style={styles.emptyButton}
              />
            </View>
          }
        />
      </View>

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('CreateReceipt')}
      >
        <Text style={[styles.fabText, { color: '#FFFFFF' }]}>+</Text>
      </TouchableOpacity>

      <View style={[styles.tabBar, { backgroundColor: theme.colors.surface }]}>
        <TouchableOpacity style={styles.tabItem} onPress={() => {}}>
          <Text style={[styles.tabLabel, { color: theme.colors.primary, fontWeight: '800' }]}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Analytics')}>
          <Text style={[styles.tabLabel, { color: theme.colors.textSecondary }]}>Analytics</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Templates')}>
          <Text style={[styles.tabLabel, { color: theme.colors.textSecondary }]}>Templates</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Profile')}>
          <Text style={[styles.tabLabel, { color: theme.colors.textSecondary }]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyIconText: {
    fontSize: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 24,
    textAlign: 'center',
  },
  emptyButton: {
    minWidth: 200,
  },
  fab: {
    position: 'absolute',
    bottom: 88,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    fontSize: 32,
    fontWeight: '800',
  },
  tabBar: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    justifyContent: 'space-around',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
});
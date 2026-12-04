import React, { useState } from 'react';
import { View, Text, StatusBar, KeyboardAvoidingView, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../design/ThemeContext';
import { receipts } from '../services/api';
import { ThemedButton, ThemedInput, ThemedCard } from '../components/themed';
import { CurrencyDisplay } from '../components/CurrencyDisplay';

export default function CreateReceiptScreen({ navigation }) {
  const { theme } = useTheme();
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [terms, setTerms] = useState('');
  const [items, setItems] = useState([{ id: 1, description: '', quantity: 1, price: '' }]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const addItem = () => setItems([...items, { id: Date.now(), description: '', quantity: 1, price: '' }]);
  const removeItem = (id) => setItems(items.filter((i) => i.id !== id));
  const updateItem = (id, field, value) => {
    const n = [...items];
    const idx = n.findIndex((x) => x.id === id);
    if (idx >= 0) n[idx][field] = value;
    setItems(n);
  };
  const total = items.reduce((sum, i) => sum + (parseInt(i.quantity) || 0) * (parseFloat(i.price) || 0), 0);

  const handleSubmit = async () => {
    setError('');
    const validItems = items.filter((i) => i.description.trim() && i.price);
    if (validItems.length === 0) {
      setError('Add at least one item');
      return;
    }
    setSubmitting(true);
    try {
      await receipts.create({
        clientName,
        clientPhone,
        items: validItems.map((i) => ({ description: i.description, quantity: parseInt(i.quantity), price: parseFloat(i.price) })),
        termsAndNotes: terms,
      });
      navigation.navigate('Dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create receipt');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoiding}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
              <Text style={[styles.backText, { color: theme.colors.primary }]}>←</Text>
            </TouchableOpacity>
            <Text style={[styles.title, { color: theme.colors.textPrimary }]}>New Receipt</Text>
          </View>

          <ThemedCard style={styles.card}>
            <ThemedInput
              label="Client Name"
              placeholder="e.g. John Doe"
              value={clientName}
              onChangeText={setClientName}
              autoCompleteType="off"
            />
            <ThemedInput
              label="Client Phone"
              placeholder="+254 7XX XXX XXX"
              value={clientPhone}
              onChangeText={setClientPhone}
              keyboardType="phone-pad"
              autoCompleteType="off"
            />
            {error && (
              <View style={styles.errorContainer}>
                <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text>
              </View>
            )}
          </ThemedCard>

          <View style={styles.itemsSection}>
            <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Items</View>
            <View style={styles.itemsList}>
              {items.map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <ThemedInput
                    label="Description"
                    placeholder="e.g. Logo Design"
                    value={item.description}
                    onChangeText={(t) => updateItem(item.id, 'description', t)}
                    autoCompleteType="off"
                    style={styles.itemInput}
                  />
                  <View style={styles.qtyPriceRow}>
                    <ThemedInput
                      label="Qty"
                      value={String(item.quantity)}
                      onChangeText={(t) => updateItem(item.id, 'quantity', t)}
                      keyboardType="numeric"
                      autoCompleteType="off"
                      style={styles.itemInputSmall}
                    />
                    <ThemedInput
                      label="Price (KSh)"
                      value={String(item.price)}
                      onChangeText={(t) => updateItem(item.id, 'price', t)}
                      keyboardType="numeric"
                      autoCompleteType="off"
                      style={styles.itemInputSmall}
                    />
                  </View>
                  {items.length > 1 && (
                    <TouchableOpacity style={styles.remove} onPress={() => removeItem(item.id)}>
                      <Text style={[styles.removeText, { color: theme.colors.error }]}>×</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
            <TouchableOpacity style={styles.addItem} onPress={addItem}>
              <Text style={[styles.addItemText, { color: theme.colors.primary }]}>+ Add another item</Text>
            </TouchableOpacity>
          </View>

          <ThemedCard style={styles.card}>
            <ThemedInput
              label="Terms & Notes (optional)"
              placeholder="e.g. No refunds after 24 hours"
              value={terms}
              onChangeText={setTerms}
              multiline
              numberOfLines={3}
              autoCompleteType="off"
            />
          </ThemedCard>

          <View style={styles.totalSection}>
            <Text style={[styles.totalLabel, { color: theme.colors.textSecondary }]}>Total</Text>
            <CurrencyDisplay amount={total} size="large" />
          </View>

          <ThemedButton
            title={submitting ? 'Creating...' : 'Generate & Share'}
            onPress={handleSubmit}
            disabled={submitting}
            style={styles.button}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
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
  errorContainer: {
    marginBottom: 16,
  },
  error: {
    fontSize: 12,
    marginBottom: 8,
  },
  itemsSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  itemsList: {
    gap: 12,
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: theme => theme.colors.surface,
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  itemInput: {
    flex: 2,
  },
  qtyPriceRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  itemInputSmall: {
    flex: 1,
  },
  remove: {
    padding: 8,
    justifyContent: 'center',
  },
  removeText: {
    fontSize: 20,
  },
  addItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  addItemText: {
    fontSize: 14,
    fontWeight: '600',
  },
  totalSection: {
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  button: {
    marginBottom: 16,
  },
});
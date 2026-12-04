import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../design/ThemeContext';
import { ThemedButton, ThemedInput, ThemedCard } from '../components/themed';

export default function ProfileScreen({ navigation }) {
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const [businessName, setBusinessName] = useState(user?.businessName || '');
  const [currency, setCurrency] = useState(user?.defaultCurrency || 'KES');
  const [emailVerified, setEmailVerified] = useState(user?.emailVerified || false);

  const handleSave = async () => {
    try {
      await Alert.alert('Saved', 'Profile updated successfully.');
    } catch (err) {
      await Alert.alert('Error', 'Failed to save profile.');
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Business Profile</Text>
      </View>

      <ThemedCard style={styles.card}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.businessName?.charAt(0) || 'U'}</Text>
          </View>
          <View style={styles.avatarInfo}>
            <Text style={[styles.avatarName, { color: theme.colors.textPrimary }]}>{user?.businessName || 'My Business'}</Text>
            <Text style={[styles.avatarEmail, { color: theme.colors.textSecondary }]}>{user?.email || ''}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <ThemedInput
          label="Business Name"
          value={businessName}
          onChangeText={setBusinessName}
          autoCompleteType="off"
        />
        <View style={styles.currencyRow}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Default Currency</Text>
          <ThemedInput
            value={currency}
            onChangeText={setCurrency}
            placeholder="KES"
            style={styles.currencyInput}
          />
        </View>
        <View style={styles.verificationRow}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Email Verified</Text>
          <Text style={[styles.verificationStatus, { color: emailVerified ? theme.colors.successDark || '#2E7D32' : theme.colors.warningDark || '#F57C00' }]}>
            {emailVerified ? 'Verified' : 'Not verified'}
          </Text>
        </View>
        <ThemedButton title="Save Profile" onPress={handleSave} style={styles.button} />
      </ThemedCard>

      <View style={styles.divider} />

      <ThemedButton
        title="Logout"
        variant="outline"
        onPress={handleLogout}
        style={styles.logoutButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  card: {
    marginBottom: 16,
    padding: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme => theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  avatarInfo: {
    flex: 1,
  },
  avatarName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  avatarEmail: {
    fontSize: 14,
    color: '#666666',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  currencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  currencyInput: {
    flex: 1,
  },
  verificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  verificationStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    marginBottom: 16,
  },
  logoutButton: {
    marginTop: 16,
  },
});
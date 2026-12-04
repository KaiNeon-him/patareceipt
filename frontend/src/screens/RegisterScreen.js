import React, { useState } from 'react';
import { View, Text, StatusBar, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../design/ThemeContext';
import { ThemedButton, ThemedInput, ThemedCard } from '../components/themed';

export default function RegisterScreen({ navigation }) {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleRegister = async () => {
    setError('');
    setLoading(true);
    try {
      await register({ email, password, businessName });
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoiding}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.brand}>
            <View style={styles.logoContainer}>
              <View style={[styles.logo, { backgroundColor: theme.colors.primary }]}>
                <Text style={styles.logoText}>P</Text>
              </View>
            </View>
            <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Create account</Text>
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Join PataReceipt</Text>
          </View>

          <ThemedCard style={styles.card}>
            <ThemedInput
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCompleteType="email"
            />
            <ThemedInput
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCompleteType="new-password"
            />
            <ThemedInput
              label="Business name"
              placeholder="e.g. Sarah's Designs"
              value={businessName}
              onChangeText={setBusinessName}
            />
            {error && (
              <View style={styles.errorContainer}>
                <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text>
              </View>
            )}
            <ThemedButton
              title="Create account"
              onPress={handleRegister}
              disabled={loading}
              style={styles.button}
            />
          </ThemedCard>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>Already have an account?</Text>
            <ThemedButton
              title="Sign in"
              variant="outline"
              onPress={() => navigation.navigate('Login')}
              style={styles.signInButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  brand: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    marginBottom: 16,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 32,
  },
  card: {
    padding: 24,
    marginBottom: 24,
  },
  button: {
    marginTop: 16,
  },
  errorContainer: {
    marginBottom: 16,
  },
  error: {
    fontSize: 12,
    marginBottom: 8,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    marginRight: 8,
  },
  signInButton: {
    minWidth: 200,
  },
});
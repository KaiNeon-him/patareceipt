import React, { useState } from 'react';
import { View, Text, StatusBar, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../design/ThemeContext';
import { ThemedButton, ThemedInput, ThemedCard } from '../components/themed';

export default function LoginScreen({ navigation }) {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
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
            <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Welcome back</Text>
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Sign in to PataReceipt</Text>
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
              autoCompleteType="current-password"
            />
            {error && (
              <View style={styles.errorContainer}>
                <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text>
              </View>
            )}
            <ThemedButton
              title="Sign in"
              onPress={handleLogin}
              disabled={loading}
              style={styles.button}
            />
          </ThemedCard>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={[styles.dividerText, { color: theme.colors.textSecondary }]}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>Don't have an account?</Text>
            <ThemedButton
              title="Create account"
              variant="outline"
              onPress={() => navigation.navigate('Register')}
              style={styles.createAccountButton}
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
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    fontSize: 12,
    fontWeight: '600',
    marginHorizontal: 12,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    marginRight: 8,
  },
  createAccountButton: {
    minWidth: 200,
  },
});
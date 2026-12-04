import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, FlatList } from 'react-native';
import { useTheme } from '../design/ThemeContext';
import { ThemedButton, ThemedInput, ThemedCard } from '../components/themed';

export default function TemplatesScreen({ navigation }) {
  const { theme } = useTheme();
  const [templates, setTemplates] = useState([
    { id: 1, name: 'Standard', color: theme.colors.primary, isDefault: true },
    { id: 2, name: 'Modern', color: theme.colors.secondary, isDefault: false },
    { id: 3, name: 'Minimal', color: theme.colors.textSecondary, isDefault: false },
  ]);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(theme.colors.primary);

  const addTemplate = () => {
    if (!newName.trim()) return;
    setTemplates([...templates, { id: Date.now(), name: newName, color: newColor, isDefault: false }]);
    setNewName('');
  };

  const setDefault = (id) => {
    setTemplates(templates.map((t) => ({ ...t, isDefault: t.id === id })));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Text style={[styles.backText, { color: theme.colors.primary }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Templates</Text>
      </View>

      <ThemedCard style={styles.card}>
        <ThemedInput
          label="Template Name"
          placeholder="e.g. Professional"
          value={newName}
          onChangeText={setNewName}
          autoCompleteType="off"
        />
        <View style={styles.colorInputContainer}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Primary Color</Text>
          <ThemedInput
            value={newColor}
            onChangeText={setNewColor}
            placeholder="#1a1a2e"
            style={styles.colorInput}
          />
        </View>
        <ThemedButton title="Add Template" onPress={addTemplate} style={styles.button} />
      </ThemedCard>

      <FlatList
        data={templates}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.templateRow}>
            <View style={[styles.colorDot, { backgroundColor: item.color }]} />
            <Text style={[styles.templateName, { color: theme.colors.textPrimary }]}>{item.name}</Text>
            {item.isDefault && (
              <Text style={[styles.defaultBadge, { color: theme.colors.successDark || '#2E7D32' }]}>Default</Text>
            )}
            <TouchableOpacity style={styles.setDefault} onPress={() => setDefault(item.id)}>
              <Text style={[styles.setDefaultText, { color: theme.colors.primary }]}>
                {item.isDefault ? 'Default' : 'Set Default'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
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
    margin: 16,
    padding: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  colorInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  colorInput: {
    flex: 1,
  },
  button: {
    marginTop: 8,
  },
  templateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: theme => theme.colors.surface,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  colorDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 12,
  },
  templateName: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  defaultBadge: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginRight: 12,
  },
  setDefault: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 6,
  },
  setDefaultText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
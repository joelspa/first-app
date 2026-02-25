// components/StateView.js
// Componente reutilizable para mostrar estados de pantalla
// Uso: <StateView type="loading" /> | <StateView type="empty" message="..." /> | <StateView type="error" message="..." onRetry={fn} />

import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';

const CONFIG = {
  loading: {
    emoji: null,
    title: 'Cargando...',
    color: '#6200ee',
  },
  empty: {
    emoji: '📭',
    title: 'Nada por aquí',
    color: '#999',
  },
  error: {
    emoji: '⚠️',
    title: 'Algo salió mal',
    color: '#c0392b',
  },
};

export default function StateView({ type, message, onRetry }) {
  const config = CONFIG[type];

  return (
    <View style={styles.container}>
      {type === 'loading' ? (
        <ActivityIndicator size="large" color={config.color} />
      ) : (
        <Text style={styles.emoji}>{config.emoji}</Text>
      )}

      <Text style={[styles.title, { color: config.color }]}>{config.title}</Text>

      {message ? <Text style={styles.message}>{message}</Text> : null}

      {type === 'error' && onRetry ? (
        <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
          <Text style={styles.retryText}>🔄 Reintentar</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    gap: 12,
  },
  emoji: {
    fontSize: 56,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  retryButton: {
    marginTop: 8,
    backgroundColor: '#c0392b',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});

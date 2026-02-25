// components/ScenarioPicker.js
// Selector de escenario para demos en clase — NO va en producción

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ScenarioPicker({ options, selected, onSelect }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>🎛️ Escenario (demo):</Text>
      <View style={styles.row}>
        {options.map(opt => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.pill, selected === opt.value && styles.pillActive]}
            onPress={() => onSelect(opt.value)}>
            <Text style={[styles.pillText, selected === opt.value && styles.pillTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#f0e6ff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  label: {
    fontSize: 12,
    color: '#6200ee',
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#ddd',
  },
  pillActive: {
    backgroundColor: '#6200ee',
  },
  pillText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#fff',
  },
});
